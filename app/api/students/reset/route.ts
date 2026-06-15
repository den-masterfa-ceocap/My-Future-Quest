import { NextRequest, NextResponse } from "next/server";
import { clearDatabase } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();
    if (password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const success = await clearDatabase();
    if (success) {
      return NextResponse.json({ message: "Database reset successfully" });
    } else {
      return NextResponse.json({ error: "Failed to reset database" }, { status: 500 });
    }
  } catch (error) {
    return NextResponse.json({ error: "Failed to reset database" }, { status: 500 });
  }
}
