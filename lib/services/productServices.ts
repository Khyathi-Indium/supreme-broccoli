import prisma from "@/lib/prisma";

export type CreateProductInput = {
  name: string;
  category: string;
  price: number;
  description: string;
  imageURL?: string;
};

export async function getAllProducts() {
  return prisma.product.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function getProductById(id: number) {
  return prisma.product.findUnique({
    where: { id },
  });
}

export async function createProduct(data: CreateProductInput) {
  return prisma.product.create({
    data: {
      name: data.name,
      category: data.category,
      price: data.price,
      description: data.description,
      imageURL: data.imageURL,
    },
  });
}

export async function deleteProductById(id: number) {
  return prisma.product.delete({
    where: { id },
  });
}