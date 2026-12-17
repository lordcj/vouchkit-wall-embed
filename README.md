# VouchKit Wall of Love Embed Kit

A featherweight (<5 KB), zero-dependency **Wall of Love & Customer Testimonial Embed** starter kit for **HTML, React, Next.js, Framer, Webflow, and Shopify**—powered by [VouchKit](https://getvouchkit.cloud.run).

[![Live App](https://img.shields.io/badge/Live%20App-getvouchkit.cloud.run-0D6E4F)](https://getvouchkit.cloud.run)
[![Free PNG Card Maker](https://img.shields.io/badge/Free%20Tool-PNG%20Card%20Maker-141517)](https://getvouchkit.cloud.run/tools/testimonial-card-maker)
[![Free Trust Badge](https://img.shields.io/badge/Free%20Tool-Star%20Badge%20Generator-D97706)](https://getvouchkit.cloud.run/tools/star-rating-badge)

## Why VouchKit?

- **Sub-5 KB vanilla JS embed** — no heavy iframes, no CSS conflicts, no npm bloat
- **Zero-login customer collection link** — customers submit 5-star reviews in 20 seconds
- **Free forever tier** — 1 workspace + up to 5 published embedded reviews
- **Honest indie pricing** — $9/mo Pro or **$29 one-time Founder Pass** to unlock unlimited reviews & remove branding (compare [VouchKit vs Testimonial.to](https://getvouchkit.cloud.run/vs/testimonial-to) · [VouchKit vs Senja](https://getvouchkit.cloud.run/vs/senja))

---

## Quick Start (60 Seconds)

1. Create your free collection space at **[getvouchkit.cloud.run/app](https://getvouchkit.cloud.run/app)** to get your `<your-space-slug>`.
2. Paste these 2 lines anywhere on your website:

```html
<div data-vouchkit-space="your-space-slug"></div>
<script async src="https://getvouchkit.cloud.run/embed.js"></script>
```

---

## Framework & Platform Snippets

### React / Next.js (App Router & Pages Router)
See [`examples/react-nextjs.tsx`](./examples/react-nextjs.tsx) or read the [Next.js Embed Guide](https://getvouchkit.cloud.run/embed/nextjs):

```tsx
import Script from 'next/script';

export function TestimonialsSection({ slug }: { slug: string }) {
  return (
    <section>
      <div data-vouchkit-space={slug} />
      <Script src="https://getvouchkit.cloud.run/embed.js" strategy="lazyOnload" />
    </section>
  );
}
```

### Framer, Webflow & Shopify
- **Framer:** Insert an **Embed (HTML)** component and paste the 2-line snippet ([Framer guide](https://getvouchkit.cloud.run/embed/framer))
- **Webflow:** Drop a **Code Embed** block above your pricing section ([Webflow guide](https://getvouchkit.cloud.run/embed/webflow))
- **Shopify:** Add a **Custom Liquid** section in your Theme Editor ([Shopify guide](https://getvouchkit.cloud.run/embed/shopify))
- **Plain HTML:** See [`examples/vanilla.html`](./examples/vanilla.html)

---

## Free Browser Tools (Zero Signup Required)

- **[Testimonial Screenshot PNG Card Maker](https://getvouchkit.cloud.run/tools/testimonial-card-maker)** — Export crisp 1200×675 social proof cards for X, LinkedIn, and Product Hunt.
- **[Star Rating & Trust Badge Generator](https://getvouchkit.cloud.run/tools/star-rating-badge)** — Copy-paste pure HTML/CSS hero trust badges ([`examples/trust-badge.html`](./examples/trust-badge.html)).
- **[Review Request Scripts](https://getvouchkit.cloud.run)** — Proven Email, WhatsApp/Slack, and LinkedIn templates that actually get replies.

## License

MIT — use freely in personal and commercial projects.
