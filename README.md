# YouTube Shorts: unintended navigation on viewport resize

Independent frontend debugging case study by Guy Rosh, December 19, 2026.

## Summary
Resizing the desktop browser window while watching YouTube Shorts can unexpectedly activate a previously viewed Short and change the URL. This is a functional bug, not a demonstrated security vulnerability.

## Reproduction
1. Open YouTube Shorts and scroll through several videos.
2. Note the current video ID and URL.
3. Reduce the browser window size without scrolling.
4. Observe whether the active video and URL change; restore the window.

Expected: preserve the active video. Actual: navigation to a previously viewed video.

## Test results
| Environment | Result |
|---|---|
| Chrome | Reproduced |
| Chrome Incognito | Reproduced |
| Firefox | Reproduced |
| Edge | Not reproduced |
| Single and dual monitors | Reproduced |
| Multiple PCs | Reproduced |

Browser versions and OS details were not recorded. Results are reporter observations, not independent vendor confirmation.

## Runtime evidence
During one reproduction the viewport changed from 1365 × 911 to 403 × 387. The page remained visible. Times are relative to the page performance clock.

| Time (ms) | Event |
|---:|---|
| 14257.40 | Resize |
| 14258.40 | Scroll event |
| 14293.40 | Navigation initiated |
| 14346.20 | Second navigation event |
| 14389.70 | URL change detected: zIK4izT0AxA → 0Yco8-ZNbtQ |

The target was the immediately preceding video. Scroll was logged 1 ms after resize; navigation 36 ms after resize; URL change was detected 132.3 ms after resize (polling delay may apply).

Observed stack, in simplified execution order:

```text
onShortsContainerScroll (m=late,app:27179)
  requestAnimationFrame
  loadVideo (m=late,app:27233)
  resolveCommand
  navigate
  replaceState / replaceUrl
```

See [console evidence](evidence/console-log.txt) and [diagnostic script](diagnostics.js).

## Hypothesis and proposed remediation
A responsive layout change may move the scroll container, triggering the normal Shorts scroll handler and selecting a different video. The stack establishes the navigation pathway, not the exact faulty calculation. Preserve the active video ID across layout changes, restore its position after layout settles, and distinguish resize-induced scrolling from intended navigation. These fixes are conceptual and untested.

## Status
Reported through YouTube feedback. No official confirmation, issue ID, fix, or recognition has been received. Screen recording retained separately.

This repository is an independent investigation and is not affiliated with YouTube or Google.
