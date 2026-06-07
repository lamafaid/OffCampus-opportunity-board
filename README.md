# OffCampus — Student Opportunity Board

## 1. How to run locally

**Requirements:** Node.js 18+

```bash
git clone https://github.com/lamafaid/OffCampus-opportunity-board.git
cd OffCampus-opportunity-board
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

---
## 2. A UX decision I made and why

**Search experience:**
The search bar lives in the hero, but results are further down the page, you have to scroll to see the results. To fix this I added a sticky search bar that fades in as soon as the hero scrolls out of view, so users can always search without losing context. A live result count badge updates on every keystroke and turns red on zero results, giving instant feedback. I also added keyboard shortcuts throughout: `/` to focus the search from anywhere on the page, `Esc` to clear it, and `Enter` to trigger a smooth scroll down to results to keeping the experience fast for keyboard users.

**Swipe to bookmark on mobile:**
On mobile, the bookmark button is small and easy to miss. I added a swipe-left gesture on each card that reveals a bookmark icon underneath and triggers the save action at a 72px threshold, making bookmarking feel native and fast without needing to find the button. A toast notification confirms the action.

**Reducing steps to discovery:**
The hero features a rotating card that cycles through all listings every 3 seconds with a fade transition. Prev/next buttons and dot indicators let users manually browse, and clicking the card opens the full listing modal directly, reducing the steps from "landing on the page" to "reading a listing" to a single click.

**Transparency through feedback:**
Every action confirms itself: saving a listing shows a toast, copying a share link confirms it, clearing a search resets the count badge live. The "NEW" badge with a pulse animation signals recency at a glance. Posted dates use relative time ("Yesterday" or "2 days ago") rather than raw timestamps, matching how students actually think about it.

**Filtering that doesn't hide itself:**
Active filters show as removable chips below the filter bar so users always know what's applied and can remove individual filters without resetting everything. A "Clear all" chip handles bulk removal. On mobile the filter bar collapses into a bottom drawer to preserve screen space, with the chip count shown on the trigger button so users know filters are active even when the drawer is closed.

---
## 3. What I'd add with another week

- **Authentication** — let students create accounts, persist bookmarks across devices, and track which opportunities they've applied to.
- **Application tracking** — a personal dashboard showing saved, applied, and in-progress opportunities with status updates.
- **Admin panel** — let companies submit and manage their own listings with approval workflows.
- **Push notifications** — alert students when new listings matching their filters are posted.
- **Footer** — right now the page just ends. A simple footer with the logo, a tagline, and maybe category links would be more appealing.
- **Hover** — tooltip on company logos row — right now hovering shows the name in a MUI tooltip. Instead show a small popover with the company color, number of listings, and a "View all" link that filters by that company
- **Featured/pinned card** — make one card visually distinct with a gold border and a ⭐ Featured badge, larger than the rest in the grid. Good for sponsored listings later
- **Meaningful navigation** — replace the category filter pills in the navbar with proper navigation links: "How it Works" (a quick explainer of the Browse → Save → Apply flow), "About" (the OffCampus mission and who it's for), and "For Companies" (a landing page where employers can submit listings or express interest). The current category filters already exist in the filter bar below, making the nav pills redundant so proper nav links would serve a wider audience and make the product feel more complete.
- **Richer visual design** — improve the overall background treatment with a more dynamic animated mesh or particle system rather than the current static dot grid, giving the page more depth and personality across both light and dark modes. Add more micro-animations throughout: staggered card entrances, smooth filter transitions, and subtle parallax on the hero as the user scrolls.
- **Dark mode refinement** — the current dark mode is functional but feels like a simple color inversion. A proper dark mode would have its own design language: deeper contrast ratios, carefully chosen surface colors that aren't just darkened versions of the light palette, and the aurora gradient hero expanded across more of the page rather than just the hero section. Dark mode cards, modals, and the filter bar would each get their own tailored treatment rather than sharing a single dark background color.
- **Swipe-to-bookmark onboarding hint** — on mobile, the first time a user sees the listing cards, each card would briefly animate a small nudge to the left (a few pixels) once to hint that a swipe gesture is available, then stop. This plays only on the first visit using a localStorage flag so it never repeats, teaching the interaction without interrupting the experience or requiring a tooltip.
- **Empty hero on mobile** — on mobile the right side (preview card) is hidden, so the hero is just text and a search bar with a lot of dead space below. Adding a horizontal scroll of mini category stat cards there would fill it nicely
