# Lost & Found

## Project overview

Lost & Found is a responsive, static homepage concept for a city-wide lost
property service. It presents a way for people to report missing belongings,
share found items, and reconnect owners with finders. The project is built
with HTML, CSS, and vanilla JavaScript, with AOS and Flickity loaded from
CDNs.

This repository contains the homepage and its front-end interactions. It does
not include a server, database, authentication system, or a functioning item
reporting workflow.

## Homepage contents

The page is arranged into these sections:

1. **Navigation** — links to the homepage sections, with a responsive menu.
2. **Hero** — five rotating slides introducing the service.
3. **About System** — explanatory copy and a three-image carousel.
4. **Our Progress** — animated example counters for total, covered, and
   pending cases.
5. **Testimonials** — rotating example user feedback.
6. **City Wide Lost & Found Features** — eight feature cards:
   Lost Item Reporting, Found Item Submission, Location Tracking, Real-Time
   Notifications, Secure & Verified, Cloud Storage, Mobile-Friendly, and
   Community Support.
7. **Mobile App** — a promotional “Coming Soon” section.
8. **Community Reviews** — a review form and an example review list.
9. **Frequently Asked Questions** — expandable answers.
10. **Footer** — quick links, support links, and displayed contact details.

## Technology

- **HTML** in `index.html` defines the content and page structure.
- **CSS** in `styles.css` defines the layout, appearance, responsive
  breakpoints, and reduced-motion styles.
- **Vanilla JavaScript** in `script.js` controls the mobile menu, carousel
  setup, progress counters, and on-page review form.
- **Flickity** provides the hero, About, and testimonial carousels.
- **AOS (Animate On Scroll)** provides scroll-triggered element animations.
- **Google Fonts (Inter)** is loaded from Google Fonts.

AOS, Flickity, and the font are external resources, not locally bundled files.
The browser needs network access to retrieve them.

## Project files

```text
lost & found/
├── index.html
├── styles.css
├── script.js
├── javascript-explanation.txt
├── READEME.md
└── images/
    ├── Logo.png
    ├── about-images/
    ├── community-reviews-images/
    ├── faq-images/
    ├── features-images/
    ├── hero-images/
    ├── mobile-app-images/
    └── testimonials-images/
```

### Image assets

All page images are served from the local `images/` folder:

| Folder or file                                 | Use                                  |
| ---------------------------------------------- | ------------------------------------ |
| `images/Logo.png`                              | Header brand image                   |
| `images/hero-images/1.jpg` to `5.jpg`          | Hero carousel backgrounds            |
| `images/about-images/1.jpg`, `2.jpg`, `3.avif` | About carousel                       |
| `images/testimonials-images/1.jpg`             | Testimonial profile images           |
| `images/features-images/1.webp`                | Center image in the features section |
| `images/mobile-app-images/1.png`               | Mobile app preview                   |
| `images/community-reviews-images/1.jpg`        | Community reviews section            |
| `images/faq-images/1.jpg`                      | FAQ section image                    |

Keep these paths and filenames in sync with the references in `index.html`
when replacing or reorganizing images.

## Running the page

There is no package installation, compilation, or build step. Open `index.html`
in a modern browser to view the page. Alternatively, open the project folder
in VS Code and use a local static-file server such as Live Server.

Using a local server is recommended for a consistent browser experience.
Internet access is needed for the AOS, Flickity, and Google Fonts CDN
resources; local images do not require a network connection.

## JavaScript and library behavior

`script.js` waits for the document to finish loading before adding event
handlers.

- The menu button toggles the navigation menu and updates its ARIA state.
  Selecting a navigation link closes the menu.
- Flickity initializes three carousels: `.hero-carousel`,
  `.about-carousel`, and `.testimonial-carousel`. The About and testimonial
  previous/next buttons control their respective carousels.
- AOS is initialized with a 750 ms duration, a 75 px offset, and animations
  that run once. Elements opt in through `data-aos` attributes in
  `index.html`.
- An `IntersectionObserver` starts each `.stat-number` counter animation
  when it enters view. The displayed values come from the corresponding
  `data-count` attributes in the HTML.
- Submitting the review form adds a review entry to the current page and
  clears the input. The review is not saved and will disappear when the page
  is reloaded.

For a more detailed walkthrough of the JavaScript, see
`javascript-explanation.txt`.

## Functional scope and limitations

This is a front-end homepage demonstration, not a complete lost-property
management system:

- The hero, About, and testimonial carousels are interactive.
- The FAQ answers use native expandable disclosure controls.
- The progress numbers are hard-coded example values; only their animation
  is dynamic.
- Reviews exist only in the current browser page and are not sent to a server
  or persisted.
- Login, Sign Up, and report links are presentation/navigation links; there
  is no account service or lost/found report submission backend.
- Text about verification, matching, alerts, and cloud storage describes the
  proposed service experience; those systems are not implemented here.

## Customization

- Edit section text, links, FAQ content, and image paths in `index.html`.
- Update colors, spacing, typography, and responsive behavior in
  `styles.css`.
- Update menu, carousel, counter, and review interactions in `script.js`.
- To change a progress value, update the relevant `data-count` value in
  `index.html`.
- Keep any new image assets in `images/` and use relative paths such as
  `images/hero-images/1.jpg`.
