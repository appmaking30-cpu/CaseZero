# CaseZero progress and verification history

## Historical verified baseline — 4 December 2026 (serialized local-save writes)

The existing application revision `40a521f4e378f65e133dd865a93782b324191602` has completed both automated workflows:

- [Workspace run 46881316035](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46881316035): TypeScript, unit tests, Expo web export, Chromium setup, complete mobile browser walkthrough and screenshot upload passed.
- [Android run 46881316345](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46881316345): Android native generation, Gradle release assembly, APK payload checks and artifact upload passed.
- Standalone APK artifact [15604302413](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46881316345/artifacts/15604302413), 47,705,919 bytes; SHA-256 `0cb713a31242ded4825dace1078ae013512d08c5f5be442e06676c96caa4ad68`. Artifact expiration is 1 January 2027.
- Browser preview artifact [15604025397](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46881316035/artifacts/15604025397), 3,200,487 bytes; expires 2 March 2027.

The runtime change in this revision serializes asynchronous writes per storage instance and key, preventing an older delayed checkpoint from overwriting a newer one. Regression coverage also checks that a failed write does not block a subsequent retry. This establishes the tested helper behavior; it does **not** establish Android process-death durability or successful physical-device restoration.

## Release gate still open

The Android artifact is built and its expected package payload was verified by CI. Physical installation and a complete Case 001 playthrough on an actual Android device remain outstanding, as do device checks for TalkBack, touch interactions, landscape layout and cold-restart recovery. Do not describe Case 001 as physically Android-tested or release-ready until those checks are recorded in [CASEZERO_ANDROID_DEVICE_TEST.md](CASEZERO_ANDROID_DEVICE_TEST.md).

Cases 007–040 still have navigation/save-restore smoke coverage rather than full individual investigation playthroughs. The campaign's 66 numbered cases are not the planned 1,000+ finished mysteries. Cloud sync, automatic push notifications, production backend, production signing, Play Store publishing and monetization remain future work.

# Current development checkpoint — 2 December 2026 (ordered local-save writes)

## Prevent overlapping save writes from restoring an older checkpoint

The CaseZero screen writes progress after state changes. Those writes are asynchronous, so rapid interactions can create overlapping writes for the same save key. The storage helper now serializes writes per storage instance and key. This preserves the order in which the app requested checkpoints, while allowing unrelated keys to save independently. A failed earlier write does not block the next save attempt.

Added regression coverage for:
- A delayed older write followed by a newer checkpoint; the newer value must remain stored.
- A failed write followed by a successful retry; the queue must recover.

This is a storage reliability change, not a new gameplay feature. It does not claim to prove Android process-death behavior; physical-device testing remains required.

A safety branch was created before the change: [casezero-safety-checkpoint-2026-12-02-serialized-saves](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-12-02-serialized-saves).

The original Replit workspace and original ZIP remain untouched. Development stays on the existing Expo Router / React Native / TypeScript application. Verification will be reported only after the new GitHub Actions runs finish.

---

# Current development checkpoint — 30 November 2026 (Case 001 evidence fairness)

## Remove the answer from the opening evidence while preserving a fair proof chain

A focused content audit found that the original 21:13 porter addendum quoted the exact conclusion: it named the blue envelope, said it was moved to the luggage-office shelf, and stated the protective motive. That made the tutorial's deduction too close to reading the answer from one clue.

The clue now records only: “Upper shelf cleared before repair”, signed M.R. It still supplies the dated maintenance context and the signed action, but does not identify the item or state the motive. The player must connect it with the service-key register, cart-wheel trace, Jo's 21:12 report, Nia's observation of the damp parcel, the 21:18 inventory slip and the intact seal. The review proof text now explains that combined chain and distinguishes the addendum's limited wording from the conclusion.

The suspect and motive choices, correct answer, four-event timeline, save format and scoring are unchanged. This is a content-fairness correction, not a new mechanic.

Source/test commit is being verified by the new GitHub Actions runs; do not call this revision tested until those runs finish.

## Verified baseline immediately before this change

- [Workspace run 46262204474](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46262204474) completed successfully for commit `591a12cf9dd3319e6de8096f60601eb0f21d9bbf`: TypeScript, 323 unit tests (323 pass, zero fail), Expo web export, Chromium setup, complete mobile browser smoke and screenshot upload all passed. Preview artifact [15311175416](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46262204474/artifacts/15311175416), 3,199,318 bytes, SHA-256 `a08541c1a39b846ec9e0531f41b07251e60fbe0a4bd6e2e0307596ed2a86b91f`.
- [Android APK run 46262204440](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46262204440) completed successfully for the same commit. Gradle release assembly, manifest/bundle/ARM64 payload checks and artifact upload all passed. APK artifact [15310693540](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46262204440/artifacts/15310693540), 47,705,636 bytes, SHA-256 `745f3bf237dc10c9161a5a243a4249638b7b2e4eeafefaf826a4b379dee634a4`, expires 29 December 2026.
- The 29 November checkpoint document was written while those runs were still active; the actual completed results above supersede that interim status.
- Successful browser and APK workflows still do not establish physical Android installation, native process-death persistence or TalkBack behavior. Those device checks remain outstanding.

## Preservation and workflow

