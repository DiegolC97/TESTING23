import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { ApiResponse, PaginatedResult } from "@/types";
import type { Post } from "@prisma/client";

/**
 * GET /api/posts
 *
 * Returns a paginated list of published posts.
 * Query params: ?page=1&limit=10&authorId=<id>
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const page = Math.max(1, Number(searchParams.get("page") ?? 1));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? 10)));
    const authorId = searchParams.get("authorId") ?? undefined;
    const skip = (page - 1) * limit;

    const where = {
      published: true,
      ...(authorId && { authorId }),
    };

    const [posts, total] = await prisma.$transaction([
      prisma.post.findMany({
        where,
        skip,
        take: limit,
        orderBy: { publishedAt: "desc" },
        include: {
          author: { select: { id: true, name: true, email: true } },
        },
      }),
      prisma.post.count({ where }),
    ]);

    const payload: ApiResponse<PaginatedResult<(typeof posts)[number]>> = {
      success: true,
      data: { data: posts, total, page, limit, totalPages: Math.ceil(total / limit) },
    };

    return NextResponse.json(payload);
  } catch (error) {
    console.error("[GET /api/posts]", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch posts." } satisfies ApiResponse<never>,
      { status: 500 },
    );
  }
}

/**
 * POST /api/posts
 *
 * Creates a new post.
 * Body: { title: string; content?: string; published?: boolean; authorId: string }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, content, published = false, authorId } = body as {
      title?: string;
      content?: string;
      published?: boolean;
      authorId?: string;
    };

    if (!title || typeof title !== "string") {
      return NextResponse.json(
        { success: false, error: "Field `title` is required." } satisfies ApiResponse<never>,
        { status: 400 },
      );
    }

    if (!authorId || typeof authorId !== "string") {
      return NextResponse.json(
        { success: false, error: "Field `authorId` is required." } satisfies ApiResponse<never>,
        { status: 400 },
      );
    }

    const post = await prisma.post.create({
      data: {
        title: title.trim(),
        content: content?.trim(),
        published,
        publishedAt: published ? new Date() : null,
        authorId,
      },
      include: { author: { select: { id: true, name: true, email: true } } },
    });

    return NextResponse.json(
      { success: true, data: post } satisfies ApiResponse<Post>,
      { status: 201 },
    );
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code: string }).code === "P2003"
    ) {
      return NextResponse.json(
        { success: false, error: "Author not found." } satisfies ApiResponse<never>,
        { status: 404 },
      );
    }

    console.error("[POST /api/posts]", error);
    return NextResponse.json(
      { success: false, error: "Failed to create post." } satisfies ApiResponse<never>,
      { status: 500 },
    );
  }
}
