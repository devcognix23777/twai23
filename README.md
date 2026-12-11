# TradingWave AI (TWAI)

**The AI that trades with discipline: one AI core, eight specialist agents and one engine for research, paper trading and live execution through your own broker.**

Design system: **Paper & Ink** · Themes: **Light (default) + Dark** · Stack: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Zustand, Motion, TradingView Lightweight Charts.

```
┌──────────────────────────── TRADINGWAVE AI CORE ────────────────────────────┐
│                    Central intelligence and orchestration                    │
├──────────────────────────────────┬───────────────────────────────────────────┤
│ Market Data AI · live feeds      │ Strategy AI · strategy creation          │
│ Backtesting AI · simulation      │ Execution AI · broker connectivity       │
│ Risk AI · risk surveillance      │ Research AI · quantitative research      │
│ Portfolio AI · portfolio intel   │ System AI · uptime and recovery          │
├──────────────────────────────────┴───────────────────────────────────────────┤
│           UNIFIED TRADING ENGINE · Research · Paper Trading · Live           │
└──────────────────────────────────────────────────────────────────────────────┘
```

Every agent's status is **derived from real subsystem health** (feed messages, configured credentials, running jobs, paper-book state) in `src/lib/agents.ts`. Nothing is simulated: an agent with nothing to do says *idle*, and an unconfigured integration says *not configured*.

## Modules and routes

| Route | Module | Agent | Data source |
|---|---|---|---|
| `/` | Public home page: hero with live chart (BTC / ETH / SOL, EUR/USD), live ticker strip, architecture, unified engine story, market coverage, principles | — | Binance klines + kline/miniTicker streams, ECB via Frankfurter, live agent health |
| `/terminal` | Command Centre (AI Core, agent grid, sessions, watchlist, connectivity) | Core | All of the below |
| `/markets`, `/markets/[symbol]` | Crypto, FX, India (NSE/BSE/MCX) boards and symbol charts | Market Data AI | Binance WebSocket + REST, ECB via Frankfurter, Angel One SmartAPI or Zerodha Kite Connect |
| `/strategies` | Rule-based strategy builder with templates | Strategy AI | Local store |
| `/backtest` | Historical simulation engine with metrics | Backtesting AI | Binance klines / Kite historical |
| `/paper` | Paper trading: order ticket, blotter, account | Execution AI | Local paper engine on live prices |
| `/portfolio` | Paper book + broker holdings | Portfolio AI | Paper store, Angel One / Kite holdings |
| `/risk` | Exposure, concentration, drawdown surveillance | Risk AI | Paper book + live prices |
| `/research` | Indicator studies and quantitative research | Research AI | Binance klines |
| `/system` | Feed health, latency, reconnects, recovery | System AI | Health store |
| `/settings` | Theme, broker connection, preferences | — | `/api/status` |

The home page lives in the `src/app/(site)` route group with its own minimal nav and footer; every terminal route lives in `src/app/(app)` under the app shell (sidebar, topbar, bottom nav on phones).

Server APIs (`src/app/api`): `broker/angel/{login,logout,quote,historical,instruments,portfolio}`, `broker/kite/{login,callback,logout,quote,historical,instruments,portfolio,orders,ticker-auth}`, `explain` (optional Gemini plain-language backtest explanation), `status` (booleans only, never key material).

## Getting started

```bash
pnpm install
cp .env.example .env.local   # fill in only what you use
pnpm dev                     # http://localhost:3000 (home) · /terminal (Command Centre)
```

Crypto (Binance) and FX (ECB) work with **no keys**.

India markets (NSE, BSE, MCX) come from your own broker API, whichever is connected:

- **Angel One SmartAPI (free, includes market data):** create an app at smartapi.angelbroking.com, enable TOTP, set `ANGEL_API_KEY` and `SESSION_SECRET`, then sign in daily in Settings with client ID, MPIN and TOTP. Quotes poll every 5 s (SmartAPI allows 1 quote request/s, 50 symbols each); candles and holdings included. Instruments resolve from Angel's public instrument master, including MCX front-month futures.
- **Zerodha Kite Connect (₹500/month for data):** set its redirect URL to `<origin>/api/broker/kite/callback`. Live order placement stays **off** unless `KITE_ENABLE_LIVE_ORDERS=true`.

A connected broker takes priority; with both connected, Angel One feeds the India boards.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` / `pnpm build` / `pnpm start` | Develop, build, serve |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm lint` | ESLint (next/core-web-vitals) |
| `pnpm test` | Vitest unit tests (indicators, backtest, paper engine, sessions, Kite, agents, formatting, motion text/count helpers, live-feed status, navigation, WCAG contrast of every token pair) |
| `pnpm test:e2e` | Playwright: every route × dark/light × mobile/tablet/laptop/desktop-XL, axe WCAG 2.2 AA scan, overflow check, screenshots |
| `pnpm check:feeds` | Pings the real public feeds and reports HTTP status and latency |

