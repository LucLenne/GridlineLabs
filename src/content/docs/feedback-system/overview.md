---
title: Overview & Architecture
description: How Feedback System decouples Unreal Engine 5 gameplay code from MetaSounds, Niagara VFX, haptics, camera shakes, and custom Blueprints.
plugin: feedback-system
section: Getting Started
order: 1
updated: 2026-12-13
---

**Feedback System** is a lightweight, DataTable-driven Unreal Engine 5.7+ routing plugin built around a simple production rule:

> **The Feedback triggers — the Asset configures.**

Instead of scattering audio, Niagara, camera shake, and controller vibration calls across dozens of Blueprints and C++ gameplay classes, your gameplay layer fires a single `GameplayTag` (for example, `Feedback.Combat.SwordHit` or `Feedback.UI.Confirm`). The plugin resolves that tag across your project's Feedback DataTables and dispatches every configured sensory slot automatically.

## Core Design Principles

1. **Zero redundant tuning inside DataTables**: You will not find volume multipliers, fade curves, or scale vectors cluttering `FFeedbackTableRow`. Timing, attenuation, particle scale, and shake curves belong inside your MetaSounds, Niagara systems, Camera Shakes, and Blueprints.
2. **Zero-config DataTable discovery**: Split feedbacks across multiple DataTables (`DT_Feedback_UI`, `DT_Feedback_Combat`, `DT_Feedback_World`) without touching `Project Settings`. Every `Feedback DataTable` asset is discovered automatically at runtime and registered for packaging during cook (`OnModifyCook`).
3. **Clean Tag Picker Hygiene**: Only the `Feedback` root category is registered by the plugin. DataTable and Blueprint pickers filter to `Feedback.*` (`Categories = "Feedback"`), hiding unrelated engine tags such as `EnhancedInput`, `Niagara`, or `Test`.
4. **Cascading Parent Tag Inheritance**: Leave empty (`None`) slots on specialized child tags (`Feedback.Combat.Hit.Boss`) or `SurfaceRedirects` rows to inherit base sounds, VFX, or shakes from parent tags automatically (`bInheritFromParentTags`)—complete with 1-click **Open Asset**, **Browse**, and **Parent Table** provenance buttons in the [DataTable Reference](../datatable-reference/#parent-tag-inheritance-and-asset-provenance).
5. **Universal Listener Pattern**: Widgets, Level Blueprints, Props, and Ambient Managers can subscribe to any tag via `ListenForFeedbackTag` without touching gameplay scripts.

## Architecture Flow

1. **Trigger**: Gameplay code, C++, Blueprint, or an `AnimNotify` calls `UFeedbackBlueprintLibrary` (`TriggerFeedback`, `PlayFeedbackFromHit`, `PlayUIFeedback`, etc.).
2. **Context & Surface Resolution**: If a target actor owns a `UFeedbackContextComponent`, active `TagOverrides` remap the tag cleanly. For surface impacts, `SurfaceRedirects` routes hits based on `EPhysicalSurface`.
3. **Async Soft Reference Load**: All slots in `FFeedbackTableRow` use `TSoftObjectPtr` assets loaded asynchronously via `StreamableManager`.
4. **Multi-Slot Dispatch & Chaining**: Sounds, Niagara emitters, Spawned Actors, Force Feedback, Haptics, DualSense Device Properties, Camera Shakes, Lens Effects, Decals, Mesh Overlays, and cycle-safe `AlsoTriggerTags` execute together.

## Next Steps

- Follow the [Quick Start Guide](../quick-start/) to create your first DataTable and trigger a feedback in under five minutes.
- Review [Specifications & Limitations](../limitations/) before integrating into multiplayer or custom-audio pipelines.
