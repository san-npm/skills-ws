## Contents

- 4. Consent Mode v2 (required for EEA, and best practice everywhere)
- 4.1 Default + update (gtag) — set the default first, synchronously

## 4. Consent Mode v2 (required for EEA, and best practice everywhere)

Consent Mode v2 sends **four** signals; the two added in v2 govern how Google may use data for advertising:

| Signal | Controls |
|---|---|
| `analytics_storage` | GA4 analytics cookies / storage |
| `ad_storage` | Advertising cookies / storage |
| `ad_user_data` | Whether user data may be **sent** to Google for ads |
| `ad_personalization` | Whether data may be used for **personalized** ads / remarketing |

Rules and 2026 notes:
- For **EEA/UK/Switzerland traffic, default all four to `denied`** *before* any user interaction. A "granted" default prior to consent is a compliance defect — fix immediately.
- Google supports CMP integrations and a custom consent banner wired to its consent APIs. Check any separate certification requirements for publisher ad products. [Analytics consent setup](https://support.google.com/analytics/answer/14546213)
- **Basic vs Advanced.** Basic blocks Google tags before consent and can support general conversion modeling. Advanced loads tags with default-denied signals and can send cookieless pings. Modeling depends on eligibility and observed volume. Choose a mode that matches the consent policy. [Google consent mode overview](https://developers.google.com/tag-platform/security/concepts/consent-mode)
- **Google Ads data controls.** From June 15, 2026 Google transitioned linked Ads data controls from the Analytics Google signals setting to Consent Mode. Verify that each signal reflects the visitor’s choice. [Google’s data controls update](https://support.google.com/analytics/answer/17016975)

### 4.1 Default + update (gtag) — set the default *first*, synchronously

```html
<!-- BEFORE the Google tag / GTM loads -->
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
    wait_for_update: 500           // ms to wait for the CMP before tags decide
    // optionally: region: ['ES','FR','DE', ...]  // scope denied-default to EEA only
  });
</script>

<!-- After the user accepts in your CMP, push an UPDATE: -->
<script>
  gtag('consent', 'update', {
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted',
    analytics_storage: 'granted'
  });
</script>
```

In **GTM**, set the equivalent default via a **Consent Initialization → All Pages** tag (a CMP template or a Consent Mode default tag), and ensure each tag's **Consent Settings → Additional consent checks** require `analytics_storage` (GA4) or `ad_storage`/`ad_user_data` (Ads/remarketing) as appropriate. Verify in Preview that tags show **"blocked – consent not granted"** before acceptance.

---
