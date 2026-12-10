# Hopmodo arcade

Owns the landing page, game selection, local clip library, gallery UI and optional GCP gateway. Existing games and recognizers retain their ownership.

The production origin sends standard Google Analytics 4 page views to the
dedicated Hopmodo property. Analytics is disabled on localhost and other hosts.
Query strings are omitted, and individual `/clips/:id` URLs are grouped under one
report path. Camera frames, recordings and local clip data are never included.

Run `npm run build:arcade` at repository root, then `npm run preview:arcade` (port 5191). The build includes Motion Quest, Push-up Flight, Jump Game and six AR games under `/games/`. Each standalone game build remains available. All mounted games resolve tracking assets through the same-origin shared `/runtime/` directory. Root Sites deployment uses a Worker with static assets and optional GCP secrets.

Recording starts automatically when a game is running. Motion Quest starts after standing calibration reaches gameplay readiness, or immediately on entering its synthetic preview. Permission, model loading and initial calibration are excluded. A visible notice explains that the game, enabled camera, named body-joint coordinates and available game sound are stored on this device; microphone audio is requested only after the player clicks Record conversation and is stored as a separate local track. Each finished round produces a replay without another recording choice. Every session has a UUID v4 shared by its presentation and PoseFrames; the encoded clip has a separate artifact UUID. Explicit session identifiers distinguish immediate restarts; a previous replay can finish processing while the next round records. Backgrounding saves the current segment, and returning resumes automatic capture. The host composites the game's canvas and the camera preview already enabled in the game; it never requests an additional camera stream. Motion Quest retains the full charge, projectile, impact and victory animation before saving. Its camera stops at the final repetition; the recorder freezes the last camera frame while the game effects finish. Motion Quest AR combines mirrored camera and landmarks behind the transparent game layer; Jump Game renders over the full camera view. Saved previews and gallery uploads contain the original game view without a promotional footer or invitation.

Recording keeps up to the latest 90 seconds at normal speed. New footage replaces the oldest footage while gameplay continues. Capture ends on completion, camera loss, exit, or backgrounding, with a 100 MiB memory safety limit and a 150 MiB local library limit. An encoder or memory-limit failure is reported without interrupting gameplay. New replays and short share copies save a small JPEG alongside the video. Rolling replays use the first retained frame, so overwritten footage cannot remain in the thumbnail. Local cards load video only when the player clicks Play replay. Clips without a thumbnail show a playback placeholder without decoding while browsing. Choose Generate thumbnail to prepare and save the first frame on this device; it can be cancelled and stops if the page is hidden. Gallery, shared-clip pages and My shared clips likewise load only a still image until Play replay. Publication also uploads the chosen video’s JPEG; retry publication if the video was saved but its thumbnail upload failed.

IndexedDB stores local video blobs and their validated named-joint tracking sidecars; localStorage is unsuitable for these sizes. Only the two latest videos are retained, including in-memory fallbacks. The video, tracking sidecar, thumbnail and optional conversation track share one atomic save/eviction lifecycle and byte budget. Replay cards and newly generated share copies appear newest first immediately, and keep the same order when opening or reloading My clips. Older recordings that finish processing late keep their chronological position. Older clips are removed atomically on save and when opening an existing library. Download videos you want to keep. The byte safety limit may retain fewer than two very large clips. Page exit cannot guarantee asynchronous persistence; finish the round before closing the tab. Deleting a local clip does not revoke an already shared clip. The gallery gateway accepts clips up to 90 seconds / 200 MB. “Make short share copy” keeps up to the final 55 seconds of gameplay without promotional branding, re-encoding entirely on this device and slicing the tracking timeline to the same window. Share copies count toward the two-video library limit. Preparation takes up to a minute, can be cancelled, and stops if the tab is hidden. Preview the new copy before explicitly publishing it; creating a copy never uploads it. Full replays can also be downloaded or passed to native file sharing.

Each replay keeps the orientation at the start of its round: portrait play records a portrait video with the game viewport ratio, and landscape play retains the landscape format. The encoder keeps one size for the whole round; rotating the device affects the next round. Speed conversion, share copies, conversation mixing and branded downloads retain the recorded dimensions. Portrait downloads use the existing portrait invitation layout.

