---
title: Specifications & Limitations
description: Mandatory technical checklist before integrating Feedback System into networked, third-party audio, or multi-version UE5 pipelines.
plugin: feedback-system
section: Reference
order: 8
updated: 2026-12-13
---

Before adopting **Feedback System** on your production branch, please review the exact scope and limitations below to ensure it aligns with your project's architecture.

## Technical Specifications

- **Engine Compatibility**: Built and verified against **Unreal Engine 5.7+** (verified on 5.7.4, 5.8, and 5.9).
- **Runtime Dependencies**: Pure C++ using built-in Unreal modules only (`Core`, `Engine`, `GameplayTags`, `Niagara`). Zero external SDK dependencies.
- **Target Platforms**: Windows, macOS, Linux, and console targets supported by Unreal Engine's native audio, haptics, and `InputDeviceProperty` APIs.
- **Packaging**: Feedback DataTables are discovered automatically at runtime and explicitly included in package cooking (`OnModifyCook`), requiring no manual asset registry list in Project Settings.

## Known Limitations

### 1. Client / Local Execution Only (No Built-in Network Replication)

Feedback System does **not** spawn RPCs or replicate events over the network automatically. In multiplayer games:

- Trigger feedbacks locally inside cosmetic paths (`AnimNotify`, client-predicted abilities, `Multicast` / `Client` RPCs, or `OnRep_*` hooks).
- This intentional separation prevents duplicate network bandwidth overhead and gives you exact control over prediction and relevancy.

### 2. Native Unreal Audio Only (No Native Wwise / FMOD Slot)

The `Sound` slot inside `FFeedbackTableRow` expects a native Unreal `USoundBase` (SoundCue, SoundWave, or MetaSound).

- Third-party middleware such as **Wwise** or **FMOD** is not referenced directly so the plugin stays zero-dependency on all platforms.
- **Workaround**: Leave `Sound` empty and assign a Blueprint to `FeedbackActorClass` implementing `IFeedbackActorInterface`, or subscribe to tags using `ListenForFeedbackTag` in your audio manager to fire Wwise/FMOD events.

### 3. `Feedback.*` Root Tag Convention

DataTable pickers and `UFeedbackBlueprintLibrary` inputs filter GameplayTags using `Categories = "Feedback"`.

- Engine clutter (`EnhancedInput`, `Niagara`, `Test`, etc.) stays hidden automatically.
- Existing GameplayTags outside `Feedback.*` will not show up in Feedback pickers unless placed under the `Feedback` root hierarchy.

### 4. Unreal Engine 5.7+ Baseline

The plugin targets Unreal Engine 5.7+ C++ headers and asset tooling APIs. Backporting to older UE 5.x releases is not officially supported.

---

Need clarification before purchasing on Fab? Review our [Refund Policy](../../../support/refund-policy/) or reach out via the [Support Portal](../../../support/).
