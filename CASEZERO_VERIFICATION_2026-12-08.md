# CaseZero verification checkpoint — 8 December 2026

## Source revision

The corrected Case 001 fairness-regression revision is:

`79f35ca54c2a7fd7e08520ac3f720509e75775e0`

This follows the focused test commits:
- `05d3d7f` — add Case 001 fairness and timeline regression checks.
- `79f35ca` — correct the timeline test's regular-expression matching.

No Case 001 answer, scoring rule, timeline order, or runtime mechanic was changed by these test commits.

## Completed GitHub Actions verification

Both workflows for the exact source revision above completed successfully on 7 December 2026.

- [Workspace checks — run 47824396843](https://github.com/appmaking30-cpu/CaseZero/actions/runs/47824396843): TypeScript, full CaseZero unit-test suite, Expo web export, Chromium installation, mobile browser smoke and screenshot upload all passed.
- [Android standalone APK — run 47824396905](https://github.com/appmaking30-cpu/CaseZero/actions/runs/47824396905): dependency install, TypeScript, unit tests, Android native generation, standalone release APK assembly, payload verification and artifact upload all passed.
- Android artifact [16062567944](https://github.com/appmaking30-cpu/CaseZero/actions/runs/47824396905/artifacts/16062567944), 47,705,913 bytes; SHA-256 `be9a5b8068feec7dd26d6321e28b8862d808cad7aa45d15243c84552c04af673`. Expires 6 January 2027.
- Browser preview artifact [16060868794](https://github.com/appmaking30-cpu/CaseZero/actions/runs/47824396843/artifacts/16060868794), 3,200,487 bytes; expires 7 March 2027.

The browser workflow explicitly runs full walkthroughs for Cases 001–006 and 041–066, plus navigation/save smoke for Cases 007–040. The latter are not full individual playthroughs.

## Physical Android release gate

The APK is a successful standalone test build, not a Play Store release. No physical Android installation or user-device playthrough is evidenced by these CI runs.

The following remain outstanding:
- Install this exact artifact on an Android phone and record device model, Android version, test date and source SHA in [CASEZERO_ANDROID_DEVICE_TEST.md](CASEZERO_ANDROID_DEVICE_TEST.md).
- Complete the Case 001 checklist, including evidence/interview gates, timeline correction, wrong-theory retry, save recovery after process restart, archive reopening and landscape touch behavior.
- Perform the TalkBack accessibility pass.
- Expand full walkthrough coverage for Cases 007–040.

Production signing, Play Store listing/publishing, cloud sync, automatic push notifications, backend services and monetization remain future work. The 1,000+ case target is not the current completed campaign; the source currently contains 66 numbered campaign cases.

## Preservation and cost boundary

The original Replit workspace remains the separate reference copy: [BothHauntingProjects](https://replit.com/@appmaking30/BothHauntingProjects). The original 7,167,701-byte source ZIP remains preserved on [replit-original-backup-2026-10-31](https://github.com/appmaking30-cpu/CaseZero/tree/replit-original-backup-2026-10-31).

The canonical app remains the existing Expo Router / React Native / TypeScript project at `original-projects/BothHauntingProjects/artifacts/casezero/`. Development remains on `casezero-development`; no restart or template replacement was made.

These checks used the repository's standard public GitHub Actions workflows. No Replit Agent allowance, paid EAS build, paid API, paid hosting or monetization was used.