For new recordings whose actual format cannot use fast ending export, natural round completion keeps the current recorder running for a silent three-second invitation. That ending stays in the local replay, download and explicitly selected upload; download reuses the file without another ending or replay conversion. The invitation counts toward the total 90-second limit. Exit, camera interruption and backgrounding save immediately, retaining only any invitation frames already captured. Normal formats keep the unbranded replay/upload policy below. Existing unbranded clips in unsupported formats still need the labeled compatibility export.

Round completion shows a visible preparation message, then automatically focuses and scrolls to that round’s replay when it is ready. Play replay starts the video; Back to game returns to the native restart controls and pauses playback. View replay reopens the current round without publishing it. The player reserves its recorded dimensions before the thumbnail loads, so automatic scrolling lands on the video. Starting another round cancels a pending reveal, so a late save cannot interrupt new gameplay. Recording failures explain why no video is available; storage failures still show the playable in-memory replay with a download warning. Saved videos retain their original speed and game audio. Both video and optional conversation use bounded rolling buffers; the saved conversation offset follows the retained video window. For compatible formats, Download appends the existing three-second Hopmodo invitation to a temporary copy, without adding a footer to gameplay; it does not replace the unbranded preview or upload source and does not occupy a library slot. Normal MP4 and WebM downloads copy compressed gameplay and audio unchanged and encode only the ending locally. MP4 assigns the ending independent parameter identifiers within one stable AVC configuration for native-player compatibility. Neither path decodes or plays the original video. Existing unbranded clips with unsupported AVC use an explicitly labeled compatibility export. Existing clips without a compatible ending encoder use an explicitly labeled playback-length export, still without a gameplay footer. Existing previously branded recordings cannot have their baked-in branding removed.

“Share with a friend” passes the actual video File to the operating system share dialog, only from a player click and only when file sharing is supported. Otherwise, the player can download and attach it manually. “Copy game link” sends friends to the game, not to the private local clip. Cancelling sharing leaves the recording in place. Local clips also provide a complete Copy message caption to send with the video attachment; it includes the game invitation and does not claim to link to the local recording.

After uploading, and on each shared video page, Copy message includes the full viewer link, game invitation and expiry date when set. Private messages retain the access token and explain that anyone holding the link can watch; private pages have no public social-network shortcuts. Public videos offer LinkedIn, X (Twitter), and Facebook logo links that open another tab for user review while retaining the video page. X receives the complete message as prefilled text. Clicking LinkedIn or Facebook also copies the message before opening their link-sharing composer, with an explicit paste instruction and a manual-copy fallback when the clipboard is blocked. This clipboard fallback is not text prefill. Ordinary links also work in embedded browsers that do not display scripted popups. No social login, third-party SDK, automatic posting or visibility change is added. A selectable message remains available when clipboard access is blocked.

MP4 is preferred and confirmed from actual encoded bytes. Browsers without an available MP4 encoder save clearly labeled WebM files; files are never renamed to claim MP4. See [recording evidence and browser limits](RECORDING.md).

Cloud sharing on `fitness.integ.life` allows anonymous public uploads within one shared 10 GB (10,000,000,000 bytes) pool. Signed-in Integ.Life accounts each have 2 GB (2,000,000,000 bytes) for public and private videos. Private videos stay out of Gallery; the owner can share a link that friends can watch without logging in. Anyone holding that link can watch and copy it. When the anonymous pool is full, new uploads replace the oldest anonymous videos; anonymous shares otherwise expire after seven days. Account owners choose 1, 7, 30, or 90 days, or Never (the default). Permanent videos count toward the account quota until removed. Account uploads exceeding 2 GB are rejected with a suggestion to delete older shared videos. Anonymous removal requires the saved local clip on the publishing browser. `/shared` lists that account's publications across devices, shows usage, and lets the owner remove a clip and release its quota. Logging in from a local clip returns to that saved clip for review and explicit consent; it never publishes automatically. Local recordings remain device-local. GPT Sites remains separately configured with sharing disabled. See [account and quota details](server/AUTH.md). The separate teammate sharing experiment remains untouched.

## Add a game

