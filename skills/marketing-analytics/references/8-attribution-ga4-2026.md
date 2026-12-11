## 8. Attribution (GA4, 2026)

GA4 retired first-click, linear, time-decay, and position-based attribution in **November 2023**. Treat those as **historical or third-party-tool-only** models — they are not selectable in GA4 today. What GA4 actually offers now, grouped by which channels can receive credit:

| Reporting model (current in GA4) | Channel group it credits | How it assigns credit |
|---|---|---|
| **Data-driven (DDA)** — recommended default | Paid **and** organic channels | ML model trained on your converting *and* non-converting paths; distributes fractional credit by measured contribution |
| **Paid and organic last click** | Paid and organic channels | 100% to the **last** channel clicked (ignores direct unless direct is the only touch); YouTube engaged-views count |
| **Google paid channels last click** | **Google paid only** | 100% to the last **Google paid** click — used to reconcile with Google Ads |

Set in **Admin → Attribution settings**: choose **Data-driven**, set **reporting credit to "Paid and organic"** for the fullest picture, and set the **lookback window** to match your sales cycle (acquisition events up to 30 days; other key events 30/60/90 days).

Guidance:
- Record the selected attribution model, key event, volume and lookback window. Use care with sparse paths. The documented fallback for Google paid channels last click applies when there is no Google Ads click. [GA4 model definitions](https://support.google.com/analytics/answer/16291112)
- When comparing GA4 and Google Ads, align conversion actions, reporting dates, attribution settings and lookback windows. In Google Ads, compare “by conversion time” columns when matching to the date of the key event.
- Record the effective date of changes to the property’s lookback window and reporting attribution model. [Attribution settings](https://support.google.com/analytics/answer/10597962)
- For true multi-touch beyond GA4's three models (e.g. linear/position-based, cross-device, offline blends), do it in **BigQuery** (§6) or a dedicated attribution tool — don't claim GA4 still offers those models.

---