CI (`.github/workflows/ci.yml`) runs typecheck, lint, unit tests, build and the e2e suite on every push and PR, and uploads the Playwright report with screenshots of both themes. `deploy.yml` deploys `main` to Vercel (region `bom1`, Mumbai) once the repo has `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` secrets.

## Paper & Ink design system

- **Look:** ultra-minimal and editorial. Light is the default: warm off-white paper (`#FAFAF7`), near-black ink text, hairline borders, soft radii. Dark is deep ink (`#0A0A0B`), never neon.
- **Brand:** Quantum Violet is the single accent (focus, active states, chart line, italic accents). Aqua and Lime are reserved for market semantics and sparing highlights. Bullish/bearish colours are WCAG AA in both themes.
- **Tokens:** `src/styles/tokens.css` defines every colour as an `R G B` triplet under `:root, [data-theme="light"]` and `[data-theme="dark"]`: surfaces, text, borders, brand, market semantics (bullish, bearish, warning, neutral), agent identities, radii, spacing, motion, layout. `tailwind.config.ts` maps them to utilities, so components never hard-code colour.
- **Typography (`next/font/google`):** **Geist** for UI, body and display; **Geist Mono** for prices, tickers, timestamps (tabular figures); **Instrument Serif** italic for editorial accents in display headlines (`*word*` in a `SplitText` headline, or the `.serif-em` class). A fluid `clamp()` scale (`text-display-2xl … text-display-sm`, `text-lead`) with tight tracking, a 12-column grid and a max-width container (`.container-site`).
- **Motion (`motion`, imported from `motion/react`):** reusable primitives in `src/components/motion`: `SplitText` (per-word or per-character mask-up + blur-in, staggered on view), `RotatingWords` (kinetic word swap with a reserved width, so no layout shift), `Reveal` / `RevealGroup` (scroll reveals), `CountUp` (counts to a real value; final value is server-rendered), `Magnetic` (pointer-follow CTAs, fine pointers only), `Parallax`, `DrawLine` (connectors that draw in) and `HeroBackdrop` (hairline grid, drifting light fields, film grain). Everything animates transform and opacity only; with `prefers-reduced-motion` every primitive becomes instant and the ticker strip stops. Terminal pages fade/slide in through `src/app/(app)/template.tsx`.
- **Theme management:** `next-themes` on `data-theme`, `defaultTheme="light"`, system detection off, persisted; charts re-theme through `useChartTheme` (which also resolves the mono font for the canvas).
- **Charts:** `PriceChart` (candles/line) and `AreaPriceChart` (violet gradient area with crosshair, used by the home hero) on lightweight-charts.
- **Primitives:** `src/components/ui` (Badge, Button, Card, Dropdown, Field, Icon, Modal, PriceCell, Skeleton, StateView, StatusDot, Table, Tabs, Toast, Tooltip), restyled to the same hairline language with subtle hover/press motion.
- **States:** `StateView` and `BrokerGate` render loading, empty, disconnected, error, not-configured and permission-denied states. Timestamps carry an "as of" (`AsOf`) so stale data is never shown as live. The home chart's status comes from `deriveLiveState` (`src/lib/data/feed-status.ts`): *live* only while that symbol's messages are fresh, otherwise *connecting*, *stale* or *feed unreachable*, with an honest error state and no placeholder data.
- **Responsive:** checked at 375 / 768 / 1280 / 1920. Sidebar on laptop/desktop, icon rail on tablet, bottom navigation on mobile (`MobileNav`); the home page has its own top nav with a mobile menu.
- **Accessibility:** WCAG 2.2 AA contrast enforced by unit tests on every text/surface pair; axe scans in e2e; visible focus rings; animated text is `aria-hidden` with the plain sentence provided to screen readers.

## Honesty rules (no dummy data)

- No fake prices, feeds, fills or agent activity. Every number comes from Binance, the ECB, Zerodha Kite, or the user's own paper book.
- A feed is only shown as *live* when its socket is actually delivering messages; otherwise it shows *connecting*, *stale*, or *disconnected*.
- Paper fills use the last real price; they are labelled as paper everywhere.

## Limitations

- `api.binance.com` returns HTTP 451 from some regions (including US-hosted servers); the app falls back to `data-api.binance.vision` automatically.
- Live India data needs your own Angel One SmartAPI app (free) or Kite Connect subscription, plus a daily sign-in. Live order placement is implemented for Kite only and is off by default; Angel One is data, candles and holdings.
- Angel One quotes refresh by REST polling (5 s); its WebSocket 2.0 stream is not wired in yet.
- Strategies, settings and the paper book persist in the browser (localStorage); there is no server database yet.
- The Gemini explanation is optional and only appears when `GEMINI_API_KEY` is set.
- The app uses server API routes, so it needs a Node host (Vercel, Render, a VM); GitHub Pages can only serve static files and cannot run it.

## Disclaimer

TradingWave is software, not investment advice. Trading carries risk of loss. Live order placement is your responsibility and is disabled by default.
