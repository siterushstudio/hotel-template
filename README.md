# Hotel Website Template

## Quick start (no server needed)

1. Open **`js/config.js`** in any text editor.
2. Change your hotel name, photos, rooms, contact, colors — everything is in one file.
3. **Save** `config.js` (Ctrl+S).
4. Double-click **`index.html`** to open the website.
5. Refresh with **Ctrl+F5** (hard refresh) if you still see old text.

No Live Server, no localhost, no install required.

### Logo / hotel name

- Change **`hotel.name`** — this updates the logo automatically (nav + footer).
- Only edit **`logo.before`** / **`logo.accent`** if you set **`logo.useCustom: true`**.

## What to edit

| File | Purpose |
|------|---------|
| **`js/config.js`** | **Edit only this file** — all text, images, rooms, gallery, contact, colors |
| `css/style.css` | Advanced design tweaks (optional) |
| `js/main.js` | Do not edit unless you are a developer |

## Config sections (in order)

1. **hotel** — Name, tagline, location, description  
2. **logo** — Nav/footer logo (`before` + gold `accent`)  
3. **nav** — Book button text  
4. **marquee** — Scrolling words on homepage  
5. **colors** — Theme colors  
6. **heroDesktop** / **heroMobile** — Homepage hero  
7. **home** — About teaser, dining, pool, reviews, CTA  
8. **stats** — Number boxes  
9. **rooms** — All room cards (add/remove rooms here)  
10. **gallery** — Photos and filters  
11. **about** — About page story, values, awards  
12. **testimonials** — Guest reviews  
13. **contact** — Phone, email, WhatsApp, map  
14. **pages** — Room & gallery page titles  
15. **social** — Footer social links  
16. **footer** — Copyright & tagline  
17. **seo** — Google/browser titles  

## Rooms

Each room needs a unique `id` (1, 2, 3…). On the homepage, `home.featuredRoomIds` picks which 3 rooms to show.

## WhatsApp

Set `contact.whatsapp` to your link, e.g. `https://wa.me/919876543210`  
Set `contact.whatsappMsg` to the default message guests send.

## Images

Use full image URLs (Unsplash, your CDN, or uploaded image links).
