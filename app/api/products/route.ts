import { NextResponse } from "next/server";
import { createProduct, getAllProducts } from "@/lib/services/productServices";

export async function GET() {
  const products = await getAllProducts();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  const body = await request.json();

  const product = await createProduct({
    name: body.name,
    category: body.category,
    price: body.price,
    description: body.description,
    imageURL: body.imageURL,
  });

  return NextResponse.json(product, { status: 201 });
}