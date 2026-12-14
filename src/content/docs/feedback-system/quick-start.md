---
title: Quick Start Guide
description: Create a Feedback DataTable, register your own Feedback.* GameplayTags, and trigger your first multi-sensory event in UE5.
plugin: feedback-system
section: Getting Started
order: 2
updated: 2026-12-13
---

Follow these four steps to integrate **Feedback System** into an existing Unreal Engine 5.9+ project.

## 1. Enable the Plugin

1. Open Unreal Editor and navigate to **Edit → Plugins**.
2. Search for **Feedback System** and enable it.
3. Restart the editor if prompted.

## 2. Create a Feedback DataTable

1. In the **Content Browser**, right-click inside your audio or data folder.
2. Choose **Feedback System → Feedback DataTable**.
3. Name your asset clearly by domain (for example, `DT_Feedback_UI` or `DT_Feedback_Combat`).

> Because Feedback DataTables are auto-discovered at runtime and auto-cooked during packaging, you can maintain as many separate DataTables per team or biome as you want with zero Project Settings boilerplate.

## 3. Add Your Own GameplayTags

The plugin intentionally defines only the empty `Feedback` root tag so every project controls its own taxonomy:

1. Open a row inside your `Feedback DataTable` and click the **Feedback Tag** dropdown.
2. Click `+` to add a new tag under `Feedback` (for example, `Feedback.Combat.LightHit` or `Feedback.UI.Click`).
3. Keep row names organized cleanly — the **Feedback System Hub** tool indexes rows by `FeedbackTag`, making duplicate detection instant across all DataTables.

## 4. Assign Slots & Fire From Anywhere

Populate whichever slots the event needs inside the DataTable row (`Sound`, `NiagaraSystem`, `CameraShake`, `ForceFeedback`, `FeedbackActorClass`, etc.), then call any static node from `UFeedbackBlueprintLibrary`:

- **Gameplay impacts**: `Play Feedback From Hit` (extracts world location, impact normal, and `PhysMaterial` surface automatically)
- **3D world events**: `Play Feedback at Location` or `Play Feedback on Actor`
- **2D / UI events**: `Play UI Feedback`
- **Montages**: Add `UAnimNotify_PlayFeedback` or `UAnimNotifyState_LoopFeedback` directly onto your animation timeline

## Testing in One Click

Open **Tools → Feedback System Hub** to inspect every row across all Feedback DataTables, check for red `DUPLICATE` tag warnings, and click **Trigger** (or **Loop / Stop** in PIE) to preview your changes immediately.

Want to see every feature working side-by-side? Explore the built-in [Interactive Demo Showcase](../demo-showcase/) (`L_FeedbackShowcase`).
