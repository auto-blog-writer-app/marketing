# Google Ads Launch Playbook (US + Canada, $15/day)

## Conversion Setup

Create one primary Google Ads conversion action:

- Name: `trial_started`
- Category: `Sign-up`
- Source: `Website`
- Count: `One`
- Value: `1 USD` (fixed starter value)
- Attribution: `Data-driven` (fallback `Last click`)
- Enhanced conversions: `Enabled`

Use this conversion as the only primary optimization signal during the first launch window.

## Required Environment Variables

### Marketing (`autoblogwriter.app`)

```bash
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-XXXXXXXXXX
```

### App (`app.autoblogwriter.app`)

```bash
VITE_GOOGLE_ADS_ID=AW-XXXXXXXXXX
VITE_GOOGLE_ADS_TRIAL_CONVERSION_LABEL=XXXXXXXXXXXXXXX
VITE_GA4_ID=G-XXXXXXXXXX
VITE_GOOGLE_ADS_PIXEL_FALLBACK=false
```

`VITE_GOOGLE_ADS_TRIAL_CONVERSION_LABEL` must be the Google Ads conversion **label token** (not the conversion action name).

- Wrong: `trial_started`
- Right: token value like `O2pjCMn7hIEcEPe-mIBD`

## Campaign Structure

Create one Search campaign with two ad groups:

1. Brand terms (exact + phrase)
2. High-intent non-brand terms (exact + phrase)

Budget split:

- Brand: 70%
- Non-brand: 30%

Geo targeting:

- United States
- Canada

Bid strategy:

- Start with `Maximize Conversions`
- Do not apply target CPA until conversion volume is stable

Ad schedule:

- Run all day for initial data collection
- Narrow schedule after 10-14 days using hour/day performance

## Negative Keyword Baseline

Add these at launch:

- `free`
- `jobs`
- `salary`
- `course`
- `template`
- `generator free`
- `wordpress plugin free`
- `chatgpt prompts free`

Expand twice per week from actual search terms.

## RSA Messaging Guidance

Use ad copy aligned to:

- Primary CTA: `Start Free Trial`
- Value prop: `Agentic SEO workflows`
- Buyer outcome: `Ship ranking-ready content faster`

## First 14 Days Optimization Cadence

Daily:

- Spend pacing vs $15/day
- Search terms quality
- Invalid click spikes
- Conversion action diagnostics (`trial_started` status)

Twice weekly:

- Add negatives
- Pause high-CPC / low-intent queries
- Tighten non-brand keyword set

Weekly:

- Review cost per `trial_started`
- Review trial-to-paid rate from PostHog/Stripe
- Keep brand vs non-brand reporting separate

## QA Checklist

- `gclid/gbraid/wbraid` parameters persist marketing -> app
- Google tag loads on both domains
- Trial conversion event fires once per user
- Enhanced conversion payload includes hashed user email path via Google tag
- Consent defaults to denied and updates to granted on signup intent

## Debugging (Direct gtag)

- GTM Preview is not applicable unless a `GTM-...` container is installed
- Validate with Google Tag Assistant on production domains
- Validate browser Network requests to `googleadservices.com/pagead/conversion` and Google tag endpoints
- Use frontend console result codes when `VITE_GOOGLE_ADS_DEBUG=true`
- Pixel fallback is disabled by default to avoid duplicate send attempts; enable only for targeted troubleshooting with `VITE_GOOGLE_ADS_PIXEL_FALLBACK=true`
