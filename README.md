# SERP Hawk website

The public website covers SERP Hawk CRM, custom software and web development, quote requests, and the Razorpay review pages.

## Local development

Use Node.js 22, install with `npm ci`, and start with `npm run dev`. Run `npm test` for the contact flow and `npm run build` for the production build. The contact flow tests mock both providers.

## Vercel setup

Deploy this repo as a separate Next.js project. Configure these settings on that project through its environment settings.

| Setting | Purpose |
|---|---|
| `CONTACT_TURNSTILE_SITE_KEY` | Public key for the website contact widget. Authorise the exact preview and live hosts as needed. |
| `CONTACT_TURNSTILE_SECRET_KEY` | Server-side verification key for the widget. |
| `RESEND_API_KEY` | Server-side API key with sending access. |
| `CONTACT_FROM_EMAIL` | An email address on a Resend-verified sending subdomain. Enquiries are delivered to `contact@serphawk.in`. |

Verify delivery to the business inbox on the preview before assigning `serphawk.in` and `www.serphawk.in`. Coordinate the domain move with the CRM project so platform and tenant logins are available on the new CRM addresses first.

## Razorpay handoff

| Page | Production URL |
|---|---|
| Home | `https://serphawk.in/` |
| About Us | `https://serphawk.in/about` |
| Contact Us | `https://serphawk.in/contact` |
| Pricing Details | `https://serphawk.in/pricing` |
| Terms & Conditions | `https://serphawk.in/terms-and-conditions` |
| Privacy Policy | `https://serphawk.in/privacy-policy` |
| Cancellation & Refund Policy | `https://serphawk.in/cancellation-refund-policy` |

The sample invoice is delivered separately for the Razorpay review package. Quotes are arranged by the SERP Hawk team and the website is publicly browsable. If a reviewer requests application access, provision a dedicated CRM demo workspace and share access privately.