The homepage features Motion Quest, Push-up Flight and Jump Game. Six AR games and the Orbit Pop concept sit in the expandable Other games section. Dino Run and Dino AR were removed on 2026-10-03, including their source directories and build mounts. Existing saved videos remain available for playback, download and explicit sharing; their original game IDs are retained.

Add one entry in `game-catalog.js` for the UI, build and publication allowlist, and select a presentation adapter. Prefer the native API described in [the shared gameplay host](src/gameplay/README.md); the recorder never needs a game-specific change. No generic event bus or new recognition semantics are introduced.

## Evidence

Automated synthetic browser checks cover navigation, concept controls, keyboard game entry, automatic recording, round completion, repeat rounds and local clip persistence. Server tests cover disabled configuration, consent, authorization, size and format checks. These checks do not establish human movement accuracy, exercise benefits or enjoyment. Live GCP synthetic upload, stored-object readback, anonymous playback/range requests and owner deletion passed on 2026-09-13. See [deployment evidence](deploy/gcp/EVIDENCE.md).

## Identity

The public-facing platform is Hopmodo. Repository/package names, the Sites app title and URL, game names, and the existing IndexedDB database stay unchanged. `src/brand.js` holds the public brand and canonical URL; update it if the public address changes.

## Browser references

## Landing palette refinement

The home route uses `src/landing.css`, scoped under `.landing-page`: warm ivory,
charcoal, cobalt actions, and restrained yellow accents. The illustration remains
interactive inside a contained frame. Shared and in-game styles are unchanged.
Validation on 2026-09-13: production build and eight focused browser checks passed
(landing navigation, mobile/reduced motion, keyboard Dino entry, game cards and
shared assets, and loader states at 320/390/768/1440px). Desktop and mobile visuals
were reviewed; direct Motion Quest entry retained its native interface and had
no landing-page class. These checks cover presentation, not human recognition.

- [Web Share file support and click activation](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)
- [Canvas capture streams](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/captureStream)


## Latest game mounts

Push-up Flight retains camera and pointer preview modes. Jump Game uses guided
standing calibration, hand confirmation and a countdown. Three legacy adapters
read their game states; the six AR games expose the native presentation API.
Jump Game places its game canvas over the full camera viewport. Push-up Flight
preserves the crash sequence when its camera has stopped.

All nine playable routes share the full-window game shell and local replay tools.
Orbit Pop remains a labeled button concept. Browser checks distinguish synthetic
input and public model fixtures from human recognition evidence.

## Movement control preparation

The homepage automatically preloads the shared tracking files while visitors
browse, without camera access or recording. Its compact download readout shows
measured bytes and percentage once the selected files' total is known. Cancel,
retry, slow-connection and storage-unavailable states leave the arcade usable.
Saved files are reused by all five mounted games and subsequent visits when the
browser retains them. Camera and game starts still require the player's action.
See [cache design and limits](../../packages/pose-mediapipe/README.md).

The hero places preparation in a white, ink-outlined panel below the primary
arcade action. Ink text and progress fill contrast with the yellow artwork;
cancel/retry remains a secondary text control with a 44px touch target. Status
announcements include the explanation and recovery text. Unknown totals remain
indeterminate with a stage/byte label, and retry clears stale measurements.
The loader adds no animation, including under reduced motion.

Loader UI verification (2026-09-13): production build passed. Four synthetic
worker-message browser checks cover loading, unknown total, cancel/retry, error,
and ready (saved/unsaved) at 320, 390, 768 and 1440px with reduced motion. Screenshots
were visually reviewed for loading, ready and error layouts; primary arcade
navigation remains usable. Four existing real-worker checks passed for device
cache reuse across games/visits, storage denial, slow cancellation/retry, and
simultaneous preloads. Text contrast is 15.35:1 (ink/white), action contrast 6.55:1
(cobalt/white), and progress fill/track contrast 12.18:1. Impeccable's mechanical
scan reported only the existing Arial font choices, retained from the approved
identity. These checks establish UI and download behavior, not human recognition
accuracy. Run the focused checks after building:

```sh
ARCADE_PORT=5297 npx playwright test --config apps/arcade/playwright.config.js apps/arcade/tests/tracking-loader-ui.spec.js apps/arcade/tests/tracking-preload.spec.js
```


## Play from a shared clip

