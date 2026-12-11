# How Did They? — The Complete Production Guide

*Everything about how this channel makes a video, from picking the topic to uploading the MP4. Read this first when starting a new episode or a new session.*

---

## 0. The channel in one page

| | |
|---|---|
| **Channel** | **How Did They?**, a faceless, animated history-engineering channel |
| **Promise** | One real historical problem per video. The myth, the real obstacle, the evidence, and an honest answer. |
| **Lane** | Real engineering problems with documented solutions: ancient building, water, medicine, navigation, communication |
| **Format** | 1920×1080, 30 fps, **7–9 min**, English voiceover recorded by the creator, burned-in captions |
| **Tooling** | Remotion 4 (React + TypeScript) in `D:\How did They\my-video` |
| **Repo** | [meesumr80/how-did-they](https://github.com/meesumr80/how-did-they), **public**, branch `main` |
| **Rendering** | **Only on GitHub Actions**, never on the creator's PC |
| **Tone** | Calm, confident, curious. Accuracy beats drama. Ad-friendly: no blood, no gore, no scary faces. |

### Standing rules (never break)
1. **Don't render on the PC.** Check in Remotion Studio, then render on GitHub (§9).
2. **New GitHub repos are always public.**
3. **From episode 2 on, use the cinematic style** with period-accurate costumes, architecture and colour grading (§6).
4. **Use original designs only.** Reference channels give us the genre, never their characters, art or look.
5. **Keep it ad-friendly.** Use diagrams, silhouettes and sheets instead of gore.
6. **Never invent quotes** for real people. "Imagine you're…" scenes are labelled 🟠 reconstruction.
7. **Commits end with** `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Commit or push only when asked.

---

## 1. The pipeline at a glance

```
 1 Topic        video-ideas.md  →  pick by hook × visuals × evidence
 2 Research     notes.md        →  claims table with 🟢 🔵 🟠 🧮 + sources
 3 Script       voiceover-v2.txt →  Script System 2.0 (3 acts, 10 beats)
 4 Package      youtube.md + TITLE-THUMBNAIL-PLAN.md → title, thumbnail, description
 5 Record       N.wav + N.srt   →  creator records; SRT from transcription
 6 Prep         public/epNN/voiceover.mp3 + src/episodes/epNN/captions.ts
 7 Build        shots.tsx · diagrams.tsx · EpisodeNN.tsx  (timed to SRT cues)
 8 Verify       Remotion Studio: scrub key frames, fix overlaps, tsc passes
 9 Render       git push → GitHub Actions "Render video" → MP4 artifact
10 Publish      upload, chapters, A/B thumbnails, end screen → next episode
11 Learn        retention graph → fix the next script
```

---

## 2. Topic selection

**Source:** [`../video-ideas.md`](../video-ideas.md) lists 55 ideas grouped by theme. Each idea has a title, the core answer and an evidence key.

### How to pick
Score each candidate from 1 to 3 on these, and pick the highest total:

| Test | Question |
|---|---|
| **Impossible image** | Can the first 5 seconds show something that looks impossible (a 2.5-ton block, water going "uphill", a patient wide awake)? |
| **Visuals** | Can most of it be shown as scenes and diagrams, not talking points? |
| **Evidence** | Is there 🟢 documented and/or 🔵 experimental proof, plus one 🟠 open question for tension? |
| **Myth to bust** | Is there a popular wrong answer (slaves, aliens, "lost recipe")? |
| **Search** | Does YouTube autocomplete or vidIQ show the exact phrase? Check this before scripting. |
| **Chain** | Does it link naturally to the next video (for the ending bridge)? |

### Evidence key (used everywhere)
🟢 documented · 🔵 shown by a modern experiment · 🟠 reconstruction / still debated · 🧮 our own calculation

### Publishing order (the chain)
Every ending teases the **next video that will really be published**:

| Order | Episode | Ending teases |
|---|---|---|
| 1 | 01 Pyramid stones | (v2) Roman concrete |
| 2 | 02 Roman concrete | Aqueducts |
| 3 | 04 Roman aqueducts | Surgery |
| 4 | 03 Surgery before anesthesia | Smallpox |
| 5–12 | Smallpox → Persian ice → Polynesian navigation → pagodas → Stonehenge → Easter Island → longitude → Chappe telegraph | see `episodes/TITLE-THUMBNAIL-PLAN.md` |

---

## 3. Research → `episodes/NN-topic/notes.md`

Each episode folder has a `notes.md` containing:
- **Search phrase** seen in autocomplete.
- **Pronunciation table** for names and places, so the recording is clean.
- **Claims table**: every factual claim, its tag (🟢 🔵 🟠 🧮) and the source to check. Mark "VERIFY" until it has been checked.
- **Visual intent**: a rough idea for the shots in each section.

**Rules**
- Use ranges and "perhaps" for estimates (e.g. Rome's population, water volumes).
- When a thumbnail or title number isn't solid, drop it. For example, Stonehenge's "225 km" became `FROM WALES?`.
- Every number gets a comparison in the script ("a thumb's thickness across a football field").

---

## 4. Scripting: Script System 2.0

**Template:** [`episodes/SCRIPT-TEMPLATE.md`](episodes/SCRIPT-TEMPLATE.md). Per-episode tables are in `episodes/NN-*/script-structure.md`.

**The one rule:** the viewer should always be holding an unanswered question, and should be sure the answer is coming.
**Length:** 1,200–1,400 words, about 7–9 minutes.

### Fill these in before writing a word
| Line | Example (Ep04) |
|---|---|
| Title question | How Did Roman Aqueducts Get Water to Go Uphill? |
| Promised clue (named in the first 45 s, shown late) | The one place Roman water really climbed, near Lyon |
| Motif object (hook → middle → payoff) | A thin line of still water in a wooden groove |
| Viewer's job: "Imagine you're…" | The engineer with 50 km and a slope as thin as a thumb |
| Big reveal (at 75–90%) | The inverted siphon |
| Payoff line | "No pumps. Just height, patience, and very careful measurement." |
| Bridge | The next video that will really be published |

### 3 acts, 10 beats
| % | Beat | Must do |
|---|---|---|
| **ACT 1: THE MYSTERY** | | |
| 0–3 | 1. Impossible image | A first sentence you can picture, with the motif in it. Never open with a date or "In this video". |
| 3–9 | 2. Myth + promise | Knock down the popular answer and promise the specific clue. |
| 9–20 | 3. Enter the story | Named people, stakes, one striking primary source. |
| 20–30 | 4. Hidden obstacle | "You might think X. It wasn't." Then "Imagine you're…" followed by "What would you do?" |
| **ACT 2: THE INVESTIGATION** | | |
| 30–48 | 5. Discoveries 1–3 | Build up: obvious → unexpected → bigger problem. Each ends on a new gap. |
| ≈50 | 6. Midpoint reset | "Everything works… except ___." The motif returns. |
| 50–65 | 7. Proof hunt | Evidence found *with* the viewer, tagged inline. |
| 65–75 | 8. The test that almost broke it | Caveats told as tension, then resolved or honestly left open. |
| **ACT 3: THE REVEAL** | | |
| 75–90 | 9. Big reveal | The strongest "wow". Pay off the promise and bring back the motif. |
| 90–100 | 10. Payoff + bridge | Answer in one breath, the payoff line, then ≤15 s into the next video. |

### Rules that keep people watching
- **No "So, what do we actually know?" recap before 90%.** It signals the end, so viewers leave.
- Use a 30–45 s loop: open a question → tension → reveal → calm explanation → next question. Vary the hook type each time.
- Use a loop tracker: every question opened must be closed before beat 10.
- Use "Imagine you're…" 2–3 times per video, labelled 🟠.
- Keep sentences under about 20 words. No trailer clichés.

### Files
- `voiceover-v2.txt` is the current System 2.0 script. Ep01–04 all have one.
- `voiceover.txt` is the original v1, kept for reference. Ep01–03 were first recorded and rendered from v1.

---

## 5. Packaging: titles, thumbnails, descriptions

**Plan:** [`episodes/TITLE-THUMBNAIL-PLAN.md`](episodes/TITLE-THUMBNAIL-PLAN.md). Per-episode kits are in `episodes/NN-*/youtube.md`.

### Title ↔ script match
- **Title = the impossible image + the mystery** (beat 1), ≤60 characters, search phrase near the front.
- **Never name the answer**, because the beat 9 reveal stays hidden.
- **Never repeat the myth**, because beat 2 knocks it down.
- Use the signature format **"How Did ___?"**. Use **"Why ___"** only when the twist is the hook (e.g. *Why Roman Concrete Heals Itself*).

### Thumbnail
- One subject, one idea, readable at about 160 px wide.
- Show the contrast (tiny people vs a huge object, calm vs danger, old vs new).
- **≤3 words** that *add to* the title. They hint at the promised clue (e.g. `JUST WATER?`, `UPHILL?`, `ON PURPOSE?`).
- One bright accent (circle or arrow) on the clue object. Use the episode's colour grade. The same frame appears in the first 5 s of the video.
- Use the prompt template at the bottom of the plan file.
- **Test & Compare:** upload 3 thumbnails per video. Check click-through rate after 48 h and average view duration after 7 days.

### `youtube.md` contains
Title options with the recommended one first, a paste-ready description, chapters (timestamps from the SRT), tags and thumbnail prompts.

---

## 6. Visual style: "cinematic 2D + 3D sets"

Chosen on 2026-12-10 after comparing two reference styles:

| Layer | What | Code |
|---|---|---|
| **Characters** | Outlined 2D cast: big round heads, dot eyes, thick ink outlines, flat colour, period costumes. They blink, talk, walk, sit, point and hold props. | `src/cinematic/toon/Toon.tsx` (`ToonCharacter`) |
| **Hero characters** (close-ups) | Detailed rig: 2.5D head turn, lip sync, expressions, rim light | `src/cinematic/hero/HeroCharacter.tsx` |
| **Big moments** | Real 3D sets with camera moves (`@remotion/three`) | `src/cinematic/three/AqueductSet.tsx` |
| **Scenes** | Layered 2D parallax: sky → far → mid → ground → foreground, with haze and depth of field | `src/cinematic/look.tsx` (`Camera`, `Layer`, `Haze`), `world.tsx` |
| **Explanations** | Diagrams on "survey paper", ink lines, water in blue | `src/episodes/epNN/diagrams.tsx` |
| **Overlays** | Title panels, questions, chapter cards, evidence badges, document cards, big stats, captions, next card | `src/cinematic/overlays.tsx` |
| **Sound** | Original ffmpeg-made sound effects (whoosh, pop, stamp, water, river, wind, clock…) | `public/sfx`, `scripts/make-sfx.sh`, `src/components/sfx.tsx` |

**Colour grades** (`Graded grade="…"`):
- `golden`: Roman exteriors
- `dusk`: openings and endings
- `sea`: harbours
- `fresco`: ancient sources and diagrams
- `candle`: lamplit interiors
- `gaslight`: 1840s operating theatre
- `ether`: Boston 1846
- `winter`
- `edo`
- `lab`: modern science
- `night`

**Per-era accuracy:** costumes, buildings and props must fit the time and place.
- Rome: tunics with red stripes, togas, stone pines, insulae, temples.
- 1840s: frock coats, gas light.

### Reference samples in Studio
- `StyleSample`: the mixed style (3D channel glide, bridge reveal, outlined cast in front of the 3D set, cast sheet).
- `CharacterShowcase`: the detailed hero rig (lineup, close-up head turn, comparison, walk cycle).

---

## 7. Recording → prep

1. **The creator records** `voiceover-v2.txt`, using the pronunciation table in `notes.md`.
   - Record in a quiet room, mic 15–20 cm away, with about 1 s of silence at the start.
   - Use WAV 48 kHz.
   - Small mistakes are fine: re-read the sentence and keep going.
2. **Make an SRT** with Whisper, CapCut or similar. Sentence-level cues are fine.
3. Save both to `episodes/NN-topic/N.wav` and `N.srt`. Raw `.wav` files are git-ignored.
4. **Convert the audio** for the video:
   ```
   ffmpeg -i episodes/NN-topic/N.wav -codec:a libmp3lame -b:a 192k public/epNN/voiceover.mp3
   ```
5. **Generate the captions** as `src/episodes/epNN/captions.ts`: an array of `{ startMs, endMs, text }` per SRT cue.
   - **Fix transcription typos** here (e.g. "Leone" → "Lyon", "carabitis" → "chorobates"). Captions are burned in, so they must be right.
   - Keep the cue numbering identical to the SRT, because scenes are timed by cue number.

---

## 8. Building the episode

### Folder layout
```
src/episodes/epNN/
  captions.ts      ← generated from the SRT (step 7)
  props.tsx        ← episode-specific objects (e.g. chorobates, fountain)
  shots.tsx        ← full scenes: 2D parallax sets with the outlined cast, 3D set shots
  diagrams.tsx     ← explanation boards
  EpisodeNN.tsx    ← assembly: Scenes + Beats timed to cues
src/Root.tsx       ← register <Composition id="EpNN-Name" … />
```

### Timing by cue
`src/lib/timeline.tsx` provides these helpers:
- `const c = makeCueFrame(CUES, 30)`: `c(n)` is the frame where cue *n* starts, 4 frames early so visuals lead the words.
- `const d = (n, from) => c(n) - c(from)`: a time inside a beat, relative to cue `from`.
- `<Scene name from={c(a)} to={c(b)}>` holds one script section and fades in and out.
- `<Beat name at={c(x)} until={c(y)}>` holds one shot inside it.
- Duration = last cue end + 2 s.

### Map the script beats to scenes
Each Script System 2.0 beat becomes a named `<Scene>` in the same order:
1. Hook
2. Myth + promise
3. Story
4. Obstacle
5. Discoveries 1–3, each with a `CineChapter` card
6. Midpoint
7. Proof
8. Problem
9. Reveal
10. Payoff, then Next

On top of every episode, always:
- `<Audio src="epNN/voiceover.mp3">` and a low `drone`
- `<Letterbox />`, `<CineBug />`, `<CineCaptions cues={CUES} />`

### Shot rules
- **Every claim gets a visual:** a scene, a diagram, a document card or a big number.
- **Show evidence tags on screen** with `CineBadge` (documented / experimental / reconstruction).
- **Motif shots:** the motif object appears in the hook, the middle and the payoff.
- **Change something every 3–6 s:** a new shot, overlay, callout, stamp or camera move.
- **Use 3D for 4–6 big moments per episode.** It's slower to render.
- On light "paper" boards, use dark text (`BigStat color="#3A2E26"`). White text disappears.

### 3D sets (`@remotion/three`)
- `AqueductSet` takes a `CamMove` (`from`/`to` position + target, `dur`). Episode camera moves live in `shots.tsx` → `MOVES`.
- **Check every camera start position.** A camera too low or too close ends up inside a hill or fills the frame with a wall.
- Rendering on GitHub uses software WebGL: `Config.setChromiumOpenGlRenderer("swangle")` in `remotion.config.ts`.

### Ep04 as the worked example
| Script beat | Shots |
|---|---|
| Hook | 3D crane over the bridge → Rome street with a fountain → "not a single pump" → question over the wide 3D shot |
| Myth + promise | 3D arches + `MISLEADING` stamp → hidden-channel cross-section → Lyon map (promise) → chorobates (motif) |
| Story | Countryside (Aqua Appia) → Frontinus at his desk → illegal-tap diagram |
| Obstacle | Roman road (`NO` stamp) → slope diagram (ok / steep / shallow / uphill) → "imagine you're the engineer" → thumb across a football field → `NO LASERS / NO GPS / NO MAPS` → "What would you do?" |
| Discoveries 1–3 | Spring + height-as-fuel gauge → chorobates levelling itself → step survey → route map with tunnel → underground benefits |
| Midpoint | "The plan works" → land drops away → detour vs bridge → 3D Pont du Gard + ≈50 m |
| Proof | Nîmes slope profile + "≈25 cm per km" → Vitruvius and Frontinus document cards → distribution tank (castellum) |
| Problem | `NEVER FOUND` (chorobates) → uneven slope profile → "didn't need to be perfect" |
| Reveal | Animated siphon → Lyon's four aqueducts with siphons → "Roman water climbed." → lead pipe with mineral crust |
| Payoff | 3D channel glide + answer pills → siphon recap → payoff line over the sunset pull-back → Next: surgery |

---

## 9. Verify, then render

### Verify in Studio (never a local render)
1. `npm run dev` starts Remotion Studio on port 3000. Open the composition.
2. Jump to frames with `window.remotion_setFrame(frame, 'EpNN-Name', 0)` in the browser console, or scrub the timeline. Check at least one frame per beat.
3. Look for:
   - text overlapping text or captions
   - characters hidden behind overlays
   - 3D cameras inside geometry
   - light text on light boards
   - animations that start too late
4. Check the console for errors. `npx tsc --noEmit` must pass.

### Render on GitHub
```
git add <files> && git commit && git push origin main
gh workflow run render.yml --repo meesumr80/how-did-they -f composition=EpNN-Name
```
The workflow (`.github/workflows/render.yml`) runs these jobs:
- **plan:** counts the frames.
- **video:** 8 parallel jobs render the muted parts.
- **audio:** renders the full soundtrack as one WAV.
- **combine:** ffmpeg joins the parts, adds AAC audio and faststart, then uploads the MP4.

Download the MP4 from the run's **Artifacts**. They're kept for 14 days.

---

## 10. Publish

1. Upload the MP4. Paste the title, description, chapters and tags from `youtube.md`.
2. Upload 3 thumbnails to **Test & Compare**.
3. Add an end screen linking the next video in the chain, and a pinned comment asking the episode's open question.
4. Update the publishing-order table (§2) if the plan changes. Rewrite the bridge if the next video changes.

## 11. Learn from the retention graph
| Drop at… | Likely cause | Fix next time |
|---|---|---|
| 0–30 s | The thumbnail promise isn't met fast enough | Show the thumbnail image within 5 s |
| Beat 3 | Too much background | Cut dates; add a person and the stakes |
| Beat 5 | The discoveries feel equal | Make them build up; end each on a gap |
| ≈50% | No reset | Add a midpoint twist |
| Before the payoff | Ending signals came too early | Remove the recap; hold the reveal later |
| Spikes | A moment people rewatch | Do more of that kind of visual |

Compare each episode only with the channel's own earlier episodes.

---

## 12. Lessons learned (gotchas)

| Problem | Fix |
|---|---|
| SVG `clipPath`/gradient ids repeat across instances, so clipping silently fails, especially with Remotion's **premount**, where hidden copies are in the page | Make ids unique with `React.useId()` |
| Dark dots and seams at knees and elbows on tapered limbs | SVG arc sweep flags. Draw capsule end caps with cubic curves, not `A` arcs. |
| Striped-looking limbs | Use one filled tapered path, not stacked strokes |
| Overlays colliding with captions or badges | Board notes go under the title (top-left). Badges are top-right. Captions own the bottom. |
| 3D shots blank or failing on CI | GitHub runners have no GPU, so use `swangle` |
| Transcription typos in burned-in captions | Fix them in `captions.ts`, keeping the cue numbers |
| A teaser pointing to a video that doesn't exist | Write each bridge last, once the next video is fixed |

---

## 13. Status (2026-12-10)

| Ep | Topic | Script | Recorded | Built | Rendered |
|---|---|---|---|---|---|
| 01 | Pyramid stones | v1 ✓ · v2 written | v1 | ✓ | ✓ |
| 02 | Roman concrete | v1 ✓ · v2 written | v1 | ✓ | ✓ |
| 03 | Surgery before anesthesia | v1 ✓ · v2 written | v1 | ✓ | ✓ (run 48469356765) |
| 04 | Roman aqueducts | **v2** | **v2** (`4.wav`) | ✓ mixed 2D + 3D style | started on GitHub (run 48610256872) |
| 05–12 | See the title plan | Titles planned | — | — | — |

**Using the v2 scripts for Ep01–03** means re-recording them. Re-time each episode to the new SRT (regenerate `captions.ts` and re-map the cue numbers in `EpisodeNN.tsx`), then render again on GitHub.

---

## 14. Quick checklists

**Before scripting**
- [ ] The topic passes §2 and the search phrase is checked.
- [ ] `notes.md` has a claims table and pronunciations.
- [ ] The seven "fill these in" lines are written.

**Before recording**
- [ ] All 9 checks in the pre-record list in `SCRIPT-TEMPLATE.md` say "yes".
- [ ] Every 🟠 claim is worded as uncertain.

**Before rendering**
- [ ] Captions are typo-free and the cue numbers match the SRT.
- [ ] Every beat is checked in Studio; no overlaps; 3D cameras are clear.
- [ ] `npx tsc --noEmit` passes. The composition is registered in `Root.tsx`.

**Before publishing**
- [ ] The title (≤60 characters), 3 thumbnails, description and chapters are ready.
- [ ] The ending bridge points to the next video that will really be published.
