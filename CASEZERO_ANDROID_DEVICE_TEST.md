# CaseZero Android device-test checklist

Use this checklist only with a standalone APK from a **successful** CaseZero Android workflow. A green browser workflow is not a substitute for a real phone test.

## Record the exact build

- Android workflow run URL:
- APK artifact name: `casezero-standalone-apk`
- Source commit SHA:
- Device model:
- Android version:
- Test date:
- Result: pass / fail / blocked

Do not label a build as tested unless the installed APK was built from the recorded commit.

## Install

1. Open the successful Android workflow run in GitHub Actions.
2. Download the `casezero-standalone-apk` artifact ZIP.
3. Extract `app-release.apk` on the Android device.
4. Install the APK using Android's normal package installer.
5. If Android refuses an update because the signing certificate differs, do not assume the APK is broken. A clean reinstall may be needed; uninstalling clears the app's local investigation saves, so only do that when the test data can be discarded.
6. Launch CaseZero and confirm the display remains in landscape orientation.

## Case 001 — The Last Train Home

- [ ] Splash/loading screen completes and the Bureau menu appears.
- [ ] Open Case 001 and confirm the briefing text is readable.
- [ ] Inspect all five evidence records; each record can be opened and remains logged.
- [ ] Enter interviews after the evidence gate.
- [ ] Ask one question from Jo, one from Ada and one from Nia.
- [ ] Confirm the game allows the timeline with three required responses; the three follow-up questions remain optional.
- [ ] Restart the app and confirm it resumes at the timeline.
- [ ] Confirm the timeline says to order the four event cards and that other timestamps in evidence are context.
- [ ] Submit a deliberately incorrect order, then remove one event and correct it without clearing the other three.
- [ ] Reveal and hide the optional hint; confirm it does not reset progress.
- [ ] Solve the timeline and open the field notebook.
- [ ] Confirm the notebook shows inspected evidence and only witness replies that were actually heard.
- [ ] Select an incorrect suspect/motive, submit, and confirm the theory can be corrected.
- [ ] Select Miles Renn and the protective motive; restart before submitting and confirm both selections remain selected.
- [ ] Submit the supported conclusion and read the Truth, Proof and Outcome review.
- [ ] Close and reopen the app; confirm the completed case remains available in the archive.

## Android interaction and accessibility

- [ ] Test every Case 001 control in landscape and confirm taps land on the intended control.
- [ ] Confirm the timeline REMOVE, optional HINT and notebook controls are comfortably tappable.
- [ ] Navigate the tutorial with TalkBack enabled; check that buttons have understandable names and that progress/retry feedback is announced.
- [ ] Check that focus does not become trapped in the notebook or timeline.
- [ ] Confirm no local-save warning appears during normal play.
- [ ] If a local-save warning appears, keep app data intact and record the exact step; do not clear storage before reporting it.

## Report a failure

Record the source commit SHA, device model, Android version, exact reproduction steps, and a screenshot or short screen recording if safe to share. Do not include personal notifications or unrelated private information in captures.

A successful APK build proves that the package was assembled and its expected payload exists. Only the checks above establish physical-device behavior. Play Store signing, release configuration and publishing are separate gates.
