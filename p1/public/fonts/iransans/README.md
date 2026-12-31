# IRANSans Web (local)

Font files in this folder are the primary TETRA typeface (IRANSans, four weights):

| File | Weight | CSS family / weight |
|---|---|---|
| `IRANSans-Light.woff2` | Light | `IRANSans` / 300 |
| `IRANSans-Regular.woff2` | Regular | `IRANSans` / 400 |
| `IRANSans-Medium.woff2` | Medium | `IRANSans` / 500 |
| `IRANSans-Bold.woff2` | Bold | `IRANSans` / 700 |

Served locally from `/fonts/iransans/*.woff2` via `@font-face` in `src/styles/fonts.css`; no external CDN requests.

Source of current files: `iransans@1.0.0` npm package (IRANSansWeb woff2 set). Before commercial launch, confirm the IRANSans license/usage terms for your organization and replace these files if licensed originals are supplied. Fallback family: self-hosted Vazirmatn (`@fontsource-variable/vazirmatn`) plus system fonts (Tahoma, Segoe UI, Arial).
