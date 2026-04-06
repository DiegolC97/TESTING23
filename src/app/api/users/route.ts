import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { ApiResponse, PaginatedResult } from "@/types";
import type { User } from "@prisma/client";

/**
 * GET /api/users
 *
 * Returns a paginated list of users.
 * Query params: ?page=1&limit=10
 */
export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const page = Math.max(1, Number(searchParams.get("page") ?? 1));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") ?? 10)));
    const skip = (page - 1) * limit;

    const [users, total] = await prisma.$transaction([
      prisma.user.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        select: { id: true, email: true, name: true, createdAt: true, updatedAt: true },
      }),
      prisma.user.count(),
    ]);

    const payload: ApiResponse<PaginatedResult<Omit<User, "updatedAt"> & { updatedAt: Date }>> = {
      success: true,
      data: {
        data: users,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };

    return NextResponse.json(payload, { status: 200 });
  } catch (error) {
    console.error("[GET /api/users]", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch users." } satisfies ApiResponse<never>,
      { status: 500 },
    );
  }
}

/**
 * POST /api/users
 *
 * Creates a new user.
 * Body: { email: string; name?: string }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, name } = body as { email?: string; name?: string };

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { success: false, error: "Field `email` is required." } satisfies ApiResponse<never>,
        { status: 400 },
      );
    }

    const user = await prisma.user.create({
      data: { email: email.toLowerCase().trim(), name: name?.trim() },
    });

    return NextResponse.json(
      { success: true, data: user } satisfies ApiResponse<User>,
      { status: 201 },
    );
  } catch (error: unknown) {
    // Unique constraint violation (Prisma error code P2002)
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code: string }).code === "P2002"
    ) {
      return NextResponse.json(
        { success: false, error: "A user with this email already exists." } satisfies ApiResponse<never>,
        { status: 409 },
      );
    }

    console.error("[POST /api/users]", error);
    return NextResponse.json(
      { success: false, error: "Failed to create user." } satisfies ApiResponse<never>,
      { status: 500 },
    );
  }
}
