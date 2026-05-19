import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    checkoutUrl: "/?checkout=mock-premium",
    message: "Checkout mockado. Conecte Stripe aqui quando estiver pronto para vender.",
  });
}
