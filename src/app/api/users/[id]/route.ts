import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { ApiResponse } from "@/types";
import type { User } from "@prisma/client";

type RouteContext = { params: Promise<{ id: string }> };

/**
 * GET /api/users/:id
 */
export async function GET(_req: NextRequest, { params }: RouteContext) {
  const { id } = await params;

  try {
    const user = await prisma.user.findUnique({
      where: { id },
      include: { posts: { orderBy: { createdAt: "desc" } } },
    });

    if (!user) {
      return NextResponse.json(
        { success: false, error: "User not found." } satisfies ApiResponse<never>,
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, data: user } satisfies ApiResponse<typeof user>);
  } catch (error) {
    console.error(`[GET /api/users/${id}]`, error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch user." } satisfies ApiResponse<never>,
      { status: 500 },
    );
  }
}

/**
 * PATCH /api/users/:id
 *
 * Partially updates a user.
 * Body: { name?: string }
 */
export async function PATCH(req: NextRequest, { params }: RouteContext) {
  const { id } = await params;

  try {
    const body = await req.json();
    const { name } = body as { name?: string };

    const user = await prisma.user.update({
      where: { id },
      data: {
        ...(name !== undefined && { name: name.trim() }),
      },
    });

    return NextResponse.json({ success: true, data: user } satisfies ApiResponse<User>);
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code: string }).code === "P2025"
    ) {
      return NextResponse.json(
        { success: false, error: "User not found." } satisfies ApiResponse<never>,
        { status: 404 },
      );
    }

    console.error(`[PATCH /api/users/${id}]`, error);
    return NextResponse.json(
      { success: false, error: "Failed to update user." } satisfies ApiResponse<never>,
      { status: 500 },
    );
  }
}

/**
 * DELETE /api/users/:id
 */
export async function DELETE(_req: NextRequest, { params }: RouteContext) {
  const { id } = await params;

  try {
    await prisma.user.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch (error: unknown) {
    if (
      typeof error === "object" &&
      error !== null &&
      "code" in error &&
      (error as { code: string }).code === "P2025"
    ) {
      return NextResponse.json(
        { success: false, error: "User not found." } satisfies ApiResponse<never>,
        { status: 404 },
      );
    }

    console.error(`[DELETE /api/users/${id}]`, error);
    return NextResponse.json(
      { success: false, error: "Failed to delete user." } satisfies ApiResponse<never>,
      { status: 500 },
    );
  }
}
