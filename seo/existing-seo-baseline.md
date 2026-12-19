# Existing SEO baseline: aanganexhibition.com

Snapshot of every SEO signal on the site **before** the December 2026 SEO work, taken from a fresh
production build of commit `6f7b78c` (branch `aangan_01`) on 17 Dec 2026. Each value is extracted by
script from the pre-rendered HTML in `dist/`, not retyped.

**Rule for all later work:** nothing listed here is removed. Existing keywords stay and new ones go
alongside them. Existing URLs don't change. An existing title or description is rewritten only if it
is missing, duplicated or over the limit (title ≤ 60, description ≤ 155 characters).

## Site-wide

| Item | State before the change |
|---|---|
| Rendering | React 18 + Vite. Every route is pre-rendered to static HTML at build time (`scripts/prerender.mjs`), then hydrated, so crawlers get full content without JavaScript. |
| Canonical host | `https://aanganexhibition.com`, trailing-slash URLs (`/about/`). |
| Host redirects (checked live) | `www.` → apex 301 (Netlify domain setting); `http` → `https` 301; `aangan-exhibition.netlify.app` and `aanganexhibition.netlify.app` → apex 301 (`public/_redirects`). |
| `/about` (no slash) | 301 → `/about/` |
| Unknown URLs | Real 404 status with `404.html` (`noindex`). |
| `<html lang>` | `en` |
| robots.txt | `User-agent: * / Allow: /` + sitemap line. No bot blocked. GPTBot, ClaudeBot and PerplexityBot get 200 on the homepage. |
| sitemap.xml | Hand-written static file listing 7 URLs. |
| llms.txt | None (404). |
| Social image | `https://aanganexhibition.com/preview.jpg` (1200×630) on every page. |
| og:site_name | AANGAN Exhibition |
| og:image:alt | Aangan Exhibition - a celebration of culture, crafts, and women entrepreneurs |
| Organization schema name | AANGAN – The Grand Exhibition (alternateName: Aangan Exhibition, आंगण Exhibition) |
| Organization schema description | Aangan Exhibition is one of the best exhibitions in Amravati and the Vidarbha region, celebrating Indian culture, handicrafts, fashion, and women entrepreneurs. |
| WebSite schema name | AANGAN Exhibition (alternateName: Aangan Exhibition, आंगण – The Grand Exhibition) |
| Header brand text | आंगण / The Grand Exhibition |
| Footer tagline | A stage for Amravati’s women entrepreneurs, artisans and homegrown brands. |
| NAP on site | Aangan Exhibition, Lig 64, 8/2, Near SSC Board Office, Tope Nagar, Amravati 444602; +91 9270135692, +91 8624090385; aanganexhibition@gmail.com |
| Images | All `<img>` on the site are decorative (`alt=""`): the logo next to the brand text, video poster frames (the video has its own title), the reviews backdrop. |

## Existing URLs (must not change)

`/`, `/about/`, `/contact/`, `/videos/`, `/stalls/`, `/stalls/akola/`, `/stalls/amravati/`, plus `/404.html` for unknown URLs.

## Per page

## /

| Field | Value | Length |
|---|---|---|
| Title | Aangan Exhibition | Best Exhibition in Amravati & Vidarbha | 58 |
| Meta description | Shop handicrafts, fashion and jewellery from Vidarbha's women entrepreneurs at Aangan’s Makar Sankranti Special: Akola 2–3 Jan, Amravati 9–10 Jan 2027. | 151 |
| Canonical | https://aanganexhibition.com/ | |
| Robots | index, follow | |
| og:image | https://aanganexhibition.com/preview.jpg | |
| JSON-LD types | WebSite, Organization, BreadcrumbList, Event, Event, Event, Event | |

