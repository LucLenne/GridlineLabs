---
title: Introducing Feedback System 1.0 for Unreal Engine 5
description: Gridline Labs launches Feedback System 1.0 — a DataTable and GameplayTag router designed to separate gameplay logic from audio, VFX, haptics, and camera feel.
date: 2026-12-13
category: Release
plugin: feedback-system
readTime: 3 min read
featured: true
---

We are launching **Gridline Labs** alongside our first Unreal Engine 5 plugin: **Feedback System 1.0**.

Over years of Unreal Engine production work across fast-paced prototypes and multi-month vertical slices, one recurring bottleneck kept slowing teams down: every time combat, UI, or interaction code needed polish, developers had to touch Blueprints or C++ headers just to tweak a MetaSound trigger, swap a Niagara particle, or wire controller rumble.

## Built Around One Rule: "The Feedback Triggers — The Asset Configures"

Rather than packing DataTables with fragile rotation offsets, sound volume sliders, or particle scale multipliers, **Feedback System 1.0** keeps DataTable rows intentionally minimal:

- **Gameplay code stays simple**: Fire `Feedback.Combat.SwordHit` once via `PlayFeedbackFromHit` or `UAnimNotify_PlayFeedback`.
- **Zero-config DataTables**: Create `DT_Feedback_UI`, `DT_Feedback_Combat`, or biome-specific DataTables anywhere in Content Browser—no Project Settings list to maintain or forget before packaging.
- **Full sensory routing in one place**: Attach MetaSounds (receiving `FeedbackTag`, `Surface`, `Intensity`, `OnStop`), Niagara emitters (`User.Intensity`, `User.Color`, `User.Normal`), DualSense Device Properties, Camera Shakes, Decals, Mesh Overlays, or custom Blueprints implementing `IFeedbackActorInterface`.
- **Instant visibility**: Audit every tag across your project in **Tools → Feedback System Hub**, flag duplicate keys automatically, and toggle `Feedback.Debug 1` in-viewport.

## Explore Further

- Visit the [Feedback System Product Portal](../../plugins/feedback-system/) for pricing tiers and technical highlights.
- Read the [Quick Start Guide](../../docs/feedback-system/quick-start/) and [Specifications & Limitations](../../docs/feedback-system/limitations/) before integrating into your project.
