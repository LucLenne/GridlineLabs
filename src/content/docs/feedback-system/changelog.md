---
title: Release Notes & Changelog
description: Version history, architecture milestones, and hotfixes for Feedback System by Gridline Labs.
plugin: feedback-system
section: Reference
order: 9
updated: 2026-12-13
---

All notable versions and feature milestones for **Feedback System** are tracked here.

## Version 1.0.0 — Initial Fab Release

**Target Engine:** Unreal Engine 5.7+

### Core Runtime Architecture

- Added **Feedback Subsystem** (`UWorldSubsystem` / Engine auto-discovery) loading all `Feedback DataTable` assets automatically at startup and ensuring cook inclusion (`OnModifyCook`).
- Added **`FFeedbackTableRow`** with 10+ decoupled soft-referenced (`TSoftObjectPtr`) slots: `Sound`, `NiagaraSystem`, `FeedbackActorClass`, `ForceFeedback`, `HapticEffect` (Left + Right hand), `DeviceProperties` (DualSense triggers & LEDs), `CameraShake`, `CameraLensEffect`, `DecalMaterial`, and `MeshOverlayMaterial`.
- Added **Surface & Composition Routing**: `SurfaceRedirects` (`EPhysicalSurface` → child tag lookup), parent tag fallback (`bAllowParentTagFallback`), `StopFeedbackTags`, `AlsoTriggerTags` (cycle-guarded, max depth 4), and `bGlobalCameraAndHaptics`.
- Added **`UFeedbackBlueprintLibrary`** covering one-shots (`TriggerFeedback`, `PlayFeedbackAtLocation`, `PlayFeedbackOnActor`, `PlayFeedbackFromHit`, `PlayUIFeedback`) and looping handles (`StartLoopingFeedback`, `StartLoopingFeedbackOnActor`, `UpdateLoopingFeedback`, `StopLoopingFeedback`, `StopFeedbackByTag`, `StopAllFeedbacksOnActor`).
- Added native animation integration via **`UAnimNotify_PlayFeedback`** (with `bPerformSurfaceTrace`) and **`UAnimNotifyState_LoopFeedback`**.
- Added universal observer pattern via **`UAsyncAction_ListenForFeedback::ListenForFeedbackTag`** and per-actor overrides via **`UFeedbackContextComponent`** and **`IFeedbackActorInterface`**.
- Added **`UFeedbackDeveloperSettings`** (`Project Settings → Plugins → Feedback System`) with anti-spam cooldown, distance culling, default decal sizes, and overlay duration controls.

### Editor & Debugging Tooling

- Registered clean `Feedback` root GameplayTag filter (`Categories = "Feedback"`), hiding unrelated engine GameplayTags in feedback pickers.
- Added **`Feedback System Hub`** (`Tools → Feedback System Hub`) for searching all DataTables, spotting `DUPLICATE` tag conflicts, viewing active slot pills, and jumping directly to source DataTables.
- Added DataTable toolbar buttons (**Feedback Hub** and **PIE Debug**) and runtime `Feedback.Debug` live screen overlay.
