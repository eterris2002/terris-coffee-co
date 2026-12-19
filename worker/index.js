import {
  ALL_COFFEES,
  GRIND_OPTIONS,
  WEIGHT_OPTIONS,
} from "../src/data/coffees.js";

const FREE_SHIPPING_THRESHOLD_PENCE = 3000; // £30.00
const STANDARD_SHIPPING_PENCE = 350;        // £3.50

const COFFEE_BY_ID = new Map(ALL_COFFEES.map((c) => [c.id, c]));

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function handleCreateCheckout(request, env) {
  if (!env.STRIPE_SECRET_KEY) {
    return jsonResponse(
      { error: "Stripe is not configured yet (missing STRIPE_SECRET_KEY)." },
      500
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }

  const rawItems = Array.isArray(body?.items) ? body.items : [];
  if (rawItems.length === 0) {
    return jsonResponse({ error: "Your basket is empty." }, 400);
  }

  const origin = new URL(request.url).origin;
  const params = new URLSearchParams();

  params.append("mode", "payment");
  params.append(
    "success_url",
    `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`
  );
  params.append("cancel_url", `${origin}/store?checkout=cancelled`);
  params.append("allow_promotion_codes", "true");
  params.append("billing_address_collection", "auto");
  params.append("shipping_address_collection[allowed_countries][0]", "GB");
  params.append("phone_number_collection[enabled]", "true");

  let subtotalPence = 0;
  let itemIndex = 0;

  for (const raw of rawItems) {
    const coffee = COFFEE_BY_ID.get(raw.coffeeId);
    const weight = WEIGHT_OPTIONS.includes(raw.weight) ? raw.weight : null;
    const grind = GRIND_OPTIONS.includes(raw.grind) ? raw.grind : null;
    const quantity = Math.min(20, Math.max(1, parseInt(raw.quantity, 10) || 0));

    if (!coffee || !weight || !grind || quantity < 1) {
      return jsonResponse(
        { error: "One or more basket items are invalid." },
        400
      );
    }

    const unitPricePence = Math.round(coffee.prices[weight] * 100);
    subtotalPence += unitPricePence * quantity;

    const prefix = `line_items[${itemIndex}]`;
    params.append(`${prefix}[quantity]`, String(quantity));
    params.append(`${prefix}[price_data][currency]`, "gbp");
    params.append(`${prefix}[price_data][unit_amount]`, String(unitPricePence));
    params.append(
      `${prefix}[price_data][product_data][name]`,
      `${coffee.name} (${weight})`
    );
    params.append(
      `${prefix}[price_data][product_data][description]`,
      `Preparation: ${grind}`
    );

    itemIndex += 1;
  }

  // UK shipping rate (free over £30)
  const qualifiesForFreeShipping = subtotalPence >= FREE_SHIPPING_THRESHOLD_PENCE;
  const shippingAmount = qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_PENCE;
  const shippingLabel = qualifiesForFreeShipping
    ? "Free UK Delivery"
    : "Standard UK Delivery";

  params.append("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  params.append(
    "shipping_options[0][shipping_rate_data][fixed_amount][amount]",
    String(shippingAmount)
  );
  params.append(
    "shipping_options[0][shipping_rate_data][fixed_amount][currency]",
    "gbp"
  );
  params.append(
    "shipping_options[0][shipping_rate_data][display_name]",
    shippingLabel
  );
  params.append(
    "shipping_options[0][shipping_rate_data][delivery_estimate][minimum][unit]",
    "business_day"
  );
  params.append(
    "shipping_options[0][shipping_rate_data][delivery_estimate][minimum][value]",
    "2"
  );
  params.append(
    "shipping_options[0][shipping_rate_data][delivery_estimate][maximum][unit]",
    "business_day"
  );
  params.append(
    "shipping_options[0][shipping_rate_data][delivery_estimate][maximum][value]",
    "4"
  );

  const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  const stripeData = await stripeRes.json();

  if (!stripeRes.ok || !stripeData?.url) {
    return jsonResponse(
      {
        error:
          stripeData?.error?.message || "Unable to create Stripe checkout.",
      },
      502
    );
  }

  return jsonResponse({ url: stripeData.url });
}

async function handleGetSession(request, env) {
  if (!env.STRIPE_SECRET_KEY) {
    return jsonResponse({ error: "Stripe is not configured." }, 500);
  }

  const url = new URL(request.url);
  const sessionId = url.searchParams.get("session_id") || "";

  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    return jsonResponse({ error: "Invalid session ID." }, 400);
  }

  const stripeRes = await fetch(
    `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(
      sessionId
    )}?expand[]=line_items`,
    {
      headers: {
        Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      },
    }
  );

  const session = await stripeRes.json();

  if (!stripeRes.ok) {
    return jsonResponse({ error: "Could not load order details." }, 404);
  }

  return jsonResponse({
    id: session.id,
    paymentStatus: session.payment_status,
    amountTotal: session.amount_total,
    currency: session.currency,
    customerEmail: session.customer_details?.email || null,
    customerName: session.customer_details?.name || null,
    items: (session.line_items?.data || []).map((line) => ({
      description: line.description,
      quantity: line.quantity,
      amountTotal: line.amount_total,
    })),
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/checkout" && request.method === "POST") {
      return handleCreateCheckout(request, env);
    }

    if (url.pathname === "/api/checkout-session" && request.method === "GET") {
      return handleGetSession(request, env);
    }

    if (url.pathname.startsWith("/api/")) {
      return jsonResponse({ error: "Not found" }, 404);
    }

    return env.ASSETS.fetch(request);
  },
};