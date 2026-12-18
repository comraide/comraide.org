# Comraide marketing site — product specification

One static page at **comraide.org** that explains what Comraide is, why it exists and how to install it, and sends visitors to the GitHub repository. This document is the binding content specification; AGENTS.md is the binding engineering specification.

## Audience and tone

The audience is non-technical: people who journal or want to track their life, care about privacy, and may never have run a server. Copy must be plain, warm and honest — short sentences, no jargon, no hype, no invented claims. Every capability described must come from the facts below; do not invent features, testimonials, usage numbers or comparisons. English is the default and source locale; Russian and Spanish are required, and translations must preserve the same facts and structure. The product name is capitalized **Comraide**.

## Facts about the product (the only source of truth for copy)

- Comraide is a self-hosted personal journal that lives in your Telegram chat. You write short messages about your life — a workout, a meal, a trip, how you feel — and the bot understands them, files them away and confirms what it saved. Later you can ask for lists and totals.
- There are no fixed categories: the bot invents tags as needed and reuses the user's own. Starting to track something new needs no configuration.
- It understands dates relative to when the message was sent, in the user's timezone, and keeps measurements in their original units — it never converts units.
- Ongoing activities: write `started a workout` and follow-up messages attach to that activity until the user taps the finish button, writes that it ended, or 8 hours pass.
- Long-term memory: stable facts about the user (location, age, weight, occupation or anything else) are stored with their last-updated time and given back to the model as context.
- Interface languages: English, Russian and Spanish; the bot answers in the language of the message.
- Commands: `/list`, `/stats`, `/retry`, `/language`, `/help`.
- Several users can share one installation, each seeing only their own data; access can be restricted to chosen Telegram user IDs.
- A web admin interface lets the operator browse users and transcripts and manage admin accounts.
- Honest limitations: text only — photos, voice and files are ignored; no charts, no advice, no unit conversion; deleting a message in Telegram does not delete the local copy; private chats only.
- Self-hosted privacy posture: the journal lives only in the operator's own database on their own server. Telegram transports the messages. The AI endpoint chosen by the operator receives the current message text, timezone, recent tag names and stored memory facts — never other messages, Telegram identifiers or database credentials. Let's Encrypt sees the admin domain name and contact email. There is no telemetry and no other outbound integration.
- Installation today: a small Linux VPS with Docker, a domain name, a Telegram bot token from @BotFather and an OpenAI-compatible endpoint. One command installs everything including automatic HTTPS:

  ```sh
  curl -fsSL https://comraide.org/deploy.sh | bash
  ```

- The project is open source at **https://github.com/comraide/comraide**.
- The bot demo is available at **https://t.me/comraidebot**.
- Roadmap direction: platform-agnostic — run anywhere, eventually even locally on a phone; end-to-end encryption so no one but the user can read the journal; privacy-respecting AI — providers that do not track data and local models; a user-facing analytics interface (Telegram mini-app).

## Page structure

One page, in this order. Section names are guidance, not required headings.

1. **Hero** — the name Comraide, one-sentence explanation of the idea, and three clear actions: the install command (copyable), the bot demo link and the GitHub repository link.
2. **How it works** — the journal-in-Telegram idea told simply: write freely, the bot understands and organizes, ask for lists and totals. Include the no-fixed-categories idea, ongoing activities and long-term memory in plain words. A small invented example conversation (clearly illustrative) is welcome.
3. **Privacy** — the self-hosted story: your server, your database, no telemetry, you choose the AI provider. State plainly what the AI endpoint does receive.
4. **Installation** — the four prerequisites in plain language and the install command. Link to the GitHub repository for full documentation.
5. **Roadmap** — where the project is heading, as short bullets. Frame as direction, not promises.
6. **Footer** — GitHub link, the comraide.org domain, nothing else. No legal entity, no copyright year range claims, no license claim (the project has not chosen a license — never state or imply one).

## Design requirements

- Modern, calm and clean; one coherent visual theme. System light/dark preference support is welcome but a single polished theme is acceptable.
- Responsive mobile-first layout; the page must be fully usable and readable on a phone.
- The install command must be monospace in a distinct block with a copy-to-clipboard affordance implemented without a client-side framework; a tiny inline script is acceptable, with select-on-tap fallback.
- Subtle illustrative visual interest is welcome (e.g. a stylized mock chat exchange built in pure HTML/CSS). No stock photos, no external image services, no icon CDNs. Inline SVG icons only.
- The page must feel fast and lightweight because it is: keep client-side JavaScript tiny and limited to the copy-button and language-dropdown enhancements. The language control should use HTML5 disclosure behavior rather than a select input, so it can still open without JavaScript.

## Metadata and discoverability

- Meaningful localized `<title>` and meta description, Open Graph and Twitter card tags using the comraide.org absolute localized URLs, a favicon and a simple SVG-derived social preview image generated at build time or committed as a static asset.
- `robots.txt` allowing everything and a `sitemap.xml` listing the localized page URLs and their language alternates.

## The deploy script at /deploy.sh

The site must serve the installer script as a plain-text static asset at the exact path `/deploy.sh`, because the documented install command downloads it from there. Vendor a copy of `scripts/deploy.sh` from the main repository (https://raw.githubusercontent.com/comraide/comraide/master/scripts/deploy.sh) into the site project as a static asset, with a clearly documented note in the repository that it is a mirror and how to update it. The file must be served byte-identical to the vendored copy, without minification or transformation.

## Explicit non-goals

No blog, no documentation pages, no pricing, no accounts, no contact forms, no newsletter, no analytics or tracking of any kind, no cookie banners (there are no cookies), no frameworks beyond the prescribed stack, no additional content pages beyond the localized versions of the single shared page.
