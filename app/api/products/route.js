import dbConfig from "@/configurations/db.config";
import Product from "@/models/product.model";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await dbConfig();
    const products = await Product.find({});
    return NextResponse.json({ message: "Test!!", products: products });
  } catch (error) {
    return NextResponse.json({ message: "error", error: error.message });
  }
}

