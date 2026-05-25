import { NextRequest, NextResponse } from "next/server";
import { getProducts, saveProducts } from "@/lib/products";
import type { Product } from "@/lib/types";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Omit<Product, "id"> & { id?: string };
  const products = await getProducts();
  const newProduct: Product = {
    ...body,
    id: body.id || Date.now().toString(),
    rating: body.rating ?? 5,
    bestseller: body.bestseller ?? false,
    featured: body.featured ?? false,
  };
  products.push(newProduct);
  await saveProducts(products);
  return NextResponse.json(newProduct, { status: 201 });
}
