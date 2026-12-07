# Public product media — 7 December 2026

## Real screenshots used

All source requests used the verified `sjungwon03` actor and only public official assets. Images were visually inspected before use. The owner requested reuse across their Theorvane product sites; copyright and upstream notices are retained in each affected public `screenshots/NOTICE.txt`. No private profile, account, project or media was used. Files are encoded locally as WebP without cropping, compositing, generative editing, or upscaling.

| Source | Identity and provenance | Reuse / presentation |
| --- | --- | --- |
| [OpenScene editor](https://github.com/Theorvane/OpenScene/blob/v0.11.0/docs/assets/screenshots/editor.jpg) | Official release-tag documentation asset; Git blob `144efe44e2c1f98c9fe72291abe33a87a9df0e98`; 1600 × 1000 | OpenScene MIT. Actual development-build UI with the isolated public **Field Notes — a short story** demo. Release builds can differ. Used on OpenScene and the studio; 800px and 1600px variants. |
| [OpenScene canvas](https://github.com/Theorvane/OpenScene/blob/v0.11.0/docs/assets/screenshots/canvas.jpg) | Official release-tag documentation asset; Git blob `71b4a2e3a999a64251fa1d4815187d26e234619a`; 1600 × 1000 | Same demo and MIT attribution. Used on OpenScene; 800px and 1600px variants. |
| [LabFox home](https://github.com/Theorvane/LabFox/blob/89b4824ac945019fa4cfd11e08d30aeb0f5024aa/docs/images/home.png) | Official public source asset at immutable commit; Git blob `22652a200fd6af0ba910311e4b21d18363e0ef44`; 420 × 913 | LabFox Apache-2.0, with owner-authorized official brand reuse. Actual app UI showing the public `gitlab-org/gitlab` project. Used on LabFox and the studio at original pixel width. |
| [LabFox review](https://github.com/Theorvane/LabFox/blob/89b4824ac945019fa4cfd11e08d30aeb0f5024aa/docs/images/review.png) | Same official commit; Git blob `4f6183aa82715d6918aed746dee316714c6bc111`; 420 × 913 | Actual app review UI for the public demo project. Used on LabFox at original pixel width. |

OpenScene's [capture notes](https://github.com/Theorvane/OpenScene/blob/v0.11.0/docs/assets/screenshots/README.md) identify isolated app profiles, real Electron UI, and supplied AI-generated demo footage from [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill/blob/3145261a1c19f399b9520fad7fdac741871e1426/demos/footage/README.md), MIT, copyright 2026 kajisho5. The footage was imported for demonstration; the screens do not establish video generation by OpenScene or a successful model/AutoClip run. The illustrative chat fixture was intentionally not used. OpenScene, footage and LabFox license notices travel with the redistributed media.

`ProductScreenshot` reserves image dimensions, uses descriptive alternative text, exposes source attribution and supports responsive `srcSet` / `sizes`. Screens below the initial viewport load lazily. Desktop OpenScene uses the 1600px assets; narrow viewports can select 800px files. LabFox assets are not enlarged at encoding time.

## Sites without a suitable actual screenshot

- **TypeMCP:** its public tree contains abstract hero artwork, not an application screenshot. The landing uses a real TypeScript declaration example and an explicitly labeled contract illustration.
- **TypeChain:** public npm documentation and the existing public site provide code and contracts; no suitable current actual UI screenshot is available. The landing uses the existing declaration example and an ownership illustration.
- **PlanGuard:** the public source contains an icon but no actual Action output screenshot. The landing shows an explicitly labeled workflow illustration and abbreviated configuration, not an invented product dashboard.
- **Proxmox MCP:** a local stdio integration with no public screenshot or GUI. The landing shows a labeled connection illustration and the verified release-install command, not a fabricated control panel.
- **Studio:** has no standalone application UI; it reuses the attributed real product screenshots above alongside original static CSS linework.

## Update procedure

Recheck public visibility, source commit/tag, image provenance, product scope and reuse permission. Fetch only the intended official asset; keep its Git blob and source URL. Use the repository's `sharp` dependency to resize with `withoutEnlargement: true` and encode WebP at quality 88. Preserve the entire screenshot. Record original and encoded dimensions, retain notices, review the final pixels, and verify alternate text, layout, responsive selection and image loading in desktop/mobile browser captures. Do not promote a development screenshot into proof of an unverified released feature.
