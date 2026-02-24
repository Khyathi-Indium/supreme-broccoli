import { NextResponse } from "next/server";
import {
  deleteProductById,
  getProductById,
} from "@/lib/services/productServices";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(request: Request, { params }: Params) {
  const { id } = await params;

  const productId = Number(id);

  if (isNaN(productId)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  const product = await getProductById(productId);

  if (!product) {
    return NextResponse.json(
      { message: "Product not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(product);
}

export async function DELETE(request: Request, { params }: Params) {
  const { id } = await params;

  const productId = Number(id);

  if (isNaN(productId)) {
    return NextResponse.json({ message: "Invalid id" }, { status: 400 });
  }

  await deleteProductById(productId);

  return NextResponse.json({ message: "Product deleted" });
}