Visitors can watch public clips and play without logging in. Gallery cards and
clip pages link directly to the recorded game's `/play/:id` route with its name.
The clip page puts this action above the video. Camera permissions and setup
remain in the game's own start flow. Uploading requires explicit visibility consent; anonymous uploads are public, and
accounts may select Private. Returning from login never automatically uploads.


## Optional conversation track

The game HUD offers Record conversation / Stop conversation recording. The
microphone defaults off, requires a player click, and records only during the
round. It stops on completion, failure, backgrounding or exit; late permission
results are released after cancellation. Turning it off mid-round keeps silence
in the independent track and preserves timing when it is enabled again.

IndexedDB stores `conversation: {blob, offsetSeconds}` beside the original video.
Game audio stays in the original video. The library's 150 MiB budget counts both
blobs; conversation capture has a 10 MiB safety cap. The track can be downloaded
separately. Include conversation in video locally encodes a separate replay at
playback speed, preserving the original. It is cancellable and stops when hidden.
The selected version drives preview, download, native file sharing, short copies
and Gallery publication. Switching off restores the original video immediately.
Generated versions also appear in My clips after reload. Microphone permission
is not upload consent; publication still requires explicit confirmation of visibility and permission from everyone shown.

## Illustrated game instructions

Every listed game card uses its game preview or bold poster art to invite play.
Clicking its art, title or Play now opens a matching instruction dialog before navigation.
The guide covers the goal, camera setup, three specific control steps, pause and
finish behavior, and a labeled movement sequence. Let’s play enters the existing
AR game without changing its controls or recording lifecycle. Direct `/play/`
links remain available for shared game links and returning players.

Skip tutorial enters the game and remembers that choice in localStorage for that
game on that browser. Later card clicks go straight to the skipped game while
other games continue to show their own guides. Storage denial keeps guides visible.

The dialog does not open a camera or mount a game. Escape, its close button, and
the backdrop dismiss it and restore focus/scrolling. Long guides scroll inside
the dialog, while the heading and entry button remain available. Mobile guides
stack the person diagrams with readable captions instead of shrinking the text.
Instructions and diagrams live in `src/game-guides.js` and `src/movement-art.js`.

Social sharing verification (2026-09-14): 84 unit checks and the complete build passed.
Four focused browser checks cover public platform navigation, full private link
copy/native sharing, blocked clipboard selection at 320px, and immediate sharing
after a consented upload. Uploads, clipboard, native sharing and platform responses
use synthetic fixtures; no social post or participant video was sent. Real platform
login/composer behavior and device share-sheet recipients still need manual checks.

