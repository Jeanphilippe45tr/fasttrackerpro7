# Architecture rules

- Keep supported language codes, native names, locale tags and storage validation in `src/i18n/locales.ts` so language selection and invoice formatting agree.
- Commit complete static dictionaries for every selectable language; do not translate at runtime or send shipment/account content to translation services.
- Embed locally served Noto Sans fonts in generated PDFs to preserve European Latin, Greek and Cyrillic text without external font requests.