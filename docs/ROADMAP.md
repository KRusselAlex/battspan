# Roadmap

One phase at a time. The app must stay runnable after each.

| Phase | Scope | Done when | Status |
| --- | --- | --- | --- |
| 1. Setup | Expo, TypeScript, Router, first screen | App seen running on the iPhone | In progress: device test pending |
| 2. UI foundation | Tabs, dashboard, empty states, buyer guide, About, English and French | Navigation tested on the iPhone | In progress: see below |
| 3. Diagnostic engine | Models, calculations, anomalies, confidence | Automated tests pass | Not started |
| 4. Analytics parser | Import and parse `.ips` / `.analytics` | A real report imports correctly | Not started |
| 5. Monitoring | Battery observations with recorded gaps | Real observations stored | Not started |
| 6. Controlled tests | Test sessions, interruption recovery | A session completes on the iPhone | Not started |
| 7. Reports | History, comparison, PDF export | A PDF is exported and shared | Not started |
| 8. Native integration | Swift modules, only if needed | Development build tested | Not started |
| 9. Refinement | Performance, accessibility, privacy, release | Compliance checklist complete | Not started |

## Phase 2 detail

Built from the 42-screen design: the five tabs in their empty state, Language, Privacy, Disclaimer and About.
Added to the design: the buyer guide and French.

Still to build from the design: onboarding, battery tips, "Check online", reported-health entry, "Delete all data",
and the import, test, monitoring and report flows (Phases 4 to 7).

Differences to settle in the design: "Suspicious" status, "Medium" confidence, test length by time only, and "4,352 mAh"
as design capacity. The [methodology proposal](METHODOLOGY_PROPOSAL.md) changes all four.