**Meta keywords:** best exhibition in Amravati, Makar Sankranti exhibition Akola, exhibition in Akola, Makar Sankranti exhibition Amravati, exhibition in Vidarbha, Amravati exhibition, best shopping platform in Amravati, women entrepreneurs Amravati, handicraft exhibition Amravati, cultural exhibition Vidarbha

**Headings (H1–H3, in order):**

- H1: AANGAN EXHIBITION
- H2: Empowering women, enriching communities
- H2: Our next editions 2027
- H3: 2–3 Jan
- H3: 9–10 Jan
- H3: 27–28 Mar
- H3: 3–4 Apr
- H2: Upcoming moments
- H2: Moments from past editions
- H2: What visitors and stallholders say
- H2: Been to Aangan? Tell others about it
- H2: Want a stall at the next Aangan?
- H2: Contact
- H2: Next editions

**Images:**

- /assets/aangan-logo-EZ_Guljo.webp → alt=""
- /assets/backGi3-L0mrvyx5.webp → alt=""
- /assets/poster1-ZHS9nPiA.webp → alt=""
- /assets/poster2-BOpJkFG0.webp → alt=""
- /assets/poster3-BtHTRT5E.webp → alt=""
- /assets/poster4-C-4_mQuY.webp → alt=""
- /assets/poster5-DKK3tNwV.webp → alt=""
- /assets/poster6-D892_Abd.webp → alt=""

## /about/

| Field | Value | Length |
|---|---|---|
| Title | About Aangan Exhibition | Women Entrepreneurs of Amravati | 57 |
| Meta description | Aangan Exhibition empowers women entrepreneurs and celebrates the culture of Amravati and Vidarbha. Meet the team behind 8+ editions and 1,50,000+ visitors. | 156 |
| Canonical | https://aanganexhibition.com/about/ | |
| Robots | index, follow | |
| og:image | https://aanganexhibition.com/preview.jpg | |
| JSON-LD types | Organization, BreadcrumbList | |

**Meta keywords:** Aangan Exhibition Amravati, best exhibition in Amravati, exhibition organizers Amravati, women entrepreneurs Vidarbha, cultural exhibition history Amravati

**Headings (H1–H3, in order):**

- H1: About Aangan Exhibition
- H2: Our mission
- H2: Our vision
- H2: Our journey
- H2: The people behind Aangan
- H3: Engg. Chaitanya D. Vidhale
- H3: Prof. Nikita D. Ghate
- H3: Prof. Yogesh P. Umak
- H3: Team members
- H2: Been to Aangan? Tell others about it
- H2: Contact
- H2: Next editions

**Images:**

- /assets/aangan-logo-EZ_Guljo.webp → alt=""

## /contact/

| Field | Value | Length |
|---|---|---|
| Title | Contact Aangan Exhibition | Stall Booking in Amravati | 53 |
| Meta description | Contact Aangan Exhibition in Amravati for stall bookings, sponsorships and enquiries about our Akola and Amravati editions, by phone, email or WhatsApp. | 152 |
| Canonical | https://aanganexhibition.com/contact/ | |
| Robots | index, follow | |
| og:image | https://aanganexhibition.com/preview.jpg | |
| JSON-LD types | Organization, BreadcrumbList | |

**Meta keywords:** contact Aangan Exhibition, exhibition stall booking Amravati, sponsorship exhibition Amravati, exhibition inquiries Vidarbha

**Headings (H1–H3, in order):**

- H1: Contact us
- H2: Send us a message
- H2: Reach us directly
- H3: What we can help with
- H2: Been to Aangan? Tell others about it
- H2: Contact
- H2: Next editions

**Images:**

- /assets/aangan-logo-EZ_Guljo.webp → alt=""

## /videos/

| Field | Value | Length |
|---|---|---|
| Title | Video Gallery | Aangan Exhibition Highlights, Amravati | 54 |
| Meta description | Watch highlights from Aangan Exhibition in Amravati: shopping, fashion, handicrafts and cultural celebrations with women entrepreneurs from across Vidarbha. | 156 |
| Canonical | https://aanganexhibition.com/videos/ | |
| Robots | index, follow | |
| og:image | https://aanganexhibition.com/preview.jpg | |
| JSON-LD types | Organization, BreadcrumbList | |

