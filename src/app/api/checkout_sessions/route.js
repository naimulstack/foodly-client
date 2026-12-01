import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { stripe } from "../../../lib/stripe";

const DELIVERY_FEE = 60;
const CURRENCY = "bdt";

export async function POST(request) {
    const { cart } = await request.json();
    const headersList = await headers();
    const origin =
        headersList.get("origin") ?? `http://${headersList.get("host")}`;

    if (!Array.isArray(cart) || cart.length === 0) {
        return NextResponse.json(
            { error: "Your cart is empty." },
            { status: 400 }
        );
    }

    try {
        const session = await stripe.checkout.sessions.create({
            line_items: [
                ...cart.map((item) => ({
                    quantity: item.quantity ?? 1,
                    price_data: {
                        currency: CURRENCY,
                        unit_amount: Math.round(
                            Number(item.discountPrice || item.price) * 100
                        ),
                        product_data: {
                            name: item.name,
                        },
                    },
                })),
                {
                    quantity: 1,
                    price_data: {
                        currency: CURRENCY,
                        unit_amount: DELIVERY_FEE * 100,
                        product_data: {
                            name: "Delivery fee",
                        },
                    },
                },
            ],
            mode: "payment",
            success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/checkout?payment=cancelled`,
        });

        return NextResponse.json({ url: session.url });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