Prefill references: [X Post button](https://help.x.com/en/using-x/add-x-share-button), [LinkedIn Share Plugin](https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/plugins/share-plugin), and [LinkedIn authenticated publishing](https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/share-on-linkedin). A live browser check on 2026-09-14 found the legacy LinkedIn `feed/?shareActive&mini=true&text=...` route redirected to the feed without opening or prefilling a composer. No undocumented LinkedIn prefill parameter is used. Facebook's documentation endpoint could not be retrieved during this check; no Facebook body-prefill claim is made.

Prefill follow-up verification (2026-09-14): 84 unit checks, the complete build,
and five focused browser checks passed. A real X composer displayed the full
synthetic message through the intent link; nothing was posted. Clicking the
Facebook logo in the local browser copied the message before navigation. LinkedIn
and Facebook use explicit copy/paste guidance; only X is claimed as body prefill.

## Languages

The menu, illustrated guides, hosted games and replay/share controls support
English and Simplified Chinese. First visits follow the browser language; an
explicit selector choice takes precedence and persists on this origin. The game
control panel shares the same choice without restarting a round.
See [translation workflow and evidence](../../docs/multilingual.md).

## Game sections and play statistics

The homepage presents Motion Quest, Push-up Flight and Jump Game under **Feature
games**. **Other games** is a smaller, initially collapsed section containing the
remaining eight playable games and Orbit Pop's clearly labeled concept preview.
All cards use their existing guides and playable routes.

The GCP deployment records anonymous/account-deduplicated play counts and active
play duration independently of recording and ratings. See [private game
statistics](deploy/gcp/README.md#private-game-statistics) for the protected admin
page, identity and timing definitions, storage, and deployment configuration.

## Unified entry

All playable routes use the common entry screen and the same left-hand start
confirmation for standing games. Push-up Flight keeps its head/shoulder start.
See [the experience review](../../docs/game-entry-review.md) and the
[shared startup boundary](../../packages/gameplay/README.md#camera-start-gesture).

## First-play entry refinement

The homepage recommends Motion Quest with a direct **Start five squats** action.
It reuses the game's illustrated guide and remembered skip choice; opening the
guide never requests a camera. Games precede the decorative playground, whose image loads lazily,
and the build story lives in a collapsed **About Hopmodo** section. English and
Simplified Chinese retain the same path. The existing shared entry and readiness
flow remain responsible for camera permission, calibration and countdown.

## Integ.Life family bar

Since 2026-12-10 the arcade pages (home, gallery, clips, account, concept previews)
use the shared Integ.Life top bar, `@integ-life/ui` 0.8.3 (`vendor/` tarball,
static `<integ-family-bar product="fitness">`, wired in `src/family-bar.js`):
product switcher and Hopmodo wordmark on the left; two icon actions (Let’s play,
The gallery); signed out, the English / 简体中文 selector and Sign in; signed in,
one avatar menu with My shared clips, My clips, language, the family Notification
settings link and Log out (the existing
`POST /api/auth/logout`). There is no theme selector (the arcade is light-only).
The bar is 57px on desktop and 48px at 700px or less. Playable game pages stay
full-screen without the bar; their control panel keeps its own selector.

Acceptance covers 320px and 390px first-screen entry in both languages, tutorial
focus restoration without camera access, loader recovery at 320/390/768/1440px,
and camera denial/retry/cleanup. These checks establish software flow and layout;
real-person recognition and physical phone performance still require trials.

Completed-round replay cards keep **Back to game**, native file sharing, Download
and explicit Upload & share visible. **More replay options** contains the game
link, short-copy preparation, deletion, thumbnail repair and the attachment
message. My clips retains the full tool set. The controls reuse existing handlers;
opening options never starts an upload, and cancellation remains visible while
a local copy is being prepared.

## Local-only and paused public clips

Every saved local card explicitly shows **Saved locally · Not publicly shared**
until an upload succeeds. The upload form offers **Keep local only** without
sending video bytes; automatic replay saving and the two-clip library limit still
apply. Download videos you want to retain beyond that limit.

Public owners can use **Pause public sharing** and **Resume public sharing** from
the local card, shared-video page or account's My shared clips. Pausing retains
the online video and poster, ownership, quota and original expiry. It removes the
Gallery entry and rejects public metadata, media, range and thumbnail reads.
Owners can still inspect their video. Anonymous owners use their original local
clip's device management key; account owners can manage it across devices.
Restoring public sharing requires explicit public consent and reuses the original
viewer URL. Removing a shared clip still permanently removes its cloud artifacts;
deleting a local clip is independent. Pausing does not extend an expiry.

The server treats older records without a publication state as published. State
changes use generation-pinned Cloud Storage reads and conditional replacement of
publication metadata, so a concurrent removal cannot be overwritten by a stale
pause/restore operation. Video and poster bytes are not rewritten. Owner checks,
same-origin protection and account CSRF apply before mutation.

## Prototype retirement validation (2026-10-03)

Dino Run and Dino AR no longer have source folders, game cards or build mounts.
Jump Game now owns the reused runner and scene; PoseCamera and fullscreen live
in their shared packages. Regression tests use the retained games rather than
the retired keyboard hosts. Existing clip metadata is still accepted for sharing,
and invitations from retired clips lead to the current arcade.

Validation: root unit tests (132), Jump Game unit tests (18), server tests (22),
Recognition Lab unit tests (5), Pi upload/identity tests (6), gateway tests (21),
and the complete nine-game build passed. Browser checks cover the arcade shell,
recording, replay/export, feedback, tracking preload, statistics, Jump Game's
full loop and Recognition Lab's camera lifecycle and local public-image model.
During migration, feedback replay focus and short landscape dialog overflow
were corrected; old fixture assertions were aligned with deliberate left-hand
entry and local blob-backed model assets. Synthetic/public-fixture checks do not
establish human recognition accuracy.
