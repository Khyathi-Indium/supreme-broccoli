import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
 return NextResponse.json({ message: `GET product ${params.id}` });
    //  throw new Error("ID ROUTE HIT");
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  return NextResponse.json({ message: `DELETE product ${params.id}` });
}