- Original Replit workspace remains the untouched reference: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects).
- Original source ZIP remains preserved on `replit-original-backup-2026-10-31`: [BothHauntingProjects.zip](https://github.com/appmaking30-cpu/CaseZero/blob/replit-original-backup-2026-10-31/BothHauntingProjects.zip), 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- Canonical app remains the existing Expo Router / React Native / TypeScript project at `original-projects/BothHauntingProjects/artifacts/casezero`; development remains on `casezero-development`. No restart or template replacement.
- Continue standard public-repository GitHub Actions checks and APK builds. No paid Replit Agent, EAS build, API or hosting was used.
- Physical Android installation, complete Case 001 phone playthrough and TalkBack verification remain release gates.

---

# Current development checkpoint — 29 November 2026 (Case 001 timeline clarity and Android device-test readiness)

## Make the tutorial's four-event puzzle unambiguous

The Case 001 evidence includes contextual timestamps in the maintenance ticket and porter addendum as well as the four selectable timeline cards. The old instruction said to arrange the "verified events" without explicitly limiting the puzzle to the four cards, which could make a careful player wonder whether every timestamp inside the evidence belonged in the sequence.

The timeline subtitle now says: "Place these four event cards in time order, earliest first. Other timestamps in the evidence provide context."

The browser smoke asserts that exact instruction on the restored timeline screen. This is a clarity-only change: the four cards, answer order, evidence, story, scoring and save rules are unchanged.

Commits:
- [98ceada — Clarify the four-event Case 001 timeline instructions](https://github.com/appmaking30-cpu/CaseZero/commit/98ceada33b53660944ae0aa75314b26d978c8417).
- [591a12c — Assert clear Case 001 timeline instructions in browser walkthrough](https://github.com/appmaking30-cpu/CaseZero/commit/591a12cf9dd3319e6de8096f60601eb0f21d9bbf).

A rollback branch was created before the application/test changes: [casezero-safety-checkpoint-2026-11-29-timeline-instructions](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-29-timeline-instructions).

## Android device-test checklist

Added [CASEZERO_ANDROID_DEVICE_TEST.md](https://github.com/appmaking30-cpu/CaseZero/blob/casezero-development/CASEZERO_ANDROID_DEVICE_TEST.md) with an exact-build recording sheet and a physical-phone checklist for Case 001: briefing, five clues, three required witness responses, four-card timeline, optional hint, correction of a wrong sequence, field notebook, deduction retry, final review, cold restart, touch targets and TalkBack.

## Verification status at this checkpoint

The new changes triggered:
- [Workspace checks — run 46262204474](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46262204474). Dependency installation, TypeScript and the full unit-test step have passed. Expo web export was still running at the last check; browser smoke and screenshot upload are pending.
- [Android standalone APK — run 46262204440](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46262204440). Dependency installation, TypeScript, the full unit-test step, Android SDK setup and native project generation have passed. Gradle release assembly was still running at the last check; payload verification and APK artifact upload are pending.
- The preceding complete verification for commit `12294622b5865c8c14fedc46ab6cbb5e82bdec0a` passed: [workspace run 46145829089](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46145829089) and [Android run 46145829032](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46145829032). Its APK artifact [15264636158](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46145829032/artifacts/15264636158) is 47,705,699 bytes and expires 28 December 2026.

The successful previous APK predates the timeline-instruction text change. Do not call it the latest revision. No fresh APK for `591a12c` is confirmed at this checkpoint. Browser/CI results do not replace physical Android installation, process-death save testing or TalkBack verification.

## Preservation and workflow

- Original Replit workspace remains the untouched reference: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects).
- Original ZIP remains on `replit-original-backup-2026-10-31`: [BothHauntingProjects.zip](https://github.com/appmaking30-cpu/CaseZero/blob/replit-original-backup-2026-10-31/BothHauntingProjects.zip), 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- Canonical application remains the existing Expo Router / React Native / TypeScript project at `original-projects/BothHauntingProjects/artifacts/casezero`; development remains on `casezero-development`. No restart or template replacement.
- Continue using standard public-repository GitHub Actions runners for TypeScript, unit tests, browser checks and standalone APK assembly. No paid Replit Agent, EAS build, API or hosting was used.

---

# Current development checkpoint — 28 November 2026 (Case 001 cold-start save/resume coverage)

## Exercise every major tutorial checkpoint across a full app reload

The existing browser walkthrough already checked partial evidence restoration and a solved-timeline reload. This focused test-only pass extends that coverage to the remaining tutorial checkpoints:

- The briefing screen is restored after opening the case file but before inspecting clues.
- All five inspected evidence records survive a cold reload, and the player remains at the evidence gate before interviews.
- One required answer from each of the three witnesses survives a reload; the app resumes directly at the timeline, without requiring the three optional follow-ups.
- After the timeline is solved and the player selects Miles Renn plus the protective motive, both selections and their selected visual styling survive another reload before the conclusion is submitted.

The browser test waits for the persisted AsyncStorage-backed web record to reach each expected state before reloading. It then checks the resumed screen and relevant restored controls. This is a browser cold-reload regression test; native Android process-death behavior still needs physical-device verification.

No game runtime code or mystery rules changed in this pass.

Source commit: [12294622 — Test Case 001 cold-start resume at every tutorial checkpoint](https://github.com/appmaking30-cpu/CaseZero/commit/12294622b5865c8c14fedc46ab6cbb5e82bdec0a).

Rollback checkpoint before this change: [casezero-safety-checkpoint-2026-11-28-save-resume-smoke](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-28-save-resume-smoke), created from development head `8666d14bcc3e9fb696982f57442b81762db0e3e2`.

## Verification status for this revision

- The change triggered [workspace run 46145829089](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46145829089) and [Android APK run 46145829032](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46145829032).
- Workspace run [46145829089](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46145829089) has completed successfully for commit `12294622b5865c8c14fedc46ab6cbb5e82bdec0a`: TypeScript, 323 unit tests (323 pass, zero fail), Expo web export, Chromium setup, the complete mobile browser smoke, and screenshot upload all passed. Preview artifact [15263572891](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46145829089/artifacts/15263572891), 3,199,394 bytes, SHA-256 `67a5a1183fd33cca34ab2f2358cc47d66ec0d9125b2c53c2277b6c6ec3563874`.
- Android run [46145829032](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46145829032) has passed dependency installation, TypeScript, all 323 unit tests, and Android native generation; Gradle release APK assembly is still running. No APK artifact for this revision is confirmed yet.
- The immediately preceding content-integrity revision `54849669a7166e01215ab57359bbc951dd143f6c` is also fully verified by workspace run 46001342099 and Android run 46001342201. The latter uploaded APK artifact [15200615855](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46001342201/artifacts/15200615855), 47,705,674 bytes.

## Preservation

- Original Replit workspace remains the untouched reference: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). No Replit Agent usage or workspace writes.
- Original ZIP remains preserved on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- Canonical app remains the existing Expo Router / React Native / TypeScript project at `original-projects/BothHauntingProjects/artifacts/casezero`; development remains on `casezero-development`. No restart or template replacement.
- Standard GitHub-hosted `ubuntu-24.04` workflows remain the typecheck, unit-test, browser-smoke and standalone APK route. No paid Replit Agent, EAS build, API, or hosting was used.
- Physical Android installation, full phone playthrough and TalkBack verification remain outstanding.

---

# Current development checkpoint — 27 November 2026 (Case 001 content-integrity regression tests)

## Protect the tutorial's selectable answers and witness records

A focused test-only pass added two Case 001 integrity checks:
- The correct suspect and motive answer keys must point to real selectable records, and the suspect/motive IDs must remain unique.
- Witness IDs and composite witness-question keys must remain unique; every witness and question must retain non-empty player-facing names, roles, prompts and replies.

This guards against a content edit that leaves the correct deduction pointing at an option the player cannot select, or creates ambiguous/blank interview records. It does not prove narrative fairness by itself; the evidence-to-conclusion review and complete player walkthrough remain separate quality gates.

Source commit: [54849669 — Add Case 001 answer-key and witness-content integrity tests](https://github.com/appmaking30-cpu/CaseZero/commit/54849669a7166e01215ab57359bbc951dd143f6c). Two new tests were added; no runtime game behavior changed.

Rollback checkpoint before this pass: [casezero-safety-checkpoint-2026-11-27-case001-content-integrity](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-27-case001-content-integrity), created from development head `90f69a0362bc58d56216c93a709934ddf0b1c820`.

## Verified previous revision and current CI

The 26 November touch-target revision is now fully verified (the earlier progress note below was written while its jobs were still running):
- [Workspace checks — run 45826198759](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45826198759): completed successfully. TypeScript, all 321 unit tests, Expo web export, Chromium setup, the complete scripted browser walkthrough and screenshot upload passed.
- [Android standalone APK — run 45826198734](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45826198734): completed successfully. Android native generation, Gradle release assembly, manifest/embedded-bundle/ARM64 payload checks and artifact upload passed. Artifact [15122535417](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45826198734/artifacts/15122535417), 47,705,677 bytes, expires 26 December 2026.
- The APK package identity check requires `com.casezero.beyondevidence`. This is a build verification, not a physical-device installation or Play Store signing test.
- The successful APK contains the 48 dp Case 001 touch-target change. The only commits after its application-code revision were a progress-document update and the new test-only commit, so no runtime source change is missing from that APK.

The new test commit `54849669a7166e01215ab57359bbc951dd143f6c` triggered:
- [Workspace checks — run 46001342099](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46001342099).
- [Android standalone APK — run 46001342201](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46001342201).

Both workflows subsequently completed successfully:
- Workspace run [46001342099](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46001342099): the complete CaseZero workspace checks, including the full browser smoke and preview screenshot upload, passed.
- Android run [46001342201](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46001342201): Gradle release assembly, standalone APK payload checks and artifact upload passed. Artifact [15200615855](https://github.com/appmaking30-cpu/CaseZero/actions/runs/46001342201/artifacts/15200615855), 47,705,674 bytes, SHA-256 `18777160810abd719ea228f79bc88f6cc995927d39dab1823a1f530943bfc73f`, expires 27 December 2026.
- This verifies commit `54849669a7166e01215ab57359bbc951dd143f6c`; it remains a browser/CI and APK-build result, not physical Android or TalkBack verification.

## Preservation and device-test limits

- Original Replit workspace remains the reference copy: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). No Replit Agent usage or writes to the original workspace.
- Original source ZIP remains in the backup branch: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The active app remains the existing Expo Router / React Native / TypeScript project under `original-projects/BothHauntingProjects/artifacts/casezero`; no restart or template replacement.
- The branch comparison before this test-only commit was 828 commits ahead and zero behind `replit-original-backup-2026-10-31`.
- The browser test uses a 390×844 mobile viewport and a separate 1280×720 landscape layout check. These are browser checks, not physical Android touch testing.
- No physical Android installation, complete phone playthrough or TalkBack verification has been performed.

---

# Current development checkpoint — 26 November 2026 (Case 001 Android touch targets)

## Meet the Android touch-target minimum in compact tutorial controls

A focused review of the existing Case 001 screen found three small controls below the 48 dp Android touch-target guideline:
- Timeline event removal was 40 dp high.
- Optional timeline hint toggle was 44 dp high.
- Field notebook toggle was 44 dp high.

All three now use a 48 dp minimum height. Their labels, actions, and investigation rules are unchanged.

The browser smoke adds a reusable bounding-box assertion for these controls. Because the mobile browser context uses device scale factor 1, it checks a minimum 48×48 CSS-pixel target for the timeline removal control, hint toggle, and notebook toggle. This is a browser-layout regression check, not proof of physical Android hit-area behavior.

Source commits:
- [Raise the three Case 001 touch targets to 48 dp](https://github.com/appmaking30-cpu/CaseZero/commit/714714d5be81b53bc51e07a3513988a53b98531a)
- [Assert 48×48 mobile browser touch targets](https://github.com/appmaking30-cpu/CaseZero/commit/497f25f09a9afd7232960f8b533ab5d9d36ea818)

Rollback checkpoint before the change: [casezero-safety-checkpoint-2026-11-26-touch-targets](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-26-touch-targets), created from prior branch head `72b3f927b5d7af432937c2ab2a248661275dabe0`.

## Verification status at the latest inspection

- New workspace run [45826198759](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45826198759) was in progress. Dependency installation completed and the job had reached Expo web export; the final browser touch-target assertions had not yet been reported as passing.
- New Android build run [45826198734](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45826198734) was in progress at Gradle release APK assembly after TypeScript, the unit suite, and Android native generation had completed. No artifact for this revision was available at that inspection.
- The immediately preceding accessible-control test commit `4988a10302a090097e60a54487fe0a131cab647d` had a successful workspace run [45824667353](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45824667353) (the full browser campaign passed). Its Android run [45824667288](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45824667288) was cancelled by the newer push while Gradle was assembling; it produced no APK.
- The last fully verified APK remains artifact [15021749723](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45613855216/artifacts/15021749723), 47,705,635 bytes, SHA-256 `ad04a0d51063bdb435dfd7965644b22858288d34fc3081c6425f03b7e70c6956`. It contains the screen-reader live announcements but not the newer accessible-control test assertions or 48 dp touch-target change.
- No physical Android installation, complete phone playthrough, or TalkBack verification has been performed.

## Preservation and source of truth

- Original Replit workspace remains the reference copy: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). No Replit Agent use or Replit workspace write was made. GitHub changes do not automatically sync to Replit.
- The original ZIP was independently found in the backup branch tree: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The current development branch is 827 commits ahead and zero behind the original backup branch at this checkpoint.
- Canonical app remains the existing Expo Router / React Native / TypeScript project. No restart, template replacement, paid EAS build, paid API, paid hosting, or monetization was used.

---

# Current development checkpoint — 26 November 2026 (Case 001 accessibility regression coverage)

## Exercise the tutorial through its accessible control names

The existing Case 001 screen already exposes descriptive accessibility names for its evidence cards, witness questions, timeline choices, remove controls, suspect choices, motive choices and conclusion action. The browser smoke previously located several of these by visible text, which could let an accessibility-label regression go unnoticed.

The test now drives the tutorial using the accessible role/name for:
- All five evidence cards, including the restored Logged state on the first clue.
- The three required witness questions.
- All four timestamped timeline choices.
- Suspect and motive selections.
- The final conclusion action.

It also checks that:
- Each timeline choice becomes disabled after placement, preventing duplicate selection.
- The solved timeline disables its remove control.
- Deduction cannot be submitted before both suspect and motive are selected, and becomes available once both are chosen.

This is test coverage only; no game runtime code changed in this pass.

Source commit: [Strengthen Case 001 accessible-control browser checks](https://github.com/appmaking30-cpu/CaseZero/commit/4988a10302a090097e60a54487fe0a131cab647d).

Rollback checkpoint before the test change: [casezero-safety-checkpoint-2026-11-26-tutorial-accessibility-regression](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-26-tutorial-accessibility-regression).

## Verification status

- The latest application revision, `0c5263cb04c693e6c945bdd1b43bbfc1d9fba5ba`, passed workspace run [45613855157](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45613855157): TypeScript, 321/321 unit tests, Expo web export, Chromium setup, and the full browser smoke all passed.
- The same application revision passed standalone Android build run [45613855216](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45613855216). APK artifact [15021749723](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45613855216/artifacts/15021749723) is 47,705,635 bytes; digest `sha256:ad04a0d51063bdb435dfd7965644b22858288d34fc3081c6425f03b7e70c6956`. It includes the screen-reader live-announcement app changes.
- The newer test-only commit `4988a10302a090097e60a54487fe0a131cab647d` was committed after those runs. No workflow run for that commit has been observed yet, so the expanded accessible-control assertions remain pending CI. It does not change the APK application code.
- The app manifest specifies landscape orientation and Android package ID `com.casezero.beyondevidence`.
- No physical Android installation, full phone playthrough, or TalkBack verification has been performed.

## Preservation and current source inventory

- Original Replit workspace remains the reference copy: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). GitHub development does not automatically sync back to Replit; no Replit Agent usage or Replit workspace write was made.
- Original source ZIP remains preserved on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The development branch is 825 commits ahead and zero behind the original backup branch after this documentation update.
- Current tree inventory: 67 case-related game-data modules, 63 dedicated case screens, 64 case-specific test files, and 68 total unit-test files. These are source counts, not full-playthrough counts.
- Browser coverage remains: Cases 001–006 and 041–066 full walkthroughs; Cases 007–040 navigation/save smoke only.
- The existing Expo Router / React Native / TypeScript app remains canonical. No restart, template replacement, paid EAS build, paid API, paid hosting, or monetization was used.
- Cloud synchronization, automatic push notifications, production backend, production signing, Play Store release, and the 1,000+ finished-case target remain unfinished. Daily Bulletin rotation is in-app and date-based.
- Next release gate: run the new browser assertions, then install the latest standalone APK on a real Android phone and complete Case 001 from briefing through review, including save/resume and TalkBack checks.

---
# Current development checkpoint — 25 November 2026 (screen-reader progress announcements)

## Announce changing investigation state to assistive technology

The Case 001 tutorial changes its progress and feedback as players inspect clues, interview witnesses, arrange the timeline, and revise a deduction. Those updates were visible on screen but were not explicitly marked as polite live announcements.

The existing React Native screen now adds `accessibilityLiveRegion="polite"` to:
- The shared investigation-banner progress label, including the Case 001 timeline placement count.
- Case 001's required-witness / optional-follow-up progress.
- Case 001 timeline success or retry feedback.
- Case 001 deduction rejection feedback.

The browser smoke now checks that the corresponding React Native Web elements expose `aria-live="polite"`. The Android-specific behavior still requires a physical TalkBack check; a browser attribute assertion is not a TalkBack certification.

Source commits:
- [Add polite live announcements to investigation progress and feedback](https://github.com/appmaking30-cpu/CaseZero/commit/e7787cd3bd25a97a28ba6e4e4e948c4416df9377)
- [Test Case 001 screen-reader announcements](https://github.com/appmaking30-cpu/CaseZero/commit/0c5263cb04c693e6c945bdd1b43bbfc1d9fba5ba)

Rollback checkpoint before this work: [casezero-safety-checkpoint-2026-11-25-live-announcements](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-25-live-announcements).

## Verification status

- Source and browser assertions are committed.
- **Verified after this checkpoint was first written:** workspace run [45613855157](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45613855157) and Android run [45613855216](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45613855216) both completed successfully for commit `0c5263cb04c693e6c945bdd1b43bbfc1d9fba5ba`. The workspace log confirms 321 tests passed, zero failed, and the full browser smoke passed. The Android job completed Gradle assembly, embedded-bundle / manifest / arm64 checks, and uploaded APK artifact [15021749723](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45613855216/artifacts/15021749723), 47,705,635 bytes; ZIP digest `sha256:ad04a0d51063bdb435dfd7965644b22858288d34fc3081c6425f03b7e70c6956`. This supersedes the earlier pending status in this section.
- Previous revision `035d4656163cc6d81b4778e4ca951794ff7a91d4` passed the workspace workflow [45398160558](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45398160558): TypeScript, 321 unit tests, Expo web export, Chromium setup, and the complete browser smoke succeeded.
- The same previous revision passed the Android standalone APK workflow [45398160562](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45398160562). APK artifact [14922279557](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45398160562/artifacts/14922279557), 47,705,676 bytes, was uploaded after manifest, embedded JavaScript bundle, arm64 library, and package-ID checks.
- No physical Android installation, full phone playthrough, or TalkBack test has been performed.

## Preservation and workflow

- Original Replit workspace remains the reference copy: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). GitHub development does not automatically sync back to Replit; no Replit Agent usage or Replit workspace write was made.
- Original source ZIP remains preserved on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- Canonical app remains the existing Expo Router / React Native / TypeScript application, Expo SDK 58, Android package ID `com.casezero.beyondevidence`. No restart or template replacement.
- Active development remains on `casezero-development`; at the time of this 25 November checkpoint it was 823 commits ahead and zero behind the original backup branch.
- Standard GitHub Actions workflows run TypeScript, unit tests, Expo web export, Playwright browser checks, and a standalone Android APK build. No paid EAS build, paid API, paid hosting, or monetization was used.

---

# Current development checkpoint — 24 November 2026 (deduction retry clarity)

## Clear stale feedback when a player revises a Case 001 deduction

After an incorrect suspect/motive submission, the tutorial displayed a useful evidence reminder. However, that error remained visible even after the player changed a selection, making the feedback look as though the new theory had already been rejected.

The Case 001 suspect and motive choices now clear the previous deduction error as soon as either selection changes. The player can revise one part of the theory without carrying a stale rejection message.

The browser regression walkthrough now checks both paths:
- After an incorrect suspect submission, selecting a different suspect immediately hides the old error.
- Submitting a still-incorrect motive shows the error again; selecting the evidence-supported motive hides it before the successful submission.

Source commits:
- [Clear stale feedback on Case 001 suspect/motive changes](https://github.com/appmaking30-cpu/CaseZero/commit/e96d5b643d20ca60fa3a986ca0d27f8a33ef5372)
- [Browser regression for both correction paths](https://github.com/appmaking30-cpu/CaseZero/commit/035d4656163cc6d81b4778e4ca951794ff7a91d4)

Rollback checkpoint before this change: [casezero-safety-checkpoint-2026-11-24-deduction-feedback](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-24-deduction-feedback). It points to the branch head before the two code/test commits.

## Verification status for the new revision

- New application commit: `e96d5b643d20ca60fa3a986ca0d27f8a33ef5372`.
- Browser regression commit: `035d4656163cc6d81b4778e4ca951794ff7a91d4`.
- [Workspace checks — run 45398160558](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45398160558), on browser-test commit `035d4656163cc6d81b4778e4ca951794ff7a91d4`: **passed**. TypeScript, all 321 unit tests (321 passed, 0 failed), Expo web export, Chromium setup and the full browser smoke (Cases 001–006 and 041–066 full; Cases 007–040 navigation/save) succeeded. Preview artifact [14921842961](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45398160558/artifacts/14921842961), 3,199,525 bytes.
- [Android standalone APK — run 45398160562](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45398160562), same source/test revision: TypeScript, all unit tests and Android native generation passed; Gradle release APK assembly was still running at the latest inspection. No APK artifact for this revision is available yet.
- The workspace run verifies the new browser assertions for both stale-feedback clearing paths. It is not a physical Android installation or TalkBack test.
- The immediately preceding code revision `282639d1bcad9a74649b4a822b16b20373d502c5` has now completed both workflows successfully:
  - [Workspace checks — run 45172009088](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45172009088): TypeScript, all 321 unit tests, Expo web export, Chromium setup and full browser campaign passed. Preview artifact [14818211353](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45172009088/artifacts/14818211353), 3,199,525 bytes.
  - [Android standalone APK — run 45172009075](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45172009075): TypeScript, all 321 unit tests, Android native generation, Gradle release assembly, embedded-bundle verification and artifact upload passed. APK artifact [14819535067](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45172009075/artifacts/14819535067), 47,705,671 bytes, artifact digest `sha256:42f2998bc6b621524f980133c2a1344c44fa91fb6f9a372bebccce218103973a`. This APK predates the deduction-feedback change.
- No physical Android installation, full phone playthrough or TalkBack test has been performed.

## Preservation and workflow

- Original Replit workspace remains the reference copy: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). GitHub development does not automatically sync back to Replit; no Replit Agent usage or Replit workspace write was made in this pass.
- Original source ZIP remains on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- Canonical app remains the existing Expo Router / React Native / TypeScript application, Expo SDK 58, Android package ID `com.casezero.beyondevidence`. No restart or template replacement.
- Workflow remains small changes on `casezero-development`, GitHub Actions typecheck/unit/browser checks, and a standalone Android APK build on standard GitHub-hosted runners. No paid EAS build, API, hosting or monetization was used.

---

# Current development checkpoint — 23 November 2026 (tutorial interview clarity)

## Case 001: distinguish required witness responses from optional follow-ups

The interview screen previously described every unanswered question as optional. That was inaccurate: the tutorial requires at least one response from each of the three witnesses, while the second question for each witness is optional.

The existing Case 001 flow now uses the pure helper `getCase001InterviewProgress` to report the two counts separately:
- At the start: 0/3 witnesses heard, 3 required witness responses remaining, and 3 optional follow-ups left.
- After one response from each witness: 3/3 witnesses heard and 3 optional follow-ups left.
- Asking optional follow-ups never changes the required witness gate.

Added unit coverage for initial, partially completed, minimum-complete, fully asked, and unknown-question-key states. The browser smoke now checks both the initial and minimum-complete progress labels.

Source commits:
- [Interview progress helper, screen integration and browser assertions](https://github.com/appmaking30-cpu/CaseZero/commit/24f0e4f1306e8f7175a8385ca63f57de18f276e2)
- [Correct optional follow-up regression expectation](https://github.com/appmaking30-cpu/CaseZero/commit/282639d1bcad9a74649b4a822b16b20373d502c5)

Rollback checkpoint before this work: [casezero-safety-checkpoint-2026-11-23-interview-requirements](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-23-interview-requirements).

## Verification status at the latest inspection

- [Workspace checks — run 45172009088](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45172009088), code commit `282639d1bcad9a74649b4a822b16b20373d502c5`: TypeScript passed, all 321 unit tests passed, and Expo web export passed. Chromium installation completed; the full browser smoke was still running.
- [Android standalone APK — run 45172009075](https://github.com/appmaking30-cpu/CaseZero/actions/runs/45172009075), same code commit: TypeScript and all 321 unit tests passed; Android native project generation passed; Gradle APK assembly was still running. No APK artifact for this revision was confirmed at that inspection.
- The first CI attempt on commit `24f0e4f` exposed an incorrect expected value in the new partial-interview test. The implementation correctly counted three optional follow-ups; the test had expected four. The expectation was corrected in `282639d`, and the replacement run passed the complete unit suite. The failed first attempt is not counted as passing.
- No physical Android installation, complete phone playthrough or TalkBack test has been performed.

## Preservation and workflow

- Original Replit workspace remains the reference copy: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). GitHub development does not automatically sync back to Replit.
- Original source ZIP remains on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The development branch includes the full original backup history and is 814 commits ahead, zero behind at code commit `282639d`.
- Canonical app remains the existing Expo Router / React Native / TypeScript application, Expo SDK 58, Android package ID `com.casezero.beyondevidence`. No restart or template replacement.
- Workflows use the standard `ubuntu-24.04` GitHub-hosted runner in the public repository. No Replit Agent allowance, paid EAS build, paid API, paid hosting or monetization was used.

---

# Current development checkpoint — 22 November 2026 (title-screen accuracy)

## Remove an unfinished case-count claim from the live title screen

The title screen previously said “ONE THOUSAND CASES” even though the current campaign source contains 66 cases and the long-term 1,000+ target is not complete. Replaced that claim with “ONE CASE AT A TIME” while retaining the “ONE HIDDEN TRUTH” line.

The browser smoke now asserts that the new title copy is visible and that the unfinished “ONE THOUSAND CASES.” claim is absent. This is a small player-facing honesty fix; it does not alter campaign data or save formats.

Source commits:
- [Title-screen copy correction](https://github.com/appmaking30-cpu/CaseZero/commit/f942ee493feab140ea8749284d4cc45babbea167)
- [Browser regression assertion](https://github.com/appmaking30-cpu/CaseZero/commit/ce1d751ba83afb30ff25ac78f6190206d67b5408)

Rollback checkpoint before this change: [casezero-safety-checkpoint-2026-11-22-honest-title-copy](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-22-honest-title-copy).

## Verification status

- New source revision: `ce1d751ba83afb30ff25ac78f6190206d67b5408`; GitHub Actions runs triggered by the source and browser-test commits. Do not treat this change as verified until the latest workspace run is green.
- The immediately preceding malformed-record protection revision was committed through [record validation helper](https://github.com/appmaking30-cpu/CaseZero/commit/959c6e3c265a2ce7b8f9a0fb12493cb181158f24), [unit tests](https://github.com/appmaking30-cpu/CaseZero/commit/daa0980c19bec499a5d984e274cbac9d85bd9348), [app integration](https://github.com/appmaking30-cpu/CaseZero/commit/1ff38fa2cf78e0c3c5f955d49399769c78554f9f), [Case 001 browser scenario](https://github.com/appmaking30-cpu/CaseZero/commit/4eede071433041a76c72c9010343674988277027) and [archive/Bureau protection scenario](https://github.com/appmaking30-cpu/CaseZero/commit/bb3579e4525078da62f0bad3da4132cb0917902a). Its verification was still pending in the prior checkpoint.
- The previous manual-save-retry revision `c34de92ff425d051a0c7850b2b8186d722e52596` passed workspace checks and produced Android APK artifact [14708079760](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44906479874/artifacts/14708079760), 47,705,353 bytes. That APK predates malformed-record protection and the title-copy correction.
- No physical Android installation, full phone playthrough or TalkBack test has been performed.

## Preservation and workflow

- Original Replit workspace remains the reference copy: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). No Replit write or Replit Agent usage.
- Original ZIP remains recorded on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The live GitHub branch comparison at the start of this pass showed `casezero-development` 809 commits ahead and zero behind the original backup branch.
- Canonical app remains the existing Expo Router / React Native / TypeScript application, Expo SDK 58, package ID `com.casezero.beyondevidence`. No restart or template replacement.
- Workflow remains small commits on `casezero-development`, unit tests, Expo web export, Playwright browser checks and standard GitHub-hosted Android APK builds. No paid Replit Agent, EAS build, API, hosting or monetization was used.

---

# Current development checkpoint — 22 November 2026

## Protect malformed and incompatible local-save records

The previous recovery work protected records when AsyncStorage reads threw and when writes were rejected. This pass closes a separate data-loss path: a read can succeed while the stored string is malformed JSON, a non-object value, or an incompatible record envelope. Previously, restoration fell back to empty defaults and the normal persistence effect could then overwrite the original bytes.

The existing app now validates each present record before allowing its normal write effect:
- Case 001, Case 002 and Case 003 require their evidence, interview and timeline arrays.
- The investigation archive requires version 1 and a `completedCases` array.
- The Bureau board requires version 1 and an `assignments` array.
- Missing keys remain valid on a fresh install.
- A malformed or incompatible key is added to the existing protected-save warning and is not written over.
- If the archive is protected, the Bureau board is protected too, because its restore logic filters assignments using archive completion/unlock state.

The warning now says records may be unreadable or invalid and tells the player to keep app data intact. This is local corruption protection, not a backup/repair system; a malformed record remains preserved but is not automatically reconstructed.

Regression coverage adds four unit tests for missing keys, valid object envelopes, malformed/non-object JSON, missing required arrays and unsupported versions. Browser scenarios seed a malformed Case 001 record and a malformed investigation archive paired with a populated Bureau board. They advance into evidence inspection or allow archive-dependent restoration to settle, then confirm the original stored bytes remain unchanged for both the affected save and its dependent team record.

Source commits:
- [Record validation helper](https://github.com/appmaking30-cpu/CaseZero/commit/959c6e3c265a2ce7b8f9a0fb12493cb181158f24)
- [Unit regression tests](https://github.com/appmaking30-cpu/CaseZero/commit/daa0980c19bec499a5d984e274cbac9d85bd9348)
- [App startup validation and write protection](https://github.com/appmaking30-cpu/CaseZero/commit/1ff38fa2cf78e0c3c5f955d49399769c78554f9f)
- [Malformed Case 001 browser test](https://github.com/appmaking30-cpu/CaseZero/commit/4eede071433041a76c72c9010343674988277027)
- [Archive/Bureau dependency browser test](https://github.com/appmaking30-cpu/CaseZero/commit/bb3579e4525078da62f0bad3da4132cb0917902a)

Rollback checkpoint before this change: [casezero-safety-checkpoint-2026-11-22-malformed-save-protection](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-22-malformed-save-protection).

## Verification for this revision

- New source revision: pending GitHub Actions verification.
- Previous manual-retry revision `c34de92ff425d051a0c7850b2b8186d722e52596` now has completed successful workflows:
  - [Workspace checks — run 44906479870](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44906479870): TypeScript, unit tests, Expo web export, Chromium setup and full browser campaign passed. Preview artifact [14708350595](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44906479870/artifacts/14708350595), 3,200,358 bytes.
  - [Android standalone APK — run 44906479874](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44906479874): TypeScript, unit tests, native generation, Gradle release assembly, APK payload verification and upload passed. APK artifact [14708079760](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44906479874/artifacts/14708079760), 47,705,353 bytes, SHA-256 `57885d38696a256baa15544cca55803f809d93c371ba3ad66300c458af38930a`. It contains the manual retry control but not this malformed-record guard.
- No physical Android installation, complete phone playthrough or TalkBack test has been performed.

## Preservation and workflow

- Original Replit workspace: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). No live Replit edit or Replit Agent usage.
- Original source archive remains on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, previously recorded blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- Before this change, the live branch comparison showed `casezero-development` 801 commits ahead and zero behind the original backup branch.
- The canonical app remains the imported Expo Router / React Native / TypeScript application, Expo SDK 58, package ID `com.casezero.beyondevidence`; no restart or template replacement.
- Workflow remains small GitHub commits, unit tests, Expo web export, Playwright browser checks and standard GitHub-hosted Android APK builds. No paid Replit Agent, EAS build, API, hosting or monetization was used.

---

# Current development checkpoint — 21 November 2026

## Manual recovery after a failed local save

The local-save warning previously told players that CaseZero would retry only when investigation progress changed again. That was awkward if the underlying storage problem (for example, a temporary quota issue) had already been resolved but the player did not want to alter the investigation.

The existing app now exposes **Retry saving now** whenever one or more writes have failed. Pressing it increments a retry revision consumed by each of the five existing persistence effects. Those effects re-attempt the current in-memory snapshots for all readable records; records whose initial read failed remain protected and are not overwritten. The warning clears only when the affected writes succeed.

The browser regression scenario now:
1. Opens Case 001 and inspects one evidence record.
2. Replaces the browser storage writer with a simulated quota failure.
3. Confirms the accessible **LOCAL SAVE STATUS** alert appears.
4. Restores the real storage writer.
5. Presses **Retry saving now**.
6. Confirms the warning disappears and the inspected clue is present in the persisted Case 001 record.

Source commits:
- [Add the in-app retry control and retry trigger](https://github.com/appmaking30-cpu/CaseZero/commit/536552678f21b56241eaffe5e1de429982468299)
- [Verify retry recovery and persisted progress in browser smoke](https://github.com/appmaking30-cpu/CaseZero/commit/c34de92ff425d051a0c7850b2b8186d722e52596)

Rollback checkpoint before the change: [casezero-safety-checkpoint-2026-11-21-manual-save-retry](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-21-manual-save-retry), at the previous branch head.

## Verification status for this revision

- Latest source head: `c34de92ff425d051a0c7850b2b8186d722e52596`.
- [Workspace checks — run 44906479870](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44906479870): TypeScript and unit tests were progressing; Expo web export and browser smoke had not completed at the latest inspection. No new preview artifact yet.
- [Android standalone APK — run 44906479874](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44906479874): TypeScript was running; unit tests, Android prebuild and Gradle assembly had not completed at the latest inspection. No artifact for this revision yet.
- The preceding app revision [0efad2aa16f02c260c61b10cbf0457e08ebc85e6](https://github.com/appmaking30-cpu/CaseZero/commit/0efad2aa16f02c260c61b10cbf0457e08ebc85e6) passed [workspace checks 44737365638](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44737365638) and produced a standalone APK in [Android run 44737365704](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44737365704), artifact [14631091130](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44737365704/artifacts/14631091130), 47,704,994 bytes, SHA-256 `30a15d672eaf356bf5bf475ef330f288469685a95169e8972ed5109fc71f2849`. This APK predates the manual retry control and is not the latest revision.
- No physical Android installation, complete phone playthrough or TalkBack test has been performed.

## Preservation and workflow

- Original Replit workspace: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). The GitHub workflow has not written to that workspace; no live Replit edit was attempted.
- Original source archive remains on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, previously recorded blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The development branch remains based on the imported project and is zero commits behind the original backup branch; the current GitHub compare shows 800 commits ahead.
- Canonical app remains the existing Expo Router / React Native / TypeScript application, Expo SDK 58, package ID `com.casezero.beyondevidence`; no restart or template replacement.
- The existing low-cost workflow remains small commits on `casezero-development`, unit tests, Expo web export, Playwright browser checks and standard GitHub-hosted Android APK builds. No paid Replit Agent, EAS, API, hosting or monetization was used.

---

# Current development checkpoint — 20 November 2026

## Local-save write-failure visibility

The app previously swallowed every AsyncStorage write rejection with `.catch(() => undefined)`. A player could continue an investigation while believing it was saved even when the storage layer had rejected the write.

The existing `game/storageRecovery.ts` helper now also exports `writeStorageItemSafely`. All five persisted records use it:

- Case 001 investigation progress
- Investigation archive
- Bureau team board
- Case 002 progress
- Case 003 progress

Failed writes are tracked by key and surfaced in an accessible **LOCAL SAVE STATUS** alert. The message distinguishes unreadable records (where writes remain paused to protect the prior save) from rejected writes (where the latest progress may exist only in memory and could be lost if the app closes). A later successful write for that key clears its warning. The app retries on the next state change for that record.

Regression coverage adds two unit tests (rejected write and successful exact key/value write) and a browser smoke scenario that simulates a localStorage quota failure while Case 001 is active.

Source commit: [0efad2aa16f02c260c61b10cbf0457e08ebc85e6](https://github.com/appmaking30-cpu/CaseZero/commit/0efad2aa16f02c260c61b10cbf0457e08ebc85e6)

Rollback checkpoint before this change: [casezero-safety-checkpoint-2026-11-20-write-feedback](https://github.com/appmaking30-cpu/CaseZero/tree/casezero-safety-checkpoint-2026-11-20-write-feedback), based on `757375d6bfe76097dae1b04eb27ebe0fd2718b88`.

## Verification status at the latest inspection

- [Workspace checks — run 44737365638](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44737365638): **passed** on commit `0efad2aa16f02c260c61b10cbf0457e08ebc85e6`. TypeScript, the full unit-test suite, Expo web export and the complete dark mobile browser smoke passed. The browser smoke includes the simulated localStorage quota failure and confirms that the accessible save warning appears without a runtime error. Preview artifact: [14628638420](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44737365638/artifacts/14628638420), 3,200,371 bytes.
- [Android standalone APK — run 44737365704](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44737365704): TypeScript, unit tests and Android native generation passed; Gradle release APK assembly was still running at the latest inspection. No artifact for this revision was available yet.
- The latest previously successful APK is [artifact 14533613987](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44530168428), 47,703,134 bytes, built from app revision `63a9688604bec264f1ca1a066911e28cfbdfa2e1`. It predates the write-failure warning and is not the latest app build.
- No physical Android installation, full phone playthrough or TalkBack test has been performed.

## Preservation and current scope

- The original source ZIP remains present on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The development branch retains the original backup history and is zero commits behind the original backup branch; see the live comparison for the current ahead count.
- The canonical app remains the imported Expo Router / React Native / TypeScript project. No restart or template replacement.
- Current tree inventory: 67 case-related game-data modules, 63 dedicated case screen components (Cases 004–066), 63 case-specific test files, plus five system/regression test files. These are source-file counts, not completed individual playthroughs.
- Browser walkthrough coverage remains full for Cases 001–006 and 041–066; Cases 007–040 receive navigation/save-restore smoke checks rather than complete individual playthroughs.
- Local evidence archive/carryover, three Bureau specialists with assignments/progression, and seven date-rotating in-app bulletin cases are present in source. Automatic push notifications, cloud sync, production backend, physical-device verification, production signing, Play Store release and monetization remain incomplete.
- No Replit Agent allowance, paid EAS build, paid API or paid hosting was used.

---

# Current development checkpoint — 17 November 2026

## Case 001 visible-timestamp chronology guard

Added a regression test that ties the canonical answer to the timestamps actually displayed in the tutorial:

- Every timeline event ID must be unique.
- The canonical answer must contain every event exactly once.
- Every displayed event time must be a valid 24-hour HH:MM value.
- The canonical answer must sort in ascending timestamp order.

This catches future content edits that could make the accepted solution contradict the times shown to the player. The test-only change does not alter gameplay or existing saves.

Source commits:
- [Add the visible-timestamp chronology regression test](https://github.com/appmaking30-cpu/CaseZero/commit/8af5e3d6284f13dfb2f2fb67bfe989e1771d4ffb)
- [Correct the test's digit matcher](https://github.com/appmaking30-cpu/CaseZero/commit/c43ec686acacb0c8a59dae0d91c612ebe4dce35c)

Rollback checkpoint before the test change: casezero-safety-checkpoint-2026-11-17, at 02b060bd9fca3a0e1eaf1cf5a3a1cec627509701.

## Verification status for the new test revision

- [Workspace checks — run 44081923073](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44081923073): TypeScript and the full CaseZero unit-test suite passed; Expo web export and the browser walkthrough were still running at the latest inspection.
- [Android standalone APK — run 44081923127](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44081923127): TypeScript, full unit tests and Android native project generation passed; Gradle APK assembly was still running at the latest inspection.
- The immediately preceding application revision 24730e0c1d9a5b1dd4e0f7a1bb8113319d0e9dd9 passed the full browser workflow [43872861630](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43872861630) and produced a standalone APK in [43872861562](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43872861562), artifact ID 14230700502 (47,701,333 bytes; expires 16 December 2026). That APK includes the current game code; the new revision only changes the test file.
- No physical Android installation, full phone playthrough or TalkBack test has been performed.

## Preservation and cost check

- Original Replit workspace: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). No Replit write was made during this run.
- Original source ZIP is present on replit-original-backup-2026-10-31: BothHauntingProjects.zip, 7,167,701 bytes, blob SHA 9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7.
- The development branch contains the original backup history and is zero commits behind the backup branch; [the live GitHub comparison](https://github.com/appmaking30-cpu/CaseZero/compare/replit-original-backup-2026-10-31...casezero-development) shows the current ahead count.
- The existing Expo Router / React Native / TypeScript project remains the canonical app; no restart or template replacement.
- No Replit Agent allowance, paid EAS build, paid API, paid hosting or monetization was used.

---

# Current development checkpoint — 16 November 2026

## Case 001 disclosure-control accessibility

The optional tutorial hint and field notebook now have explicit, descriptive screen-reader names and explanations:

- The hint control announces **Show optional timeline hint** / **Hide optional timeline hint**. Its accessibility hint explains that the free guidance does not change score or investigation progress.
- The notebook control announces **Review field notebook** / **Hide field notebook**. Its accessibility hint explains that it contains only records inspected and witness replies actually heard.
- The browser walkthrough now locates both controls by their accessible names and verifies that their names change when opened/closed.

The first browser attempt on this change failed because Playwright's `expanded: false` role filter did not match the React Native Web disclosure control. The app's TypeScript and unit tests passed. I removed that unsupported filter while keeping the accessible-name assertions; the subsequent full browser workflow passed. This was a test-selector correction, not a game-logic change.

Source commits:
- [Accessible hint and notebook labels](https://github.com/appmaking30-cpu/CaseZero/commit/21592ab744a42bf7dd5bb5796fb2b15e8b039a1b)
- [Browser assertions using the accessible names](https://github.com/appmaking30-cpu/CaseZero/commit/24730e0c1d9a5b1dd4e0f7a1bb8113319d0e9dd9)

Rollback checkpoint before the code change: `casezero-safety-checkpoint-2026-11-16`.

## Verification for this revision

- [Workspace checks — run 43872861630](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43872861630) **passed** on commit `24730e0c1d9a5b1dd4e0f7a1bb8113319d0e9dd9`: TypeScript, the full Cases 001–066/system unit-test suite, Expo web export, and the dark mobile browser walkthrough all passed.
- Browser preview artifact `casezero-mobile-preview`, ID `14227244418`, 3,177,451 bytes. It expires 14 February 2027.
- [Android standalone APK — run 43872861562](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43872861562): TypeScript, unit tests and Android native prebuild passed; Gradle release APK assembly was still in progress at this checkpoint. No APK artifact for the new accessibility revision was yet available.
- The previous successful APK is [run 43713987746](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43713987746), artifact ID `14161928472`, 47,701,174 bytes, expires 15 December 2026. It predates the new disclosure labels and is not the latest source build.
- No physical Android installation, complete phone playthrough or TalkBack test has been performed.

## Preservation and exact implementation boundary

- Original Replit workspace: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). The GitHub workflow has not written to that workspace.
- Original source archive `BothHauntingProjects.zip` remains on `replit-original-backup-2026-10-31`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- `casezero-development` is 783 commits ahead of the original backup branch and zero behind. Safety checkpoint: `casezero-safety-checkpoint-2026-11-16`.
- The canonical app remains the imported Expo Router / React Native / TypeScript project; no restart or template replacement.
- Source inventory: 66 campaign case-data modules; 63 dedicated case screens for Cases 004–066; 63 dedicated case test files (Case 001 and Cases 005–066). Cases 002–004 also have opening-campaign integration coverage.
- Full browser campaign walkthrough coverage: Cases 001–006 and 041–066. Cases 007–040 have data/rules/screens/tests and shallow navigation/save-restore checks, not full individual mystery playthroughs.
- Shared source systems include local investigation archive/carryover, three Bureau specialists with assignments and progression, and seven date-rotating in-app bulletin cases.
- The 1,000+ case target is not finished content. Automatic push notifications, cloud sync, production backend, physical-device verification, production signing, Play Store release and monetization remain incomplete.
- No Replit Agent allowance, paid EAS build, paid API, paid hosting or monetization was used.

---

# Current development checkpoint — 15 November 2026

## Case 001 verified resume-stage correction

A new browser reload test exposed a real resume-routing bug: after the player solved the four-event timeline but before choosing a suspect or motive, a reload sent them back to the timeline instead of the deduction stage. The saved progress was valid; the resume helper had incorrectly required a suspect or motive selection before opening deduction.

- `getCase001ResumePhase` now returns **deduction** whenever all evidence, witness and exact timeline gates are satisfied, even if neither deduction choice has been made yet.
- The unit test now covers the solved-timeline / no-selection state separately from a selected suspect-and-motive state.
- Browser smoke now checks that one inspected evidence record survives a full reload, then checks that a solved timeline and deduction stage survive a second full reload.
- The review assertion now correctly expects two timeline attempts: one failed submission plus the successful repaired submission.

Source commits:
- [Tutorial resume correction and regression test](https://github.com/appmaking30-cpu/CaseZero/commit/8fa3329fbc3c0b86bfe06d672ed7eda5eef7d785)
- [Mid-investigation browser save checks and attempt-count correction](https://github.com/appmaking30-cpu/CaseZero/commit/334d97326fb03ba94d043c2ebcfa4cb9a5aa7046)

## Android test identity

- Expo Android config now sets application ID `com.casezero.beyondevidence` and `versionCode: 1`.
- The APK workflow reads the package ID from `app.json`, asserts the expected value and writes it into the build summary.
- This establishes a consistent package identity for test builds. Replacing an installed APK still requires a compatible signing key and a non-decreasing version code; persistent signing is not configured yet.
- [Android workflow guide](https://github.com/appmaking30-cpu/CaseZero/blob/casezero-development/CASEZERO_ANDROID_WORKFLOW.md)

## Verification status at this checkpoint

- The latest source revision is `8fa3329fbc3c0b86bfe06d672ed7eda5eef7d785`.
- TypeScript and the full unit-test suite passed in both current workflows.
- [Workspace/browser checks — run 43713987743](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43713987743): Expo web export was still running; browser reload walkthrough and screenshot upload had not started.
- [Android standalone APK — run 43713987746](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43713987746): Android prebuild passed; Gradle APK assembly was still running. No artifact for this revision was available yet.
- The previous browser run [43713732359](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43713732359) failed at the new reload assertion, which revealed the resume bug described above. It is not counted as a passing run.
- No physical Android installation or TalkBack test has been performed.

## Preservation and cost check

- Original Replit workspace: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects), left untouched.
- Original source ZIP remains on `replit-original-backup-2026-10-31`: 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- `casezero-development` contains all original backup history: 779 commits ahead, zero behind at this checkpoint.
- The canonical app remains the existing Expo Router / React Native / TypeScript project. No restart or template replacement.
- No Replit Agent allowance, paid EAS build, paid API, paid hosting or monetization was used.

---

# Current development checkpoint — 14 November 2026

## Case 001 correction test and screen-reader accessibility

The individual timeline correction is now tested as a real repair, not merely as a remove-and-reselect of the same wrong event:

- The browser walkthrough deliberately places the first two events correctly and the final two in the wrong order.
- It removes the misplaced third event, verifies that the other three selections remain, then adds the correct final event.
- The timeline must solve without a full reset. The failed-attempt count remains one.
- The previous browser run failed only at the new Playwright assertion: the regex was over-escaped and the test tried to assert the same wrong order again. The app's TypeScript and unit suite had passed. The browser test has now been corrected; a fresh green run has not yet been confirmed.

Case 001 now has explicit accessibility labels, hints and state on:
- Evidence-record controls (record title, evidence type and logged/inspect state).
- Witness-question controls (witness name and exact question).
- Timeline event choices (timestamp and event title).
- Individual event-removal controls (what will be removed and that the other choices remain).
- Suspect and motive choices (who or what explanation is selected).

The browser walkthrough now checks the accessible names for evidence, witness, timeline and deduction controls. This is a browser accessibility-name assertion, not a physical TalkBack certification.

Source commits:
- [Correct the timeline repair walkthrough](https://github.com/appmaking30-cpu/CaseZero/commit/10d660cab261c184f7b480422669bf600df69c78)
- [Add accessible Case 001 controls](https://github.com/appmaking30-cpu/CaseZero/commit/dd3773282ea6b2c75677d9c67d42a131167938c2)
- [Verify accessible names in browser smoke](https://github.com/appmaking30-cpu/CaseZero/commit/45c4f54cee7f20143b257ec489cfcc89598b6f75)
- [Label suspect and motive choices](https://github.com/appmaking30-cpu/CaseZero/commit/ae935fe5f19de790334aae94616ab9885e229fe2)
- [Verify deduction choice names](https://github.com/appmaking30-cpu/CaseZero/commit/707ca681dccf4c26ab1751379aa7b664726d83c6)

Rollback checkpoint: `casezero-safety-checkpoint-2026-11-14`, created from the corrected timeline-test source before the accessibility changes.

## Latest verification boundary

- The prior [workspace check run 43422450831](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43422450831) passed TypeScript, all unit tests and Expo web export, but its browser smoke failed at the faulty assertion described above. Its screenshots are still available as artifact `casezero-mobile-preview`, ID `14033728755`.
- The prior [Android build run 43422450809](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43422450809) completed successfully and uploaded standalone APK artifact ID `14036082241` (47,700,828 bytes; SHA-256 `3b18a36d5166fba873378a647315268e8a5475ccbf61d0866a46cc1c0cfcfa14`). It was built from source commit `271a385929303763518346936ef234bcb22d4cba`: it includes the individual timeline-removal feature, but predates the latest accessibility labels and corrected browser test. It expires 13 December 2026.
- The new source changes are committed on `casezero-development`; a fresh green browser run and a fresh APK for the accessibility revision have not yet been verified.
- Physical Android installation and a full Case 001 phone playthrough remain outstanding.

## Preservation and cost check

- Original Replit workspace: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects), left untouched.
- Original source ZIP: [BothHauntingProjects.zip](https://github.com/appmaking30-cpu/CaseZero/blob/replit-original-backup-2026-10-31/BothHauntingProjects.zip), preserved on the backup branch (7,167,701 bytes).
- `casezero-development` contains all original backup history: 768 commits ahead, zero behind at this checkpoint.
- The existing Expo Router / React Native / TypeScript project is still the app being developed. No restart or template replacement.
- No Replit Agent allowance, paid EAS build, paid API, paid hosting or monetization was used.

---

# Current development checkpoint — 13 November 2026

## Case 001 timeline correction

The tutorial timeline now allows the player to remove an individual selected event instead of forcing a complete reset after a mistaken choice.

- Each event already placed in the sequence has its own accessible **REMOVE** control.
- Removing one event preserves the other selected events and makes that event selectable again.
- The correction clears the stale error message but does not erase failed-attempt history or earned hint progression.
- A solved timeline cannot be altered.
- A pure helper validates the event ID and returns a new sequence without mutating the original.
- Unit tests cover single-event removal, unknown event IDs, and immutability.
- The browser walkthrough deliberately enters a wrong sequence, removes one event, reselects it, and then completes the retry path.

Source commits:
- [Timeline removal helper](https://github.com/appmaking30-cpu/CaseZero/commit/0b0cc40b1096d041dca2b8fb1de5ec47cd31ff4d)
- [Regression tests](https://github.com/appmaking30-cpu/CaseZero/commit/3319ec6d30eae1d03fef604f93b0fe1881f79d6c)
- [Timeline screen integration](https://github.com/appmaking30-cpu/CaseZero/commit/cab641a525270884766a2ffac72d22b94af1c481)
- [Browser correction walkthrough](https://github.com/appmaking30-cpu/CaseZero/commit/271a385929303763518346936ef234bcb22d4cba)

Rollback checkpoint: `casezero-safety-checkpoint-2026-11-13`, created before the feature at source head `c147a642dec9872d65f42c96b1f9d75ea20ad5c1`.

## Verification at the latest inspection

- [Workspace checks — run 43422450831](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43422450831): TypeScript and the full unit-test suite (including the new removal test) passed. Expo web export and the Playwright browser walkthrough were still running; the run is not yet green.
- [Android standalone APK — run 43422450809](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43422450809): TypeScript, unit tests, and Android native project generation passed. Gradle APK assembly was still running; no artifact for this revision had yet been uploaded.
- The last verified APK is [run 43217980344](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43217980344), built before individual timeline removal. It is not the current revision's APK.
- Physical Android installation and a complete Case 001 phone playthrough remain outstanding.

## Preservation check

- Original Replit workspace: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects), left untouched.
- Original ZIP: [BothHauntingProjects.zip](https://github.com/appmaking30-cpu/CaseZero/blob/replit-original-backup-2026-10-31/BothHauntingProjects.zip), 7,167,701 bytes, Git blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The development branch contains all backup-branch commits: 763 ahead, zero behind.
- Current recursive tree: 462 entries, 67 case/game data modules, 63 case-specific screen components, and 63 dedicated case test files. This is a source inventory, not proof of 67 fully playable cases.

No Replit Agent, paid EAS build, paid API, paid hosting, or monetization was used.

---

# Current development checkpoint — 12 November 2026

## Case 001 progressive timeline guidance

The tutorial now offers optional, free, progressively clearer hints after a failed timeline attempt. The player can reveal or hide guidance without losing progress or receiving a penalty.

- First failed attempt: directs attention to the earliest 21:09 timestamp.
- Second: relates the 21:12 cart report to the key sign-out.
- Third: points out Ada's 21:16 receipt and the 21:18 inventory record.
- Fourth and later: reveals the complete chronological sequence.
- The hint level is derived from the already-saved timeline-attempt count. The hint text itself does not need a separate save.
- A correct timeline closes the hint panel. Starting a new tutorial clears the hint visibility.
- Unit tests cover the progressive levels, no hint before a failed attempt, invalid attempt values and the capped final hint.
- Browser smoke verifies that the first hint can be shown and hidden.

Source commits:
- [Progressive hint rules](https://github.com/appmaking30-cpu/CaseZero/commit/7111e88b0953837a271dbb4acac54fc529969ce2)
- [Timeline hint panel](https://github.com/appmaking30-cpu/CaseZero/commit/a293a2d690d8ecdfcafbc5c14590f66b57dce609)
- [Hint-level unit tests](https://github.com/appmaking30-cpu/CaseZero/commit/f978eb99e691d9e49ed68fd09775a0fffb62e891)
- [Browser show/hide test](https://github.com/appmaking30-cpu/CaseZero/commit/095a6c35aa0396f44ae87c2756571b0d66a1d1d3)

A rollback checkpoint, `casezero-safety-checkpoint-2026-11-12`, was created at the source head before these changes: `03ad0a73164168463ef7d860236c68404d5e56e5`.

## Verification for this change

- [Workspace checks — run 43217980367](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43217980367): completed successfully. TypeScript, the full unit-test suite, Expo web export, dark mobile campaign browser smoke (including the new hint show/hide assertion), and screenshot upload all passed. Preview artifact ID `13945460329` (3,200,288 bytes) is available from the run.
- [Android APK — run 43217980344](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43217980344): TypeScript, unit tests and Android native project generation passed; Gradle APK assembly was still running at the latest check. No artifact from this hint-enabled revision had yet been verified.
- The last fully successful Android artifact is from [run 43025576454](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43025576454), artifact ID `13858843692`, 47,699,921 bytes, created 11 November 2026 and expiring 11 December 2026. It contains the field notebook but predates the progressive timeline hints.
- Physical Android installation and a complete Case 001 phone playthrough remain outstanding. Browser smoke and APK payload verification are not device verification.

No Replit Agent, paid EAS build, paid API, paid hosting or monetization was used.

---

# Current development checkpoint — 11 November 2026

## Case 001 field notebook

The tutorial's deduction stage now includes a collapsible field notebook so the player can review the evidence and testimony they actually inspected before choosing a conclusion.

- The notebook lists only evidence records whose IDs are in the player's inspected-clue save.
- It reproduces each inspected record's full label and detail, not just its title.
- It records the exact witness replies for questions the player actually asked; unasked replies are not revealed.
- It lists remaining optional questions and can be hidden/reopened without changing investigation progress.
- The notebook is derived from the existing clue/question save state; it does not create a second, divergent copy of investigation progress.
- Unit tests verify that only inspected evidence and asked replies are returned. Browser smoke verifies the notebook content and hide/reopen behavior.

Source commits:
- [Full evidence and witness memory](https://github.com/appmaking30-cpu/CaseZero/commit/b73a19eab20448e9cd3b3c472f387ef6e0876e8a)
- [Notebook memory regression tests](https://github.com/appmaking30-cpu/CaseZero/commit/19f28b223140d54adc1c6eb24272d707a6116eed)
- [Deduction-screen notebook](https://github.com/appmaking30-cpu/CaseZero/commit/07a4a137b35d8a6397ba650dd7889265cda600bb)
- [Browser notebook walkthrough](https://github.com/appmaking30-cpu/CaseZero/commit/6a717698f7d50528ceec3387efeff0702e5d176e)
- [Final hide/reopen assertion](https://github.com/appmaking30-cpu/CaseZero/commit/d15a2385619a858b5ff2d515da71a05fdc32458e)

A rollback checkpoint, `casezero-safety-checkpoint-2026-11-11`, was created from the pre-notebook source head `eca33208744ab58f6b6bd3e96bddc32564859f3b`.

## Preservation and exact source inventory

- The original Replit entry still resolves as `BothHauntingProjects` and reports last updated `2026-10-30T08:28:03.800Z`. No Replit write/update was made.
- The original ZIP is still present on `replit-original-backup-2026-10-31`: 7,167,701 bytes, file SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- Active branch: `casezero-development`; the current code/test revision is `d15a2385619a858b5ff2d515da71a05fdc32458e` (later commits in this run only update documentation). It contains all commits from the original backup branch (zero commits behind) plus the subsequent development history.
- The recursive source tree contains 66 game/case data modules (including shared opening-case modules), 63 case-specific screen components for Cases 004–066, one separate Daily Case Bulletin screen, and 63 dedicated case test files (Case 001 and Cases 005–066; Cases 002–004 are covered in the opening-case integration suite).
- This is a file inventory, not a claim that every case has had a full playthrough.

## Verification for the field-notebook source

- [Workspace checks — run 43025576531](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43025576531): completed successfully. TypeScript, the full unit-test suite, Expo web export, the dark mobile/browser campaign smoke (including the new notebook hide/reopen assertions), and screenshot upload all passed. Preview artifact ID `13857321599` (3,200,531 bytes) is available from the run.
- [Android APK — run 43025576454](https://github.com/appmaking30-cpu/CaseZero/actions/runs/43025576454): TypeScript, unit tests and Android native prebuild passed; Gradle APK assembly was still in progress at the last check. No new APK artifact was available yet.
- The previous successful APK is [run 42814764581](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42814764581), artifact ID `13765622041`, 47,698,704 bytes, expiring 10 December 2026. It predates the 11 November notebook changes and is not the current build.
- Physical Android installation and a complete Case 001 phone playthrough remain outstanding.

No Replit Agent, paid EAS build, paid API, paid hosting or monetization was used.

---

# Current development checkpoint — 10 November 2026

## Case 001 save-state integrity hardening

The tutorial save is now restored as untrusted input instead of being copied directly into React state.

- Added `sanitizeCase001SavedProgress` in the existing Case 001 game module.
- Only known clue, witness-question, timeline-event, suspect and motive IDs are accepted. Duplicate IDs are removed.
- Interview progress is retained only after all five evidence records are found. Timeline progress is retained only after every witness has been heard.
- A timeline is considered solved only when the four-event order is exactly correct and the evidence/witness prerequisites are met. If any timeline ID is unknown or duplicated, the entire saved sequence is discarded rather than filtered into a potentially correct answer.
- Suspect/motive choices are restored only after a verified timeline. A completed case is restored only when the correct suspect and motive are both selected.
- Negative, non-integer, infinite and implausibly large attempt counts are rejected or capped.
- Tutorial resume routing is re-derived from the sanitized evidence rather than trusting a saved screen name. Known non-tutorial screens remain restorable; unknown phase strings are rejected.
- The conclusion handler now independently checks the evidence, witness and correct-timeline gates before it can mark the case complete.

Regression tests cover malformed values, unknown and duplicate IDs, incomplete evidence, forged timeline completion, wrong conclusions, legitimate partial progress, and a genuinely completed save.

Source changes:
- [Case 001 sanitizer](https://github.com/appmaking30-cpu/CaseZero/commit/c88ca84cba340f9120f9a34b99c358c8d29ad351)
- [Save-tampering regression tests](https://github.com/appmaking30-cpu/CaseZero/commit/b79308803c15fffc433ecbb845bd0172f0277f80)
- [Validated save restoration](https://github.com/appmaking30-cpu/CaseZero/commit/6efa4662384dbfa13e75541bfc04c544e7cd230c)
- [Conclusion prerequisite guard](https://github.com/appmaking30-cpu/CaseZero/commit/ddcebd9c97b06f3dd64a0fc99c06435511f64338)

A rollback branch, `casezero-safety-checkpoint-2026-11-10`, was created from the pre-change development head `78f74228e1e2c2b3e3388d14cc844a4ac66d2202`.

## Verification status

- The first CI attempt, [42814610289](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42814610289) and [42814610164](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42814610164), caught strict TypeScript inference on the ID sets. The sets were explicitly typed as `ReadonlySet<string>` in [f2c01e2](https://github.com/appmaking30-cpu/CaseZero/commit/f2c01e27bf737c0b89649dc681847110ddbeb29d).
- Final-source checks [42814764720](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42814764720) and Android build [42814764581](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42814764581) run against commit `f2c01e2`. At the last inspection, TypeScript and the complete unit-test suite had passed in both workflows; Expo web export/browser smoke and Gradle APK assembly/payload upload were still in progress. Do not call the workflows green or distribute a new APK until the final jobs complete.
- The previous successful APK [42621083166](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42621083166) predates this save-state hardening and does not contain it.
- Physical Android installation and a full Case 001 phone playthrough remain outstanding.

No Replit Agent, paid EAS build, paid API, paid hosting or monetization was used.

---

# Current development checkpoint — 9 November 2026

## Case 001 resume-flow correction

- Found a tutorial usability bug: the title-screen action was labelled **RESUME CASE 001**, but the shared action always reopened the briefing even when evidence/interviews/timeline work had already been saved.
- Added `getCase001ResumePhase` in the existing Case 001 game module. It routes saved progress to the furthest evidence-unlocked stage: briefing, evidence, interviews, timeline, deduction, or completed review.
- The title-screen action and campaign archive's first-investigation action now use the same resume routing. This preserves the existing investigation data rather than resetting or replaying the briefing.
- Added a unit test covering fresh, partial-evidence, interview, timeline, deduction and completed-review states.
- Source commits: [resume helper](https://github.com/appmaking30-cpu/CaseZero/commit/cea11ad7c7e4c1f2843f4e312f6dc5851fda14a9), [resume tests](https://github.com/appmaking30-cpu/CaseZero/commit/f82edbd25ab51122a32b2ed638220cced9fa5565), [screen integration](https://github.com/appmaking30-cpu/CaseZero/commit/7e0d7c576122e2b2843c1859604c3a179833a1ad).
- Updated the Android workflow to run when `scripts/tests/**` changes, because it runs the unit suite before APK assembly. This avoids leaving test-only corrections without a fresh APK build trigger: [workflow commit](https://github.com/appmaking30-cpu/CaseZero/commit/c8e46a5e992c1bd3bba6d667d3fa89f6eeb5a892).
- Updated the Android workflow guide to document that trigger: [documentation commit](https://github.com/appmaking30-cpu/CaseZero/commit/3c2a3eacca33582d811df4ea214c7215d71dbc31).

## Verification on 9 November

- Browser/checks run [42621083377](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42621083377) passed on source commit `7e0d7c5`: Expo TypeScript, the full unit suite, web export, Chromium dark mobile walkthrough, 16:9 layout assertions and screenshot upload.
- Android standalone build [42621083166](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42621083166) was still running at the time of this checkpoint. Do not treat it as a successful APK until the workflow completes and the artifact is present.
- Earlier Android attempt [42480316099](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42480316099) stopped at the unit suite because the app-source correction had moved the signed record to 21:13 while the test still expected 21:11. The test was corrected, and the subsequent full browser/checks run passed.
- Physical Android installation and playthrough remain outstanding. Browser simulation is not device verification.
- No Replit Agent, paid EAS build, paid API, paid hosting or monetization was used.

---


## Case 001 tutorial fairness correction

- A chronology mismatch was found in the first tutorial mystery: Jo Bell heard the cart at 21:12, but the signed porter addendum claiming the envelope had been moved was dated 21:11. That made the record appear to precede the witnessed movement.
- Corrected the addendum timestamp to **21:13** in the evidence detail and proof narrative.
- Added a regression test that extracts both minute values and asserts that the signed move record follows the witnessed cart movement.
- Updated the existing protective-motive test and the Playwright browser-smoke assertion to expect 21:13.
- Changes are on `casezero-development`: game data commit [0ef760d](https://github.com/appmaking30-cpu/CaseZero/commit/0ef760dfc6ea62e8d1f40442f3fbc2d5b68c50c2), chronology test correction [e9f6f04](https://github.com/appmaking30-cpu/CaseZero/commit/e9f6f0487ad503fce060cb85da5507ab9574aa6d), browser smoke alignment [8bcaef0](https://github.com/appmaking30-cpu/CaseZero/commit/8bcaef044e52c645d0213fbd26ebfc41eb34facb).
- Created safety checkpoint `casezero-safety-checkpoint-2026-11-08` before the edits.
- The GitHub checks and Android APK workflows are configured to trigger from the affected paths. **No post-fix workflow result has been verified yet**; do not call this change tested until the new checks pass.
- The previously successful APK from run [42288858029](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42288858029) predates this 8 November app-source correction. It is no longer the latest build and must not be used to claim the chronology fix is present. A fresh APK and physical Android playthrough remain outstanding.
- The original Replit workspace and backup branch were not modified. No Replit Agent or paid build/service usage was used.

---

# Development checkpoint — 7 November 2026

## Preservation and working source

- The existing Replit workspace `BothHauntingProjects` was not edited in this workflow; no Replit Agent usage was made.
- The original `BothHauntingProjects.zip` is present on `replit-original-backup-2026-10-31`. Its GitHub file entry was verified; the previously recorded archive size is 7,167,701 bytes.
- The extracted source remains under `original-projects/BothHauntingProjects/`; the canonical Expo app is `original-projects/BothHauntingProjects/artifacts/casezero/`.
- Active source branch: `casezero-development`. Do not develop on `main`, `casezero-original-work`, or the original backup branch.
- Checkpoints: `casezero-safety-checkpoint-2026-11-07` is the pre-smoke-fix snapshot; `casezero-verified-checkpoint-2026-11-07` contains the corrected browser test.
- `CASEZERO_ANDROID_WORKFLOW.md` now documents the no-Replit-Agent, Android-first workflow. GitHub remains the source of truth for current changes; nothing automatically syncs back into Replit.

## Exact implementation and playability boundary

- Stack: the existing Expo Router / React Native / TypeScript app with AsyncStorage. This was continued, not restarted. The app config is dark, landscape-first, with 16:9 layout checks.
- **Case 001 — The Last Train Home:** five inspectable records, three witnesses/six questions, at least one question per witness required (the other questions are optional), four-event timeline, retryable wrong timeline and suspect/motive attempts, evidence-gated conclusion, separate Truth / Proof / Outcome review, and local save/restore. The recorded browser walkthrough completes this case; it has not yet been played through on a physical Android device.
- **Cases 002–006:** connected evidence/interview/timeline/deduction cases; included in the recorded full browser walkthrough. Cases 002–003 are integrated into the Bureau flow; Cases 004–066 have dedicated React Native case screen components.
- **Cases 007–040:** case data/rules and dedicated screens exist. The recorded unit suite covers their rules, while browser smoke only checked screen navigation and one-clue save/restore. They have not all been completed as full browser mysteries.
- **Cases 041–066:** included in the recorded full browser walkthrough, including the finite Missing Detective endgame.
- Shared systems in source: investigation archive/carryover, seven date-rotating Daily Case Bulletin mysteries, and three Bureau specialists with saved assignments, XP/ranks and evidence-gated insights.
- The repository contains 66 game/case data modules, 63 dedicated case screen components (004–066), one separate Daily Case Bulletin screen, and 63 dedicated case test files (Case 001 plus Cases 005–066); Cases 002–004 are exercised by the opening-case integration tests and walkthrough.
- The 1,000+ number is the long-term content target, not the current playable case count. The present campaign set is 66 cases. Daily bulletin entries rotate in-app by device date; automatic push notifications are not implemented.
- No production backend, cloud sync, online case publishing, multiplayer, real-world case system, active monetization, production signing, Play Store AAB or store release is complete.
- The dark cinematic UI and bespoke illustrated SVG scene components are implemented. Browser screenshots/layout checks are not a substitute for testing the APK on a real phone.

## Validation and fixes on 7 November

- Browser checks run [42283938284](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42283938284) completed TypeScript, the full unit suite and Expo web export successfully. The Playwright smoke then failed at its first page assertion because it expected the Bureau to load immediately; the current new-install flow correctly starts at the cinematic title screen.
- Corrected the smoke script in commit [edb50b9](https://github.com/appmaking30-cpu/CaseZero/commit/edb50b9bb0a7727952036340c2f1da157e006b95). It now enters the Bureau from the title screen, checks that File 002 is locked in the campaign archive before Case 001 is closed, and then checks the 16:9 Bureau layout.
- Corrected checks passed in [run 42374037202](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42374037202): TypeScript, all case/system unit tests, Expo web export, dark mobile browser walkthrough, 16:9 Bureau/evidence layout assertions and screenshot upload. The `casezero-mobile-preview` artifact (3,200,991 bytes; ID `13575425567`) is available until 5 February 2027.
- Older Android workflow [42283938002](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42283938002) passed but built stale commit `3e72cdd`.
- Current-source Android workflow [42288858029](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42288858029) passed typecheck, unit tests, native prebuild, Gradle APK assembly, payload verification and upload on app-source commit `58d3d76`. Artifact `casezero-standalone-apk` (47,695,913 bytes; ID `13539543763`) is available until 6 December 2026. The later `edb50b9` commit only changes browser test code, so the APK contains the latest app source.
- No physical Android installation or full phone playthrough has been completed; device testing remains outstanding.
- No paid Replit Agent allowance, EAS build, paid API, paid hosting, analytics or monetization was used.

## Next work

1. Install the current-source APK on a real Android phone and complete a physical playthrough of Case 001; record the device model, Android version and exact APK commit.
2. Keep Case 001 the quality bar: polish its tutorial guidance, readability, accessibility and evidence presentation without weakening its deduction requirements.
3. Add deeper full-case walkthroughs for Cases 007–040; do not label shallow navigation checks as complete mysteries.
4. Review cross-case save migration and continuity through the Missing Detective endgame, then improve HQ/team and the daily bulletin only where they add meaningful player choices.
5. Add audio, accessibility and performance checks before considering a public release.
6. Keep monetization, production services and paid usage deferred unless explicitly approved.

---

# Historical development checkpoint — 6 November 2026

## Preservation and sustainable workflow

- Existing Replit app: **BothHauntingProjects** — https://replit.com/@appmaking30/BothHauntingProjects. It remains unchanged; Replit Agent was not used.
- Original Replit archive: `BothHauntingProjects.zip`, 7,167,701 bytes, preserved unchanged on `replit-original-backup-2026-10-31`. The same archive is retained in the GitHub repository.
- Extracted source snapshot: `casezero-original-work`.
- Active source: `casezero-development`.
- Rollback branches: `casezero-safety-checkpoint-2026-11-06` (pre-fix snapshot) and `casezero-verified-checkpoint-2026-11-06` (current post-fix source checkpoint).
- GitHub is the working source of truth for small ChatGPT-assisted commits. GitHub changes do not automatically sync to Replit. Do not edit both copies independently.
- The workflow uses the existing public GitHub repository and its Actions checks. No Replit Agent allowance, paid build service, paid API, paid hosting, analytics, publishing or monetization was used.

## Current implementation inventory

- Canonical app: existing Expo Router / React Native / TypeScript app with AsyncStorage local persistence.
- Case 001 — **The Last Train Home**: five inspectable records, three witnesses/six questions, four-event chronology, suspect-plus-motive deduction, retryable wrong answers, distinct Truth / Proof / Outcome review, and local save/restore.
- Campaign Cases 001–066 have case data/rules. Cases 002–003 are integrated into the main Bureau screen; Cases 004–066 have dedicated React Native screen components.
- Repository inventory: 67 case data modules, 63 dedicated case screens (004–066), and 63 dedicated case test files (Case 001 plus Cases 005–066). The opening-case tests and browser walkthrough also exercise Cases 002–004.
- Shared systems in source: investigation archive/carryover, Missing Detective story through its finite Case 066 ending, seven rotating Daily Case Bulletin mysteries, and the three-specialist Bureau Team with saved assignments, XP/ranks and evidence-gated insights.
- The above inventory confirms implementation exists in source; it does not mean every screen has received a complete phone playthrough.

## 16:9 visual work

- Expo app orientation is now landscape.
- The Bureau home has a cinematic observatory image layer and a split hero / active-case layout on wide screens.
- The tutorial evidence records use a two-column board on wide screens.
- The first visual commit exposed a duplicate `width` style property (TypeScript TS1117). It was fixed in commit `33c1bca2`.
- Added separate 1280×720 (16:9) Playwright assertions for the Bureau split layout and two-column Case 001 evidence board in commit `e50a90ef`.
- The 16:9 screenshots were generated and visually inspected: `casezero-hq-landscape-16x9.png` and `casezero-evidence-landscape-16x9.png`.

## Latest verified automated checks

- GitHub Actions run [42221174813](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42221174813) passed on commit `e50a90efe5d17d3d05f55978b26217b53d7e90c7`:
  - Expo TypeScript check passed.
  - Full unit-test suite for Cases 001–066 and shared systems passed.
  - Expo web export passed.
  - Dark 390×844 browser walkthrough passed for Cases 001–006 and 041–066, including retry paths, archive persistence, Daily Case Bulletin and Bureau Team assignment.
  - Cases 007–040 passed navigation and one-clue save/restore smoke; this is not a full mystery playthrough for those cases.
  - 1280×720 landscape geometry checks passed for the Bureau and Case 001 evidence board.
  - Screenshot artifact [casezero-mobile-preview](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42221174813) uploaded; it contains 39 screenshots, including the two landscape previews.
- The 390×844 and 1280×720 tests are browser tests, not a physical Android installation or playthrough.
- Android standalone APK workflow [42220815135](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42220815135) has passed typecheck, unit tests and Expo native prebuild. Gradle APK assembly was still running at the time of this update; no APK artifact or installability claim is made yet.
- No signed Play Store bundle, production signing, store release, real-device compatibility pass, production backend, cloud sync or monetization is complete.

## Next priorities

1. Keep Case 001 as the release-quality tutorial; improve its interview, timeline, deduction and review presentation to match the new wide layout without weakening evidence requirements.
2. Finish and verify the standalone Android APK build, including signature/payload checks, then test it on a real Android device.
3. Add deeper full-case walkthrough coverage for Cases 007–040 in manageable groups; current checks there are navigation/save smoke plus unit tests.
4. Review continuity and fair deductions across the connected campaign and the Missing Detective ending.
5. Expand HQ/team systems only where they add meaningful player choices; keep daily cases optional.
6. Finish accessibility, save migration, performance, audio and notification behavior.
7. Consider optional hints, case packs or rewarded ads only after the free core story is complete, and only with explicit approval.


---

# Historical development status — 5 November 2026

This section supersedes older pending-status notes further below wherever they conflict.

## Latest verified build and checks

- Active branch: `casezero-development`.
- Latest code-and-test checkpoint: `8135e514714d55cce52fa6a4827fdd304c2e94e6` — “Record dark-mode campaign smoke validation”.
- Project checks run [42028048150](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42028048150) completed successfully on `8135e51`:
  - Expo TypeScript check passed.
  - Full CaseZero unit-test suite for Cases 001–066 and shared systems passed.
  - Expo web export passed.
  - Playwright 390×844 dark mobile-viewport smoke passed for full Cases 001–006 and 041–066 walkthroughs, plus Cases 007–040 screen navigation and save/restore smoke.
  - Daily Case Bulletin and Bureau Team assignment flow passed.
  - Actual dark-mode screenshot artifact [13415216178](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42028048150) uploaded, including the Bureau, Case 007 and Case 040.
- The prior Android standalone APK run [41925948379](https://github.com/appmaking30-cpu/CaseZero/actions/runs/41925948379) completed successfully. A fresh APK build for the same app-source snapshot (`afb121d`; no app files changed in the later documentation/workflow-label commit) is running as [42027241306](https://github.com/appmaking30-cpu/CaseZero/actions/runs/42027241306), now with an explicit payload-verification step.
- Artifact: `casezero-standalone-apk`, 47,448,404-byte ZIP; extracted `app-release.apk` is 115,050,688 bytes.
- APK inspection confirms `assets/index.android.bundle` is embedded (5,662,804 bytes), AndroidManifest.xml is present, and arm64-v8a native libraries are included. This is a standalone Android test-build candidate, not a Play Store release.
- The APK's embedded Expo config reports the generated default package ID `com.anonymous.casezero`. Source `app.json` still has an empty `android` object, so a permanent application ID has deliberately not been chosen.
- No physical Android installation or playthrough has been completed. Automated browser testing is not a substitute for the user's Samsung/Tecno device test.
- No Play Store AAB, production signing, privacy-policy review, store listing, Data Safety submission or publishing action has been completed.

## Test coverage boundary

- Cases 001–006: end-to-end browser campaign smoke, including Case 001 wrong-answer retry, timeline retry, archive carryover, reload persistence, Missing Detective unlock and Cases 002–006.
- Cases 041–066: end-to-end browser campaign walkthrough, including final archive persistence for Cases 063–066.
- Cases 007–040: all case-rule unit tests pass; every screen also passed a shallow browser navigation and one-clue save/restore check. They have NOT all been individually completed as full mysteries in the browser. This smoke must not be described as a full case playthrough.
- All current browser screenshots are captured at 390×844 with `colorScheme: 'dark'`, matching the app's `userInterfaceStyle: "dark"`. The new HQ and case screenshots were visually checked and show the midnight-navy palette.
- Daily Case Bulletin is in-app and device-date based; automatic push notifications are not implemented.
- Monetization and a production backend remain out of the MVP; no paid usage is authorized.

---

# Historical CaseZero development checkpoint — 4 November 2026

## 1. Preservation and source of truth

- Existing Replit app: **BothHauntingProjects** — https://replit.com/@appmaking30/BothHauntingProjects
- The Replit app was found in the account and has not been edited by this workflow. Its last reported update was 30 October 2026.
- Replit Agent was not used for this work.
- Original Replit archive: `BothHauntingProjects.zip`, preserved unchanged on `replit-original-backup-2026-10-31` (7,167,701 bytes).
- Extracted source snapshot: `casezero-original-work`, under `original-projects/BothHauntingProjects/`.
- Import report: 387 archive entries; 136 source/config files extracted; 251 machine-local, dependency, build, log, nested-Git and other excluded entries. A basic high-confidence credential scan found no matches, but that is not a guarantee that the archive contains no secrets.
- Active development branch: `casezero-development`.
- Safety checkpoint branch: `casezero-safety-checkpoint-2026-11-04`.
- Never develop directly on `main`, `casezero-original-work`, or `replit-original-backup-2026-10-31`.
- GitHub changes do not sync to the Replit workspace automatically. Keep the original Replit project and original ZIP untouched; only perform a deliberate, reviewed import if a later Replit refresh is needed.

## 2. What is implemented

### App and tutorial

- Canonical app is the existing **Expo / React Native / TypeScript** project, not a new rebuild. It uses Expo Router and AsyncStorage for on-device progress.
- Dark cinematic direction: midnight-navy surfaces, evidence-gold accents and restrained red alerts.
- **Case 001 — The Last Train Home** is the tutorial mystery. It has five inspectable records, three witnesses/six questions, a four-event timeline, person-plus-motive deduction, retryable incorrect answers, separate Truth / Proof / Outcome review, and local progress.
- Cases 002–003 are integrated into the main Bureau flow; Case 004 onward use dedicated React Native case screens.
- The repository currently contains campaign case data for **Cases 001–066**, dedicated screen components for Cases 004–066, and dedicated case-rule tests for Case 001 and Cases 005–066. Cases 063–066 are integrated sequentially into Bureau routing after Cases 062–065 respectively; Case 066 validation is pending. Additional system tests cover connected progression and the shared systems.

### Connected campaign and systems

- Completed-case archive stores selected conclusions, inspected clues, asked questions and unanswered questions; later investigations can use this memory.
- Cases 002–062 continue the campaign through linked evidence, interviews, chronology and deduction. Their conclusions deliberately distinguish a record/role/credential from proof of a named person’s physical action.
- Missing Detective arc:
  - Initial dossier unlocks after Cases 001–002.
  - Four-file convergence report unlocks after Cases 001–004.
  - Recorder-transfer index unlocks after Cases 048–053.
  - Cases 054–062 continue the assignment, relay, buffer, access, key and cylinder trail.
  - Cases 063–066 form the finite endgame. Case 066 now provides the final evidence-led status finding and closes the arc without inventing Rowan’s location or future.
- Daily Case Bulletin: seven standalone cases rotate deterministically by device-local calendar date; daily progress is separate from the main campaign archive.
- Bureau Team: three specialists, one-specialist-per-file assignments, saved assignments, case/daily XP, rank progression and evidence-gated insights.
- Local persistence covers case progress, investigation archive, daily progress and Bureau assignments/ranks.

### Case 066 — The Detective Who Left a Record (automated validation passed 5 November; physical-device validation pending)

- Added a five-record final investigation, three witnesses/six questions, six-event chronology, retryable deduction, local progress, archive carryover and Bureau specialist insight.
- The recovered recorder identity and dual-witness custody log connect the signed statement to the packet. A separately administered confidential-review register independently matches its reference and digest and confirms a voluntary protected separation from active duty.
- The evidence does not establish Rowan’s current location, future plans or a return date. The Bureau’s report is deliberately limited and protects private details.
- Case 066 unlocks after Case 065 is archived. Dedicated unit tests and CI scope have been added; validation is pending.

### Case 065 — The Recorder Packet (new; validated on 4 November 2026)

- Added a dedicated five-record evidence investigation, three witnesses/six questions, six chronology events, retryable deduction, local progress persistence, archive carryover and Bureau specialist insight.
- The packet is retrieved under dual-witness custody. The read-only image contains three segments; an independent checksum matches the received image. The timezone is unset and no speaker attribution is validated, so the case does not claim to identify the missing detective's voice or establish local time.
- Case 065 unlocks after Case 064 is archived. Unit tests are included in the newest CI run. A final copy review corrected prompts that had retained Case 064's custody language.

### Case 064 — The Exception Window (automated validation passed 5 November; physical-device validation pending)

- Added five case-specific custody records, three witnesses/six questions, six chronological events, a retryable deduction, local save/restore, archive carryover and Bureau specialist insight.
- Finding: accession AR-2048 is independently corroborated in Central Records intake tray TR-6; seal S-118 is recorded intact at indexing. The dispatch manifest has an incomplete recipient field, so no named carrier or later recipient is established.
- Case 064 unlocks from the Bureau after Case 063 is archived. Its unit tests and the app typecheck/export/browser walkthrough are awaiting the newest CI run.

### Case 063 — The North Annex Cross-Index (automated validation passed 5 November; physical-device validation pending)\n\n- Added a five-record cross-index investigation, three witnesses/six questions, six chronology events, a retryable evidence-based deduction, local save/restore, archive carryover and Bureau specialist insight.\n- The intended finding is limited to one machine-generated event ID and hardware profile corroborated by two independent indexes. It does not identify a person or prove physical handling.\n- Integrated into the Bureau as the next classified file after Case 062. Typecheck, unit tests and browser walkthrough have not yet completed for this addition.\n\n### Case 062 — The Cylinder Service Report

- Five evidence records, three witnesses/six questions, six timeline events, a person/records-finding plus motive-style deduction, local save/restore, archive carryover and Bureau specialist insight.
- Finding: the installation register and later independent inspection both identify CY-8841; the pending service request and searched completion/parts archives do not verify a replacement. The case does not claim that undocumented handling was impossible or identify a person at the lock.
- A mobile browser selector mismatch and a transparent-choice styling typo were fixed.

## 3. Historical validation snapshot — 4 November 2026

GitHub Actions run [41910194292](https://github.com/appmaking30-cpu/CaseZero/actions/runs/41910194292) passed on commit `523b6a2ff67e642caa1a28c7632816770da300c3`:

- Dependency installation.
- Expo TypeScript check.
- Full unit-test suite through Cases 001–065 and systems passed.
- Expo web export.
- Playwright mobile-viewport walkthrough at 390×844 for Cases 001–006 and 041–062, including retry paths, Daily Case Bulletin and Bureau Team assignment flow.
- Screenshot artifact upload.

Important limits:

- Cases 007–040 have unit/type/export validation but are not yet individually completed in the browser walkthrough.
- A browser walkthrough is not a physical Android-device test.
- No signed APK/AAB, Play Store release, real-device compatibility pass, production backend, analytics/crash service or monetization has been completed.
- The Expo web export is a browser preview, not an installable Android app.

## 4. Sustainable Android-friendly workflow — no Replit Agent allowance

1. Preserve the existing Replit app and original archive; do not restart or overwrite them.
2. Treat `casezero-development` as the only active source branch.
3. Make small, reviewable GitHub commits: update the relevant screen/data module and tests together.
4. Let GitHub Actions run typecheck, unit tests, Expo web export and the mobile browser walkthrough. Fix a failing check before moving on.
5. GitHub Actions exports the app, runs a 390×844 dark Playwright walkthrough and uploads screenshots; it does not publish an interactive preview URL. The Android workflow builds a standalone APK with the JavaScript bundle embedded and now checks that the manifest, bundle and arm64-v8a native libraries exist before upload. An interactive Expo Go session still requires the Expo dev server on a development machine. The earlier debug APK was missing its JS bundle and is not usable.
6. Do not trigger paid cloud builds, paid APIs, paid hosting, analytics, public publishing or monetization without explicit approval.
7. Before release, build an Android package with a verified free/local path and test it on an actual Android device. Do not call the browser export an APK.

## 5. Historical next-work list — 4 November 2026

1. **Validate and polish the Missing Detective finale.** Cases 063–066 now have first-pass playable screen/data integrations and sequential Bureau routing. Case 065 passed the latest CI run. Case 066 has dedicated tests and expanded workflow scope; its CI and finale browser walkthrough are pending.
2. Add targeted mobile-browser walkthroughs for Cases 007–040 in manageable groups.
3. Review connected-case continuity, evidence fairness, archive carryover and small-screen navigation.
4. Improve HQ/team depth only where it creates meaningful investigation choices; preserve the existing roster/assignment/XP system.
5. Polish accessibility, save migration, performance, audio and notification behavior.
6. Complete real Android package/device testing. The first unsigned debug APK workflow completed, but that APK failed on-device because its JavaScript bundle was not packaged. A corrected standalone release APK workflow is still running; no replacement artifact has been uploaded or tested yet.
7. Consider optional hints, case packs or rewarded ads only after the free core story is complete. Keep the main campaign fair and playable without payment.

## Quality bar

A case is not release-ready just because its screen exists or its unit tests pass. Its evidence must support the conclusion, wrong deductions must be retryable, timeline rules must be fair, local progress and archive carryover must work, and the case must pass the relevant automated mobile walkthrough and later real-device testing. Keep Truth, Proof and Outcome distinct.


---

# Current development checkpoint — 18 November 2026

## Per-key local-save recovery

A review of the actual app startup path found a data-safety issue: all five AsyncStorage reads were inside one `Promise.all`. If a single key rejected, the app skipped restoration for every key, then the `.finally()` block enabled save effects. That could replace unrelated saved records with default state.

The existing project now reads each storage key independently:

- A failed key is recorded rather than rejecting the whole restore.
- Other readable saves still restore normally.
- Writes and reset deletion are paused only for keys whose reads failed, so unread data is not replaced with empty progress.
- A visible **LOCAL SAVE RECOVERY** warning explains that saving is paused for affected records and advises restarting to retry; it also warns against clearing app data.
- A pure helper has focused tests for isolated failures, missing keys and empty key lists.

This is a recovery safeguard, not a cloud backup. A failed key remains unavailable until the app is restarted and the read succeeds.

Source changes in this checkpoint:
- `game/storageRecovery.ts`: per-key safe read helper.
- `scripts/tests/storageRecovery.test.ts`: three focused regression tests.
- `app/(tabs)/index.tsx`: independent restore, per-key write guards, guarded Case 001 reset and visible recovery warning.

Rollback checkpoint created before these changes: `casezero-safety-checkpoint-2026-11-18-storage-recovery`, from the prior development head.

## Verification before this change

The previous revision `c43ec686acacb0c8a59dae0d91c612ebe4dce35c` completed both GitHub Actions workflows successfully:

- [Workspace checks — run 44081923073](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44081923073): TypeScript, full unit tests, Expo web export, browser campaign walkthrough and screenshot upload all passed.
- [Android standalone APK — run 44081923127](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44081923127): TypeScript, full unit tests, Android native generation, Gradle release APK build, payload verification and artifact upload all passed.
- APK artifact ID `14328627711`, 47,701,327 bytes, from that test-only revision. It predates the storage recovery code in this checkpoint.
- No physical Android installation, full phone playthrough or TalkBack test has been performed.

## Preservation and workflow

- Original Replit workspace remains untouched: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects).
- Original ZIP remains on `replit-original-backup-2026-10-31`: 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The active branch was `f9393000147c8bd185ba731d3545e63acd9f92f6` before this checkpoint; it compared 788 commits ahead and zero behind the backup branch.
- The canonical app remains the existing Expo Router / React Native / TypeScript project. No restart or template replacement.
- No Replit Agent allowance, paid EAS build, paid API, paid hosting or monetization was used.

The new storage-recovery revision still requires its own TypeScript, unit, browser and Android workflow results. It has not yet been called verified or device-tested.


---

# Current development checkpoint — 19 November 2026

## Case 002 and Case 003 save restoration hardening

The existing Case 002 and Case 003 restore paths previously accepted any string in saved clue, question, timeline, suspect and motive fields, and trusted the saved `timelineSolved` and `completed` booleans. The existing app also trusted the saved global phase for those cases.

The development branch now:
- Restores only known, unique clue IDs and witness-question keys.
- Rejects a timeline sequence containing unknown IDs, duplicates, or too many events instead of filtering it into a different sequence.
- Accepts `timelineSolved` only when every clue is logged, every witness has been heard, and the exact canonical event order is present.
- Restores suspect and motive choices only after a verified timeline.
- Accepts case completion only when the correct suspect and motive are both recorded after the verified timeline.
- Re-derives the resume phase from sanitized progress for Cases 002 and 003, so a saved screen name cannot skip their evidence, interview or timeline gates.
- Avoids a React state update from the storage-read promise after the screen has unmounted.

Four focused regression tests cover both cases: unknown/duplicate IDs, invalid timelines, every legitimate resume stage, valid completion, and forged completion with a missing witness.

Source commits:
- [Case 002/003 sanitizer and resume integration](https://github.com/appmaking30-cpu/CaseZero/commit/5f643823a67f275247cc8f9547f401a254151c5e)
- [Remove duplicate phase-set declarations](https://github.com/appmaking30-cpu/CaseZero/commit/9bdaf62a93ccdea52fcf6f70e482a9d8f50687c7)
- [Fix strict timeline-ID Set typing](https://github.com/appmaking30-cpu/CaseZero/commit/63a9688604bec264f1ca1a066911e28cfbdfa2e1)

Rollback checkpoint before this work: `casezero-safety-checkpoint-2026-11-19-case0023-save-hardening`, at the prior storage-recovery head.

## Verification status at the latest inspection

- [Workspace checks — run 44530168447](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44530168447): **passed** on commit `63a9688604bec264f1ca1a066911e28cfbdfa2e1`. TypeScript passed; all 314 unit tests passed; Expo web export passed; the dark mobile browser smoke passed for Cases 001–006 and 041–066 full investigations, Cases 007–040 navigation/save-restore smoke, evidence memory, Daily Bulletin and Bureau assignment. Preview artifact `casezero-mobile-preview`, ID `14534855195`, 3,200,364 bytes; expires 17 February 2027.
- [Android standalone APK — run 44530168428](https://github.com/appmaking30-cpu/CaseZero/actions/runs/44530168428): TypeScript, full unit tests and Android native project generation passed. Gradle APK assembly was still running; no artifact for this revision was yet available.
- The first sanitizer attempt exposed a strict TypeScript inference issue in the timeline allowlists. It was corrected by explicitly typing those sets as `Set<string>`; the current run is for that corrected commit. The earlier failed run is not counted as passing.
- The previous source head `42e0fcac2b411472dd96f821d6d809c19aa4c992` passed both full workflows and produced APK artifact `14430196826` (47,702,052 bytes). That APK predates the Case 002/003 sanitizer changes.
- No physical Android installation, full phone playthrough or TalkBack test has been performed.

## Preservation and workflow

- Original Replit workspace remains the reference copy: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). No Replit write or Replit Agent request was made.
- Original source ZIP remains on `replit-original-backup-2026-10-31`: `BothHauntingProjects.zip`, 7,167,701 bytes, blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The development branch includes the full original backup history and is 792 commits ahead, zero behind at this code checkpoint.
- The app remains the existing Expo Router / React Native / TypeScript project; no restart or template replacement.
- The existing public-repository GitHub Actions workflows are used for free typecheck, tests, browser checks and APK assembly. No paid EAS build, Replit Agent allowance, paid API, paid hosting or monetization was used.


# Current audit — 6 December 2026

## Revalidated source preservation and verification boundary

This audit was performed against the existing `casezero-development` branch and the canonical Expo app under `original-projects/BothHauntingProjects/artifacts/casezero/`. No application runtime code was changed in this audit.

- The original Replit workspace remains the reference copy: https://replit.com/@appmaking30/BothHauntingProjects.
- The original `BothHauntingProjects.zip` remains on `replit-original-backup-2026-10-31`; the preserved archive is 7,167,701 bytes with blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.
- The development branch remains 843 commits ahead and 0 behind that backup branch at the time of this audit.
- The canonical app remains Expo Router / React Native / TypeScript with AsyncStorage. The existing standalone APK and browser workflows use standard `ubuntu-24.04` GitHub-hosted runners; no Replit Agent, EAS, paid API or paid hosting is required by this workflow.

## Source-level implementation inventory

The current README and source tree describe a 66-case campaign: Case 001 has the dedicated tutorial investigation flow; Cases 002–003 are integrated into the Bureau flow; Cases 004–066 have dedicated React Native case-screen components. The source also contains the evidence archive/cross-case carryover, seven date-rotating Daily Bulletin mysteries, and a Bureau team with three specialists, assignments, XP/ranks and evidence-gated insights.

These are source implementation claims, not proof that every case has been individually played. Existing automated coverage is materially uneven: Cases 001–006 and 041–066 have full browser walkthrough coverage, while Cases 007–040 have navigation/save-restore smoke coverage rather than full individual investigation walkthroughs.

## Revalidated CI baseline and limits

The GitHub commit-workflow lookup for runtime revision `40a521f4e378f65e133dd865a93782b324191602` returned both workflows completed successfully: Original CaseZero workspace checks and CaseZero Android standalone APK. The corresponding APK artifact is recorded above in the 4 December checkpoint.

This does not prove a later application revision was built, that the APK was installed on a physical Android device, or that Android process-death recovery/TalkBack/landscape touch behavior passed. The device checklist remains the required evidence record. No physical-device result is recorded by this audit.

## Next work — preserve scope and avoid false completion

1. Obtain a fresh workflow run for the current development head before treating any source revision as verified.
2. Run the existing Case 001 device checklist on a real Android device and record the exact APK commit, model, OS version and outcome.
3. Fix only reproducible device issues, each with a regression test.
4. Expand full browser walkthroughs for Cases 007–040; do not count navigation smoke tests as full playability.
5. Only after those gates, deepen connected-case and Missing Detective content, HQ/team progression and the Daily Bulletin. Keep monetization deferred.

A rollback branch was created before this audit's documentation update: `casezero-safety-checkpoint-2026-12-06-audit`. This checkpoint contains the pre-audit development head. This audit makes no claim of a new gameplay feature or physical Android validation.


# Current audit — 11 December 2026

## Branch and verification recheck

The active `casezero-development` branch currently points to `69a2628411e81f78be0c50039bdfafd490bed7ed` (8 December 2026 documentation commit). Its parent is `79f35ca54c2a7fd7e08520ac3f720509e75775e0`, the Case 001 fairness-test correction. No later application-code commit was present at this audit.

The latest confirmed complete workflows remain tied to `79f35ca`:
- Workspace run [47824396843](https://github.com/appmaking30-cpu/CaseZero/actions/runs/47824396843) completed successfully.
- Android APK run [47824396905](https://github.com/appmaking30-cpu/CaseZero/actions/runs/47824396905) completed successfully and uploaded artifact [16062567944](https://github.com/appmaking30-cpu/CaseZero/actions/runs/47824396905/artifacts/16062567944), 47,705,913 bytes, SHA-256 `be9a5b8068feec7dd26d6321e28b8862d808cad7aa45d15243c84552c04af673`. At this audit the artifact is listed as unexpired, with expiry 6 January 2027.
- Browser preview artifact [16060868794](https://github.com/appmaking30-cpu/CaseZero/actions/runs/47824396843/artifacts/16060868794) remains listed, 3,200,487 bytes, SHA-256 `5a07af5b5c2470c0192ecf2b77645ebfd94c4344b4d5ce7728dcdcd72ab56614`.

No workflow run was associated with the 8 December documentation-only head `69a2628`; therefore `79f35ca` is the latest fully verified application revision, not `69a2628` by assumption.

## Preservation and implementation boundary

The README still identifies the canonical existing Expo Router / React Native / TypeScript app at `original-projects/BothHauntingProjects/artifacts/casezero/`, the untouched Replit workspace, and the original ZIP backup. The original archive is recorded as 7,167,701 bytes with blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`. GitHub changes do not automatically sync back to Replit.

The source inventory remains 66 numbered campaign cases, evidence archive/carryover, seven date-rotating daily mysteries, and a three-specialist Bureau team. Automated browser coverage remains uneven: Cases 001–006 and 041–066 have full walkthroughs; Cases 007–040 have navigation/save-restore smoke coverage only. These source and browser claims do not establish physical Android playability.

## Outstanding release gates

Physical installation and a complete Case 001 playthrough on an actual Android device remain unverified, including cold process restart, touch behavior, landscape and TalkBack. Cases 007–040 still need full individual investigation walkthroughs. The 1,000+ case target, production backend/cloud sync, automatic push notifications, production signing/Play Store publishing and monetization remain future work.

A safety branch was created before this audit update: `casezero-safety-checkpoint-2026-12-11-audit`, from the prior development head `69a2628411e81f78be0c50039bdfafd490bed7ed`. This audit makes no gameplay-code change and claims no new feature or device test.


# Current audit — 16 December 2026

## Latest source and CI verification

The active `casezero-development` branch points to application commit `25144722e956995a1290dc299bd441a60ecf7762` (14 December 2026), parent `2e318481550cd4666124ceab386863f14c708ead`.

Both workflows for this exact source commit completed successfully:

- [Workspace checks run 49284872615](https://github.com/appmaking30-cpu/CaseZero/actions/runs/49284872615): TypeScript, full unit-test suite, Expo web export, Chromium setup, mobile browser walkthrough and screenshot upload all passed.
- [Android standalone APK run 49284872696](https://github.com/appmaking30-cpu/CaseZero/actions/runs/49284872696): locked dependency install, TypeScript, unit tests, native generation, Gradle APK assembly, standalone payload verification and artifact upload all passed.
- APK artifact [16752935180](https://github.com/appmaking30-cpu/CaseZero/actions/runs/49284872696/artifacts/16752935180): 47,705,913 bytes; SHA-256 `ab5afb025e502ebbdaa3394ad535ec97ef6206e8eab9f641cc580bbf9506e5d6`; expires 13 January 2027.
- Browser screenshot artifact [16750846847](https://github.com/appmaking30-cpu/CaseZero/actions/runs/49284872615/artifacts/16750846847).

## Code change included in this build

Commit `25144722` adds a Case 001 saved-progress regression test for duplicated timeline events. The sanitizer accepts only known, non-duplicated timeline IDs; an invalid sequence is discarded as a whole rather than filtered into a potentially correct answer. A solved timeline still requires the exact canonical order, all five clues, and at least one response from each witness. Suspect/motive restoration and completion remain gated behind that valid solved timeline.

The code and tests passed both workflows for this exact commit. This is automated verification only; it does not prove physical Android behavior.

## Preservation and implementation boundary

The canonical application remains `original-projects/BothHauntingProjects/artifacts/casezero/` in the existing Expo Router / React Native / TypeScript workspace. The original Replit project remains a separate reference copy; GitHub commits do not automatically sync to Replit. The original ZIP backup remains on `replit-original-backup-2026-10-31`, recorded as 7,167,701 bytes with blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.

Current documented inventory is 66 campaign cases, evidence archive/carryover, seven date-rotating Daily Bulletin mysteries and a three-specialist Bureau team. Cases 001–006 and 041–066 have full browser walkthroughs. Cases 007–040 have navigation/save smoke coverage only and must not be represented as individually full-playable.

## Outstanding release gates

- Physical installation and complete Case 001 playthrough on an Android device remain unverified.
- Android cold-restart recovery, landscape touch behavior and TalkBack remain unverified.
- Cases 007–040 need full individual investigation walkthroughs.
- The 1,000+ case target is not complete; current campaign is 66 cases.
- Automatic push notifications, production backend/cloud sync, production signing, Play Store publishing and monetization are not implemented/release-ready. Monetization remains deferred pending explicit approval.

## Next work

1. Complete and record the real-device Case 001 checklist against an APK built from commit `25144722`.
2. Fix only reproducible Android issues with focused regression tests.
3. Expand complete walkthrough coverage for Cases 007–040.
4. Continue connected-case and Missing Detective quality, HQ/team progression and Daily Bulletin after the tutorial release gate.
5. Keep the existing app, lockfile and free standard GitHub Actions workflow; no Replit Agent, paid EAS, paid API, paid hosting or monetization was used for this audit.


# Current audit — 17 December 2026

## Latest verified application revision

The latest confirmed gameplay/source revision remains `25144722e956995a1290dc299bd441a60ecf7762` (14 December 2026). The current development branch also contains the later documentation-only audit commit `8ce21542fa36b40874a0cc6b061e8e0b2e12adfa`; that documentation commit is not a new application build.

The 14 December application revision has two successful workflows for the exact same source SHA:

- [Workspace checks run 49284872615](https://github.com/appmaking30-cpu/CaseZero/actions/runs/49284872615): locked dependency install, TypeScript, full unit-test suite, Expo web export, Chromium, browser smoke and screenshot upload all succeeded.
- [Android standalone APK run 49284872696](https://github.com/appmaking30-cpu/CaseZero/actions/runs/49284872696): locked dependency install, TypeScript, unit tests, Android SDK setup, native generation, Gradle release APK assembly, payload verification and upload all succeeded.
- APK artifact [16752935180](https://github.com/appmaking30-cpu/CaseZero/actions/runs/49284872696/artifacts/16752935180): 47,705,913 bytes; SHA-256 `ab5afb025e502ebbdaa3394ad535ec97ef6206e8eab9f641cc580bbf9506e5d6`; created 14 December 2026 and expires 13 January 2027.
- Browser preview artifact [16750846847](https://github.com/appmaking30-cpu/CaseZero/actions/runs/49284872615/artifacts/16750846847).

The application change adds regression coverage proving that duplicated Case 001 timeline IDs invalidate the saved sequence, while valid evidence/interview progress and the legitimate retry count are retained. The sanitizer also prevents a forged solved/completed state from bypassing the exact timeline and deduction requirements. This is a save-integrity test improvement, not a new player-facing feature.

## Current implementation and playability boundary

The canonical app remains `original-projects/BothHauntingProjects/artifacts/casezero/`, using the existing Expo Router / React Native / TypeScript stack. The original Replit workspace remains a separate reference copy; GitHub commits do not automatically sync to Replit. The original ZIP remains on `replit-original-backup-2026-10-31`, recorded at 7,167,701 bytes with Git blob SHA `9cb98e778d2a3e3dde6b3d0fbb4d2c6381591bd7`.

Current documented content is 66 numbered campaign cases, a local evidence archive/carryover system, seven date-rotating Daily Bulletin mysteries and a three-specialist Bureau team. Cases 001–006 and 041–066 have full browser walkthroughs. Cases 007–040 have navigation/save smoke coverage only; they are not individually verified full-playable investigations.

The Android APK is a successful CI-built standalone test package, not proof of physical-device behavior. Physical installation, complete Case 001 playthrough, cold-restart recovery, landscape touch checks and TalkBack remain outstanding. The 1,000+ case target, production backend/cloud sync, automatic push notifications, production signing/Play Store publishing and monetization remain future work. Monetization remains deferred pending explicit approval.

## Next work

1. Install and complete Case 001 using an APK built from revision `25144722`, recording device model, Android version and result in `CASEZERO_ANDROID_DEVICE_TEST.md`.
2. Fix only reproducible phone issues with small source-and-test commits.
3. Expand full investigation walkthroughs for Cases 007–040.
4. Continue connected-case quality, Missing Detective, HQ/team progression and Daily Bulletin after the tutorial's device release gate.
5. Keep the existing project, lockfile and standard public-repository GitHub Actions workflow. No Replit Agent allowance, paid EAS build, paid API, paid hosting or monetization was used for this audit.
