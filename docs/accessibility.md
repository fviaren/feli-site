# Accessibility

The site aims for [WCAG 2.2](https://www.w3.org/TR/WCAG22/) level AA. This
page records how that's checked, what testing found and what's still open.
Last full review in December 2026.

## How it's checked

### Automated, on every pull request

The end-to-end tests run in Chromium, Firefox and WebKit in CI, on the
production build. Each check covers every page and the not found page.

| Check                                          | What it catches                                                                                                           | Spec                    |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| axe, in light and dark mode and at phone width | Missing names, contrast, ARIA misuse, tap target size                                                                     | `accessibility.spec.ts` |
| Keyboard                                       | Skip link, focus after changing page, carousel keys and single tab stop, dialogs closing and returning focus              | `keyboard.spec.ts`      |
| Reflow at 320px                                | Content needing horizontal scrolling (WCAG 1.4.10)                                                                        | `reflow.spec.ts`        |
| Text spacing                                   | Text cut off or overlapping when readers add spacing (WCAG 1.4.12)                                                        | `text-spacing.spec.ts`  |
| High contrast                                  | Dots, timeline and dialog edges that vanish in forced colours. Chromium only, the one engine Playwright can emulate it in | `high-contrast.spec.ts` |
| Landmarks and lists                            | Sections announced as regions, lists without bullets that Safari wouldn't announce                                        | `accessibility.spec.ts` |
| Header                                         | The sticky header hiding a focused link or the target of a `#link`                                                        | `header.spec.ts`        |
| Print                                          | The printed Resume leaving out navigation and buttons                                                                     | `print.spec.ts`         |

Automated tools find only part of the problems, so each of these was
followed by testing by hand.

### By hand

- Keyboard only, in Chrome and in Safari on macOS
- NVDA with Chrome on Windows
- VoiceOver with Safari on macOS
- Windows high contrast mode
- 200% browser zoom
- Reduced motion turned on in the operating system
- Printing the Resume to PDF, on A4 and Letter
- A phone, in Chrome on Android, in portrait and landscape

## What testing found

Each finding was fixed in its own pull request, with a test where the
problem can be tested.

| Found with            | Problem                                                                                          | Fix                                                                                                                                             |
| --------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Playwright in Safari  | A hairline of the hidden header showed at the top of the page                                    | Moved it 1px further out of view ([#11](https://github.com/fviaren/feli-site/pull/11))                                                          |
| Phone                 | The header's focus ring stayed on after a tap, and the carousels didn't fit in landscape         | Focus ring only for keyboard focus, carousels capped to the screen height ([#13](https://github.com/fviaren/feli-site/pull/13))                 |
| Reduced motion review | The Resume's download button still animated its colours                                          | The transition only runs when reduced motion is off ([#14](https://github.com/fviaren/feli-site/pull/14))                                       |
| High contrast         | The current carousel dot, the timeline and the dialog's edge disappeared                         | System colours for the dots and timeline, and an outline that only shows in high contrast ([#14](https://github.com/fviaren/feli-site/pull/14)) |
| Keyboard              | After changing page from the menu, focus stayed in the menu, and Tab went through the menu again | Focus moves to the new page's heading ([#15](https://github.com/fviaren/feli-site/pull/15))                                                     |
| NVDA                  | Every section name was read twice, as a region and as a heading                                  | Sections no longer have a name of their own, the heading gives it ([#16](https://github.com/fviaren/feli-site/pull/16))                         |
| NVDA                  | "Read more about" was read as "Read moreabout"                                                   | The full name moved to `aria-label`, keeping "Read more" as the visible text ([#16](https://github.com/fviaren/feli-site/pull/16))              |
| NVDA                  | The dialog's Close button was announced as a form                                                | A plain button closes the dialog ([#16](https://github.com/fviaren/feli-site/pull/16))                                                          |
| VoiceOver             | Lists without bullets were read item by item, without saying they were a list                    | `role="list"` on those lists ([#17](https://github.com/fviaren/feli-site/pull/17))                                                              |

## Decisions worth knowing

- **Carousels follow the
  [APG carousel pattern](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/).**
  The images are one tab stop, and the arrow keys move between them, so Tab
  can leave a carousel without visiting every image. The dots aren't in the
  tab order, because for keyboard users they repeat the arrow buttons.
  Pointer and screen reader users can still use them.
- **The arrow buttons use `aria-disabled`, not `disabled`, at either end.** A
  disabled button loses focus, and keyboard users would be sent back to the
  top of the page.
- **An image button is named by the image's alt text.** It's what HTML does
  without ARIA, and it's read the same way in every screen reader tested.
- **Dialogs are the native `<dialog>`**, opened with `showModal()`, which
  keeps focus inside and closes on Escape.

## Known limits

- After the Read more dialog closes, NVDA briefly reads "Skip to content"
  before the button that opened it. Focus is back on the button, as the
  keyboard test checks. It doesn't happen after closing the image dialog.
- In Safari in full screen, Escape closes a dialog and also leaves full
  screen. Safari always does this, and a page can't prevent it.
- High contrast is only tested automatically in Chromium, and by hand in
  Chrome and Edge on Windows, where it's used.
- Playwright's WebKit on Windows isn't Safari. Real Safari was checked by
  hand on macOS. Playwright's WebKit doesn't move to links with Tab, so the
  skip link test is skipped there.
- Not tested yet: JAWS, VoiceOver on iOS, TalkBack on Android and voice
  control.
