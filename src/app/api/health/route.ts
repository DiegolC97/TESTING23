import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/health
 *
 * Health-check endpoint — verifies the API and database connectivity.
 * Returns HTTP 200 when healthy, 503 when the DB is unreachable.
 */
export async function GET() {
  try {
    // Lightweight query to verify DB connectivity
    await prisma.$queryRaw`SELECT 1`;

    return NextResponse.json(
      {
        status: "ok",
        timestamp: new Date().toISOString(),
        services: { database: "ok" },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("[health] DB check failed:", error);

    return NextResponse.json(
      {
        status: "error",
        timestamp: new Date().toISOString(),
        services: { database: "unreachable" },
      },
      { status: 503 },
    );
  }
}
