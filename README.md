# SlabTrack: A Stock-Style Portfolio Tracker for Collectible Cards

![React](https://img.shields.io/badge/React-19-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6)
![Vite](https://img.shields.io/badge/Vite-8-646CFF)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4)
![License: MIT](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-Prototype-orange)

**[Try the live prototype](https://whirl-both-41852583.figma.site/)** | **[Watch the demo video](https://youtu.be/dJz61VTxZBA)**

> The login screen is a design mockup. Just click **Log in** to enter the demo. No account is needed.

![SlabTrack dashboard](dashboard.png)
*The main dashboard: total portfolio value, an interactive time-range chart, and top gainers and losers.*

## Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Demo Video](#demo-video)
- [How I Built It](#how-i-built-it)
- [Design Decisions](#design-decisions)
- [Challenges and What I Learned](#challenges-and-what-i-learned)
- [Try It](#try-it)
- [What's Next](#whats-next)
- [Contact](#contact)
- [License](#license)

## Overview
Collectible trading cards are often worth real money, and their prices move a lot like stocks do. Collectors tend to track them in spreadsheets or scattered apps, which makes it hard to see how a collection is doing as a whole.

**SlabTrack** is a concept for a clean, investment-style app where a collection is treated like a portfolio. You see one total value for everything you own, and you can open any single card to see how it performs, just like opening a stock page.

The most important design choice was separating **graded** cards (professionally authenticated and scored) from **ungraded** cards. They are priced and analyzed differently, so each gets its own details.

In short:
- See your whole collection's value and daily change at a glance
- View performance over 1 day, 1 month, 1 year, or year to date
- Browse every card you own, and filter graded vs. ungraded
- Explore an open market of cards with price trends and popularity scores
- Add new cards to your portfolio

**Note:** This is an unofficial fan concept and a front-end prototype. All names, prices, and numbers are **fake sample data**. It uses generic placeholder cards and no real card artwork, logos, or brand names. It is not affiliated with any trading card company.

## Features
- **Log in screen** with a clean, minimal layout
- **Dashboard** with total portfolio value, daily gain or loss, and a stock-style line chart with 1D / 1M / 1Y / YTD views
- **Stat tiles** for all-time gain/loss, cards owned, and graded vs. ungraded split
- **Top Gainers / Top Losers** lists
- **Holdings table** showing each card's type, quantity, price, daily change, and total value
- **My Collection** grid with Graded / Ungraded filters and set, rarity, and sort menus
- **Open Market** screener with search, price changes, volume, popularity meter, and 7-day trend sparklines
- **Add Card** modal that changes its fields depending on graded or ungraded
- **Profile** page with account summary and settings
- **Account slide-out menu** from the sidebar

## Tech Stack
| Area | Tools |
|---|---|
| Framework | React 19, TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS v4 |
| Design and generation | Figma Make |
| Hosting | Figma Make publish |
| Package manager | pnpm |

## Screenshots
<table>
  <tr>
    <td width="50%"><img src="login.png" alt="Log in screen"><br><em>Log in screen</em></td>
    <td width="50%"><img src="collection.png" alt="My Collection"><br><em>My Collection with graded/ungraded filters</em></td>
  </tr>
  <tr>
    <td width="50%"><img src="open-market.png" alt="Open Market"><br><em>Open Market screener with sparklines</em></td>
    <td width="50%"><img src="account-menu.png" alt="Account menu"><br><em>Sliding account menu</em></td>
  </tr>
</table>

## Demo Video
[![SlabTrack demo video](https://img.youtube.com/vi/dJz61VTxZBA/maxresdefault.jpg)](https://youtu.be/dJz61VTxZBA)

[Watch the walkthrough with voiceover on YouTube](https://youtu.be/dJz61VTxZBA)

In the video I log in, scrub the portfolio chart, switch between time ranges, filter the collection by graded and ungraded cards, and open the account menu.

## How I Built It
1. **Planned the product.** I started with the question "what would a stock app look like if the assets were cards?" and listed the screens needed: login, dashboard, collection, market, add card, and profile.
2. **Set a design system first.** I chose colors, fonts, and spacing up front so every screen would match (see below).
3. **Generated the prototype in Figma Make** with a detailed prompt, then revised it in rounds. For example, I replaced a "Market open" status in the top bar (cards don't trade on a schedule) with search and a market index chip.
4. **Added interactions.** I asked for a draggable chart, working time-range toggles, and the account slide-out menu.
5. **Published it** and moved the source into this repo.

## Design Decisions
- **Dark theme with one accent color.** Background `#0F1115`, panels `#1A1D24`, accent `#6366F1`. Green `#22C55E` and red `#EF4444` are reserved for gains and losses, the same convention stock apps use.
- **Inter font with tabular numbers**, so prices line up cleanly in columns.
- **Placeholder cards only.** Real card art is copyrighted, so I used original geometric designs. A production version would pull images from a licensed or official source.
- **Graded vs. ungraded is a core split.** Graded cards show grading company, grade, and cert number. Ungraded cards show condition and an "is grading worth it?" idea.
- **Built to look like it's for adults.** Data-dense tables, restrained color, and no playful decoration, to suggest investing rather than a toy collection.

## Challenges and What I Learned
- **Scoping.** I wanted a lot of screens, so I decided early that only a few needed to be interactive. This kept the project finishable in a day.
- **Copyright.** My first idea used real card images. After reading about the rules, I switched to placeholders so the public repo stays safe.
- **Fitting the idea to the product.** A "market open" indicator made sense for stocks but not for cards, so I swapped it for features that actually fit.
- **Getting AI output into a repo.** Figma Make generated the whole app in one large `App.tsx`. My first GitHub upload silently left out the `src` and `public` folders, because the "choose your files" button selects files but not folders. Dragging the folders in fixed it, and I learned to check an upload's file list before committing.
- **Fixing one thing can miss another.** I removed the "Market open" label from the top bar, but it still appeared on the Open Market page. Reviewing every screen after a change is now part of my process.

## Try It
**The quickest way is the [live prototype](https://whirl-both-41852583.figma.site/). No install needed.**

<details>
<summary>Want to run it on your own computer? (optional)</summary>

You need [Node.js](https://nodejs.org/) and [pnpm](https://pnpm.io/).

```bash
# 1. Clone the repo
git clone https://github.com/FranciscoN07/slabtrack-collection-tracker-mockup.git
cd slabtrack-collection-tracker-mockup

# 2. Install dependencies
pnpm install

# 3. Start the dev server
pnpm dev
```

Then open the local address printed in your terminal.
</details>

## What's Next
- Split the single `App.tsx` into reusable components
- Remove the leftover "Market open" label on the Open Market page
- Connect real price data from a licensed card-pricing API
- Add real accounts and a database so portfolios are saved
- Build the "Add Card" flow so it actually updates the portfolio
- Add watchlists and price alerts
- Add mobile layouts

I'm happy to hear feedback on the design or UX. Reach out below.

## Contact
**Francisco Narvaez** | [LinkedIn](LINKEDIN_URL) | [Email](mailto:fjnjr1@gmail.com) | [More projects](https://github.com/FranciscoN07)

## License
Released under the [MIT License](LICENSE).
