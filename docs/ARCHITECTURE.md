# Atlas Architecture

## Current deployment unit
One Vite + React client application, deployed as a static site.

## Data ownership
| Data | Source of truth | Persistence | Sensitivity |
| --- | --- | --- | --- |
| Seeded sample library | `src/App.tsx` | Bundled client asset | Public/sample |
| User-added library items | Browser `localStorage` | Per-browser | Private to device |

## Key decisions
- The prototype is local-first: it avoids accounts, a database, and remote APIs until multi-device persistence is an evidenced need.
- Domain behavior lives in `src/library.ts`, where it is unit tested independently from the UI.
- Vercel serves the static build; there are no server functions, secrets, or environment variables.

## Revisit triggers
Introduce an authenticated backend only when users need sync, sharing, backup, or data portability. At that point, define ownership, authorization, export/delete behavior, and recovery before implementation.
