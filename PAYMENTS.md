# Razorpay payments — 360 Brain & Spine

Online consultation payment is optional in the booking flow. If Razorpay is not configured, the website hides the payment button and WhatsApp booking remains available.

## Consultation fees

| Doctor | Video | In-person |
| --- | ---: | ---: |
| Dr. Nitin Naikwade | ₹1,500 | ₹2,500 |
| Dr. Ashvini Mahamuni (Naikwade) | ₹1,000 | ₹2,000 |

Website display fees live in `src/data/site.ts`. The server-side fee table used to create and verify orders lives in `netlify/lib/payments.mjs`. If fees change, update both places together. The browser never sends the amount to be charged.

## Netlify environment variables

In Netlify, open the site, then go to **Site configuration → Environment variables** and add:

| Variable | Value | Notes |
| --- | --- | --- |
| `RAZORPAY_KEY_ID` | Razorpay Key ID | Server-side; used by Netlify Functions. |
| `RAZORPAY_KEY_SECRET` | Razorpay Key Secret | Server-side only. Never put this in frontend code or Git. |
| `VITE_RAZORPAY_KEY_ID` | Same Razorpay Key ID | Build-time public key ID. Its presence enables the payment button. |

After adding or changing `VITE_RAZORPAY_KEY_ID`, trigger a new Netlify deploy so Vite rebuilds the frontend with the value.

Do not add `VITE_RAZORPAY_KEY_SECRET`. Anything prefixed with `VITE_` can be exposed in the browser bundle.

## Test mode first

1. In the Razorpay Dashboard, switch to **Test Mode**.
2. Go to **Settings → API Keys** and generate test keys.
3. Add the test Key ID to both `RAZORPAY_KEY_ID` and `VITE_RAZORPAY_KEY_ID` in Netlify.
4. Add the test Key Secret only to `RAZORPAY_KEY_SECRET`.
5. Redeploy the branch/site.
6. Open `/book-appointment`, choose each doctor and consultation type, and confirm the fee summary changes correctly.
7. Complete a test payment using Razorpay's test payment methods. For UPI testing, use the test UPI ID shown in Razorpay's current test-mode documentation/dashboard flow (commonly `success@razorpay` for a successful test UPI payment and `failure@razorpay` for a failed one). Test card details are also available in Razorpay's test-mode documentation.
8. Confirm the success screen shows a booking reference like `360-YYYYMMDD-ABC123`, the payment ID, and a WhatsApp button containing both.
9. Also test dismissing Razorpay Checkout and a failed payment. The site must not show a success/confirmation state in either case.

## Go live

1. Complete Razorpay account activation/KYC.
2. Switch the Razorpay Dashboard to **Live Mode** and generate live API keys.
3. Replace all three Netlify environment variables with the live Key ID/Secret as described above.
4. Redeploy.
5. Make one small real booking payment only if the owner approves, then verify it in Razorpay Dashboard and refund it from the dashboard if it was only a test.

Never mix test and live keys: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `VITE_RAZORPAY_KEY_ID` must all belong to the same mode/account.

## How the flow works

1. Patient selects doctor, consultation type, date, slot, name, and phone.
2. `POST /api/create-order` validates the selection and creates a Razorpay order using the server-side fee table.
3. Razorpay Checkout opens for UPI, cards, netbanking, and other enabled methods.
4. `POST /api/verify-payment` verifies the Razorpay HMAC SHA256 signature with `RAZORPAY_KEY_SECRET`, fetches the payment from Razorpay, and checks status, currency, order ID, and amount.
5. Only after verification does the site show “Payment received” with a booking reference and payment ID.
6. Patient taps the WhatsApp button to send the booking details, reference, and payment ID to `+91 98230 12307` for slot confirmation.

There is currently no appointment database or automatic slot locking. Payment does not by itself reserve a slot in a calendar; the clinic confirms the requested slot on WhatsApp. If the requested slot is unavailable, the clinic should offer another slot or refund according to the approved cancellation/refund policy.

## Cancellation/refund wording

The booking form currently contains draft cancellation/rescheduling wording marked for doctor approval. Confirm the final policy before enabling live payments. Approved refunds are processed from the Razorpay Dashboard to the original payment method.
