# Atlas Project Contract

## Mission
Deliver a calm, capable home for a person's media, ideas, and cultural history. The immediate product goal is a responsive, local-first media library that feels meaningful on first use and stays easy to extend.

## Current stage
Prototype. Optimize for a reliable core flow, visual clarity, and learning—not speculative scale or backend infrastructure.

## Product soul
Atlas helps curious people keep the things shaping their worldview by being calm, expressive, and precise, while refusing to become noisy, generic, or opaque.

## Repository map
- `src/App.tsx` — current user interface and local interaction flow
- `src/library.ts` — domain types and pure library behavior
- `src/library.test.ts` — focused behavior tests
- `src/App.css` — responsive visual system
- `docs/` — product and architecture records

## Commands
- Install: `npm install`
- Develop: `npm run dev`
- Test: `npm test`
- Lint: `npm run lint`
- Build: `npm run build`

## Change rules
- Keep core collection behavior local and reversible until real multi-device or collaboration requirements exist.
- Add a test before production behavior in `src/library.ts`.
- Preserve keyboard access, visible focus, zero-result feedback, and reduced-motion support.
- Do not add remote APIs, authentication, payments, or AI behavior without a concrete product requirement and accompanying trust/error states.
- Report checks actually run; never claim browser verification without driving the app.
