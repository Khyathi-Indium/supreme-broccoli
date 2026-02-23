import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "GET all products" });
}

export async function POST() {
  return NextResponse.json({ message: "POST product" });
}