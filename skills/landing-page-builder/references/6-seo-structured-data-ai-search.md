## 6. SEO / structured data / AI-search

- Google retired FAQ rich results in May 2026. If publishing FAQPage markup for other consumers, mark up questions and answers visible on the page. Evaluate AI citations independently. [Google Search updates](https://developers.google.com/search/updates)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Do I need a credit card to start?",
      "acceptedAnswer": { "@type": "Answer", "text": "No. The free plan needs no card; add one only when you upgrade." }
    },
    {
      "@type": "Question",
      "name": "Can I cancel anytime?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes — cancel from your dashboard with one click; you keep access through the end of the billing period." }
    }
  ]
}
</script>
```
Rules: questions/answers in JSON-LD must match the visible page text; don't stuff promotional copy or links into answers; one `FAQPage` per page. Add `Organization` + `Product`/`SoftwareApplication` schema where it fits.

- **On-page SEO basics:** one keyword-aligned `<h1>`; a distinctive title and a concise, accurate meta description; `canonical`; semantic headings; descriptive `alt` text; a responsive layout and a fast-loading primary element. Deeper SEO/AI-search optimization → `seo-geo`.

---
