# Hospital address draft — preview (revised 31 Dec 2026)

Local draft only, NOT deployed (Netlify credits). Branch: `hospital-address-draft`.

Owner correction applied: address is temporary, so it appears in ONE corner only — the footer — with a map/directions link. No address on contact page, homepage, doctor profiles, booking page, or in schema (schema reverted to Mumbai locality-only).

## Footer (exact text as rendered, every page)

```
Contact
+91 98230 12307
Call or WhatsApp
nitinnaikwade100@gmail.com
Life Care Hospital
B 102/9, Priyadarshini Co-Operative Housing Society,
Sion Bandra Link Road, Dharavi,
Mumbai – 400017
Get directions        -> https://share.google/V4HexLWz0x8guFAGU
OPD — Dr. Ashvini Mahamuni: Monday–Saturday, 4:00 PM – 8:00 PM
OPD — Dr. Nitin Naikwade: Monday–Saturday, 7:00 PM – 10:00 PM
Sunday: by appointment only
Video consultation: daily 7–10 PM IST, by prior appointment
```

## Where OPD timings appear (without address)

- Footer (all pages) — both doctors + Sunday note, under the address block
- Contact page — "In-Person OPD — Mumbai" card, both timings + Sunday
- Homepage — contact strip + FAQ, both timings + Sunday
- Booking page — "In-Person OPD Timings — Mumbai" box, both timings + Sunday + video note
- Dr Nitin profile — Consultations card, his OPD timing + Sunday
- Dr Ashvini profile — Consultations card, her OPD timing + Sunday

## Verification (local build, 30 prerendered pages)

- "Priyadarshini" / "400017" / "share.google" / "Life Care Hospital" / "Get directions":
  exactly 1 occurrence in each of the 30 HTML files (30 total) — the footer.
- Contact page check: address count 1, inside <footer>.
- Schema: no streetAddress/postalCode/hasMap/workLocation (index.html reverted to main).