**Meta keywords:** Aangan Exhibition videos, Amravati exhibition highlights, exhibition gallery Amravati, exhibition in Vidarbha video

**Headings (H1–H3, in order):**

- H1: Video gallery
- H2: Videos from past editions
- H2: Contact
- H2: Next editions

**Images:**

- /assets/aangan-logo-EZ_Guljo.webp → alt=""
- /assets/poster1-ZHS9nPiA.webp → alt=""
- /assets/poster2-BOpJkFG0.webp → alt=""
- /assets/poster3-BtHTRT5E.webp → alt=""
- /assets/poster4-C-4_mQuY.webp → alt=""
- /assets/poster5-DKK3tNwV.webp → alt=""
- /assets/poster6-D892_Abd.webp → alt=""
- /assets/poster7-B2U-XyuL.webp → alt=""
- /assets/poster8-CNml9XWf.webp → alt=""
- /assets/poster9-CLk6KPQM.webp → alt=""
- /assets/poster10-Bb27-GAc.webp → alt=""
- /assets/poster11-DjSQ1bA7.webp → alt=""
- /assets/poster12-DSaM-0Zj.webp → alt=""

## /stalls/

| Field | Value | Length |
|---|---|---|
| Title | Stall Availability | Aangan Exhibition, Akola & Amravati | 56 |
| Meta description | Book an exhibitor stall at Aangan Exhibition’s Makar Sankranti Special in Akola (2–3 Jan 2027) or Amravati (9–10 Jan 2027). See which stalls are free. | 150 |
| Canonical | https://aanganexhibition.com/stalls/ | |
| Robots | index, follow | |
| og:image | https://aanganexhibition.com/preview.jpg | |
| JSON-LD types | Organization, BreadcrumbList | |

**Meta keywords:** Aangan stall booking, exhibition stall Akola, exhibition stall Amravati, Makar Sankranti exhibition, exhibitor stall Vidarbha

**Headings (H1–H3, in order):**

- H1: Stall availability
- H2: Which exhibition?
- H2: Questions about a stall?
- H2: Contact
- H2: Next editions

**Images:**

- /assets/aangan-logo-EZ_Guljo.webp → alt=""

## /stalls/akola/

| Field | Value | Length |
|---|---|---|
| Title | Stall Availability | Aangan Makar Sankranti, Akola | 50 |
| Meta description | See which exhibitor stalls are still free at Aangan’s Makar Sankranti Special Exhibition, 2nd & 3rd January 2027, Hotel Shagun, Akola. Book on WhatsApp. | 152 |
| Canonical | https://aanganexhibition.com/stalls/akola/ | |
| Robots | index, follow | |
| og:image | https://aanganexhibition.com/preview.jpg | |
| JSON-LD types | Organization, BreadcrumbList | |

**Meta keywords:** Aangan stall booking, exhibition stall Akola, book stall Akola exhibition, Makar Sankranti exhibition Akola, exhibitor stall Vidarbha

**Headings (H1–H3, in order):**

- H1: Stall availability
- H2: Questions about a stall?
- H2: Contact
- H2: Next editions

**Images:**

- /assets/aangan-logo-EZ_Guljo.webp → alt=""

## /stalls/amravati/

| Field | Value | Length |
|---|---|---|
| Title | Stall Availability | Aangan Makar Sankranti, Amravati | 53 |
| Meta description | See which exhibitor stalls are still free at Aangan’s Makar Sankranti Special Edition, 9th & 10th January 2027, Abhiyanta Bhavan, Amravati. Book on WhatsApp. | 157 |
| Canonical | https://aanganexhibition.com/stalls/amravati/ | |
| Robots | index, follow | |
| og:image | https://aanganexhibition.com/preview.jpg | |
| JSON-LD types | Organization, BreadcrumbList | |

