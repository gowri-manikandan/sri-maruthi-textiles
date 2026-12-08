# Sri Maruthi Textiles — Homepage Redesign Spec (Step 5)

Build the new homepage in this Next.js project so it matches the approved mockup in `docs/redesign/mockup/homepage-mockup.dc.html`.

The mockup is written in a design-tool format: `{{...}}` placeholders, `<sc-for>` loops, `<sc-if>` conditions and a `DCLogic` class at the bottom. Read it for layout, spacing, CSS and behaviour. Do NOT copy that syntax into the app; rebuild it as normal React components.

## Ground rules

- Never use the words "handloom", "artisan", "traditional loom", "terry", "pile", "plush", "bespoke", "custom weaves", "worldwide", "pan-India". The mill uses power looms, and the towels are flat-woven.
- Keep every product name exactly as it is today (e.g. "23 X 46 White Bath Towel"). The name is NOT the size. Show size on its own line: "Size: 22 × 44 in".
- Do not invent facts. Anything not given here stays as written or becomes a clearly marked TODO.
- Mobile first. Most buyers browse on phones over mobile data.
- Work on a new branch. Do not commit, push or open an MR until Sridevi has reviewed the code.

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `bg` | `#FFFFFF` | Page, header, cards, form, footer |
| `band` | `#F8F5EE` | Alternate sections ("Look closely", "Ordering is simple") |
| `ink` | `#1A1714` | Headings, primary buttons, marquee band, contact section, enquiry bar |
| `text` | `#2B2B2B` | Body text |
| `muted` | `#5C554B` | Secondary text |
| `gold-text` | `#7A5712` | Small labels, links on hover, accent text (passes 4.5:1 on white) |
| `zari` | `#C9A14A` | Decoration only: stripe, dividers, stamp, icons. Never for body text |
| `border` | `#ECE5D7` | Card borders |
| `cream` | `#F8F4EA` | Text and buttons on `ink` backgrounds |
| `whatsapp` | `#1D6B45` | WhatsApp buttons only |

Fonts, loaded with `next/font/google`:
- Headings: Fraunces (weights 400, 500, 600; italic 400).
- Body: Noto Sans (400, 500, 600), with Noto Sans Tamil and Noto Sans Malayalam in the stack for `/ta` and `/ml`.

Radius: cards 18–20px, buttons fully round (999px), inputs 12px. Container: max-width 1240px, side padding 32px (20px under 560px).

Signature "zari stripe" (under the header and above the footer):

```css
.stripe {
  height: 12px;
  background: linear-gradient(to bottom,
    #1A1714 0 1.5px, transparent 1.5px 3px,
    #C9A14A 3px 9px, transparent 9px 10.5px,
    #1A1714 10.5px 12px);
}
```

## Page sections (top to bottom)

1. **Header** (sticky, white at 94% with blur): wordmark "Sri Maruthi Textiles" + "TIRUPPUR · SINCE 2005"; nav Collection, About, How to Order, Contact; language switch EN / தமிழ் / മലയാളം; green "WhatsApp us" button. Nav collapses on mobile into a menu button. Use the real logo from `public/images/logo-emblem.png` instead of the "SM" circle in the mockup.
2. **Hero**: small gold line "Pallagoundenpalayam, Tiruppur · Since 2005"; H1 "Cotton towels, woven by our family since 2005."; subline; buttons "See the collection" and "WhatsApp us"; fact row 33 towel designs / 10 pcs minimum per model / 1–2 days to dispatch. Right side: four towel photos fanned like cards, plus the slowly rotating black-and-gold stamp.
3. **Marquee band** (ink background): model names scrolling in italic Fraunces, gold diamond separators, pauses on hover. Decorative, so `aria-hidden`.
4. **What we weave**: four tiles (Plain 7, Checked 16, White 8, Kora 2). Counts come from the product data, not hard-coded. A tile links to the collection, filtered to that type.
5. **Towels our buyers reorder most**: filter chips (All, Plain, Checked, White, Kora) and product cards: photo, type badge, name, "Size: …", blend, and an "Add to enquiry" / "Added to enquiry" toggle. Link "See all 33 towels →" to `/collection`.
6. **Look closely** (band background): four zoomed crops with captions Even weave / Firm edges / Neat ends / Colours that stay. They zoom further on hover.
7. **Our story**: founder photo (placeholder until supplied), "80+ looms running" card, heading "A family mill in Pallagoundenpalayam", founder quote, signature "Maruthachala Moorthy, Founder", stats 2005 / 15–20 weavers / Family run.
8. **Ordering is simple** (band background): three steps joined by an animated dashed gold thread; info pills; link to `/how-to-order`.
9. **Where our towels go**: town pills Calicut, Palakkad, Coimbatore. No customer names or quotes until permission is given.
10. **Talk to us** (ink background): WhatsApp and call buttons, address, email, GSTIN, and a short form (name, phone, what do you need) on a white card.
11. **Footer**: stripe, one line about the mill, links, GSTIN and copyright.

All copy is in the mockup file. Use it word for word.

