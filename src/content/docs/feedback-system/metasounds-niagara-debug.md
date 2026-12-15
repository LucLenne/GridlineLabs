---
title: MetaSounds, Niagara, Hub & Debugging
description: Automatic parameter contracts for MetaSounds and Niagara, Feedback System Hub tooling, live HUD debugging, and Project Settings tuning.
plugin: feedback-system
section: Pipeline & Tooling
order: 7
updated: 2026-12-13
---

Because **Feedback System** follows *"The Feedback triggers — the Asset configures"*, parameter contracts between the subsystem and your audio/VFX graphs are completely automatic.

## MetaSound Parameter Contract

When a `MetaSound` is assigned to the `Sound` slot in `FFeedbackTableRow`, the plugin automatically pushes the following named inputs if present in your MetaSound graph:

| Input Name | Type | Description |
| :--- | :--- | :--- |
| `FeedbackTag` | `FName` / `String` | Full string name of the resolved `FeedbackTag`. |
| `Surface` | `FName` | Name of the impacted `EPhysicalSurface`. |
| `SurfaceType` | `int32` | Integer enum index of `EPhysicalSurface` (useful for Wave Player switches). |
| `Intensity` | `float` | Incoming intensity scalar passed at trigger time or live loop update. |
| `OnStop` | `Trigger` | Trigger input executed automatically when a looping feedback stops. |

## Niagara Parameter Contract

When a `UNiagaraSystem` is spawned or updated by the plugin, exposed User Parameters receive automatic values when declared on your emitter:

| User Parameter | Type | Description |
| :--- | :--- | :--- |
| `User.Intensity` | `float` | Scales spawn rate, sprite size, or velocity inside your Niagara graph. |
| `User.Color` | `FLinearColor` | Optional color tint passed in `FFeedbackParams`. |
| `User.Normal` | `FVector` | Normalized surface normal from hits or explicit call parameters. |

## Feedback System Hub (`Tools → Feedback System Hub`)

Open the dedicated editor window via **Tools → Feedback System Hub** (or click the **Feedback Hub** button right inside any Feedback DataTable toolbar):

- **Unified Row Browser**: Displays every row across all auto-discovered `Feedback DataTable` assets in one searchable table.
- **Duplicate Tag Detection**: Highlights conflicting `FeedbackTag` keys across multiple tables with a bright `DUPLICATE` badge so audio/VFX teams never fight silent overrides.
- **Color-Coded Slot Pills & Clickable Inheritance**: Instantly see which local slots (`Audio`, `Niagara`, `Actor`, `Rumble`, `Shake`, `Decal`, `Overlay`) are wired per row, plus semi-transparent **`<Slot> ↑`** pills for assets inherited from parent GameplayTags—click any inherited pill to jump straight into the parent asset.
- **Direct Table Navigation**: Click **Open** on any row to open its owning DataTable asset, or toggle **PIE Debug Overlay** directly from the Hub toolbar.

## Live Viewport Overlay (`Feedback.Debug`)

Debug complex interactions live during gameplay without adding `Print String` nodes:

- Run console command `Feedback.Debug 1` (or call `SetFeedbackDebugOverlayEnabled(true)` in Blueprint).
- Also visible from the DataTable editor toolbar via **PIE Debug**.
- Displays real-time triggered tags, resolved surface redirects, active loops, throttled anti-spam events, and registered `ListenForFeedbackTag` counts.

## Project Settings (`Project Settings → Plugins → Feedback System`)

Tune global safety and falloff defaults in `UFeedbackDeveloperSettings`:

| Setting | Default | Purpose |
| :--- | :--- | :--- |
| `bEnableFeedbackSystem` | `true` | Global master switch for fast profiling comparisons. |
| `bAllowParentTagFallback` | `true` | Walks up parent GameplayTags (e.g., `Feedback.Combat.Sword.Crit` → `Feedback.Combat.Sword`) if no exact row exists. |
| `AntiSpamMinIntervalSeconds` | `0.03s` | Prevents frame-burst audio/haptic clipping on overlapping hits. |
| `DefaultMaxCullDistance` | `6000.0` | Distance threshold beyond which world events are culled cleanly. |
| `DefaultOneShotOverlayDuration` | `0.12s` | Duration for brief `MeshOverlayMaterial` hit-flashes on one-shot triggers. |
| `DefaultDecalSize` | `(32, 64, 64)` | Default surface decal projection box size. |
| `DefaultDecalLifeSpan` | `8.0s` | Lifetime before projected decals fade and destroy. |
| `GlobalCameraAndHapticsRadius` | `3000.0` | Reach for `bGlobalCameraAndHaptics` events. |