**Meta keywords:** Aangan stall booking, exhibition stall Amravati, book stall Amravati exhibition, Makar Sankranti exhibition Amravati, exhibitor stall Vidarbha

**Headings (H1–H3, in order):**

- H1: Stall availability
- H2: Questions about a stall?
- H2: Contact
- H2: Next editions

**Images:**

- /assets/aangan-logo-EZ_Guljo.webp → alt=""

## 404 (any unknown URL)

| Field | Value | Length |
|---|---|---|
| Title | Page Not Found | Aangan Exhibition, Amravati & Akola | 52 |
| Meta description | The page you are looking for does not exist or has moved. Head back to the Aangan Exhibition home page to find the next edition in Akola or Amravati. | 149 |
| Canonical | https://aanganexhibition.com/404/ | |
| Robots | noindex, nofollow | |
| og:image | https://aanganexhibition.com/preview.jpg | |
| JSON-LD types | (none) | |

**Meta keywords:** (none)

**Headings (H1–H3, in order):**

- H1: We can't find that page
- H2: Contact
- H2: Next editions

**Images:**

- /assets/aangan-logo-EZ_Guljo.webp → alt=""


## All existing meta keywords, de-duplicated

These phrases stay in place. The keyword map (`seo/keyword-map.csv`) only adds phrases that aren't on this list.

- Aangan Exhibition Amravati
- Aangan Exhibition videos
- Aangan stall booking
- Amravati exhibition
- Amravati exhibition highlights
- best exhibition in Amravati
- best shopping platform in Amravati
- book stall Akola exhibition
- book stall Amravati exhibition
- contact Aangan Exhibition
- cultural exhibition history Amravati
- cultural exhibition Vidarbha
- exhibition gallery Amravati
- exhibition in Akola
- exhibition in Vidarbha
- exhibition in Vidarbha video
- exhibition inquiries Vidarbha
- exhibition organizers Amravati
- exhibition stall Akola
- exhibition stall Amravati
- exhibition stall booking Amravati
- exhibitor stall Vidarbha
- handicraft exhibition Amravati
- Makar Sankranti exhibition
- Makar Sankranti exhibition Akola
- Makar Sankranti exhibition Amravati
- sponsorship exhibition Amravati
- women entrepreneurs Amravati
- women entrepreneurs Vidarbha

## Existing body-copy phrases with search value

- "Empowering women, enriching communities"
- "women entrepreneurs, artisans and homegrown brands"
- "Makar Sankranti Special Exhibition", "Makar Sankranti Special Edition"
- "Gudi Padwa Special: Wedding Season Collection"; "bridal wear, jewellery and festive collections"
- "handicrafts, fashion and jewellery"
- Venue names: Hotel Shagun (Jatharpeth Road, Akola), Abhiyanta Bhavan (Shegaon Naka, Amravati), Mehfil Inn (Amravati), Hotel Aurtus (Amravati)

## Over-limit items found (allowed to be rewritten)

| Page | Field | Length | Old text |
|---|---|---|---|
| /about/ | description | 156 | Aangan Exhibition empowers women entrepreneurs and celebrates the culture of Amravati and Vidarbha. Meet the team behind 8+ editions and 1,50,000+ visitors. |
| /videos/ | description | 156 | Watch highlights from Aangan Exhibition in Amravati: shopping, fashion, handicrafts and cultural celebrations with women entrepreneurs from across Vidarbha. |
| /stalls/amravati/ | description | 157 | See which exhibitor stalls are still free at Aangan’s Makar Sankranti Special Edition, 9th & 10th January 2027, Abhiyanta Bhavan, Amravati. Book on WhatsApp. |

No title is over 60 characters. No title or description is duplicated. No page is missing a title or description.