## Behaviour

- **Enquiry list**: a client-side store (React context or Zustand) shared across pages and kept in `localStorage`, read and written inside try/catch. When at least one towel is in the list, a black bar slides up at the bottom: "N towels in your enquiry", short names, "Clear", and "Send on WhatsApp".
- **WhatsApp message**: open `https://wa.me/919344606026?text=` with this text URL-encoded:
  ```
  Hello Sri Maruthi Textiles, I would like rates for:
  - <name> (<size>) - qty:
  My shop and town:
  ```
- **Filters**: client-side, with the selected type kept in the URL (`?type=checked`) so a filtered view can be shared.
- **Languages**: routes `/en`, `/ta`, `/ml`, using either the App Router `[lang]` segment or the project's existing i18n setup. Text lives in `messages/en.json`, `ta.json` and `ml.json`. Only `en` is final; `ta` and `ml` copy the hero lines from the mockup and are marked "needs native review". Add `hreflang` alternates.
- **Contact form**: posts to the existing enquiry handler if there is one. Otherwise, build the WhatsApp message from the form.

## Animations

- **On page load**:
  - hero lines rise in one after another, 150 ms apart;
  - the towel cards slide in, then drift gently;
  - the stripe draws from left to right;
  - the stamp rotates slowly (one turn every 26 s).
- **On scroll**: sections fade up. Use CSS `animation-timeline: view()` where the browser supports it, with an IntersectionObserver fallback.
- **On hover**:
  - cards lift by 6 px;
  - product photos zoom by 6%;
  - buttons lift by 2 px.
- **When adding to the enquiry list**: the check icon pops.
- **Reduced motion**: everything is disabled under `prefers-reduced-motion: reduce`.
- **Libraries**: CSS only, or Framer Motion if it's already in the project. Don't add a heavy animation library.

## Product data

Create a single source, `data/products.ts`, shaped like this:

```ts
type Towel = {
  id: string;            // "888", "73146"
  slug: string;          // "888-checked"
  name: string;          // unchanged trade name
  type: "plain" | "checked" | "white" | "kora";
  size: string;          // "24 × 48 in"
  blend: string;         // "80% cotton · 20% polyester"
  colours: string[];     // TODO: confirm per model
  images: { folded: string; flat?: string; closeUp?: string };
  popular?: boolean;     // shows in "reorder most"
};
```

- Move all 33 existing products into it, keeping their current names and sizes.
- Rewrite each description to the format "Size · one sentence on how it looks · blend", with no terry or plush wording.
- Mark which models are popular with TODO; Sridevi will confirm the list.

## Images

- Use `next/image` everywhere, with `sizes` set correctly. The current site serves images at 3840 px wide, which is far too heavy.
- Serve AVIF/WebP. The new photos are in `docs/redesign/images/`.
- Give every product photo a consistent 4:5 frame on a white background.

## SEO

- **Homepage meta tags:**
  - Title: "Sri Maruthi Textiles | Cotton Towel Manufacturer, Tiruppur"
  - Description: "Family-run cotton towel mill in Tiruppur since 2005. Plain, checked, white and kora towels for wholesale buyers in Tamil Nadu and Kerala."
- **One H1 per page:** the hero heading.
- **Structured data:** add LocalBusiness JSON-LD with the name, address (1/37, Gandhi Nagar, Pallagoundenpalayam, Uttukuli (Tk), Tiruppur, Tamil Nadu 638056), phone, email and GSTIN.
- **301 redirects** in `next.config`:
  - `/products` → `/collection`
  - `/products?category=<x>-towels` → `/collection/<x>`
  - `/checked-cotton-towels` → `/collection/checked`
  - `/wholesale-cotton-towels` → `/how-to-order`
  - `/about-us` → `/about`
- **Clean-up:** remove the "Explore Pages" and "Specialized Wholesale Hubs" link strips, and remove "handloom" from every meta tag, alt text and JSON-LD entry.

## Accessibility

- Use real `<button>`, `<a>`, and `<label>` + `<input>` elements.
- Touch targets must be at least 44 px.
- Text contrast must be at least 4.5:1. Zari gold `#C9A14A` is never used for text.
- Icon-only buttons need an `aria-label`.
- Decorative SVGs get `aria-hidden`.

## Placeholders and open TODOs

- Founder photo and close-up shots: placeholder blocks until Sridevi supplies photos.
- Facts still to confirm: start year (2005 or 2006), MOQ, dispatch time, payment terms, sample policy, working hours, which models are popular, colours per model.
- Testimonials: hidden until customers give permission.
- Products affected by the legal reservation check: keep them in the data file, but add an `active` flag so they can be hidden.
- Tamil and Malayalam copy: needs a native speaker's review before launch.

## Done when

- The homepage matches the mockup at 1440 px, 768 px and 390 px widths.
- Lighthouse on mobile scores at least 90 for Performance, Accessibility and SEO.
- The enquiry list, filters, language switch and WhatsApp links all work.
- The old URLs redirect correctly.
- No banned words remain anywhere in the site's source.
