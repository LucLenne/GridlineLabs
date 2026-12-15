---
title: Interactive Demo Showcase
description: How to open L_DemoFeedbackSystem inside the plugin Content folder, test all 5 interactive stations in PIE, and inspect DT_Feedback_Demo.
plugin: feedback-system
section: Getting Started
order: 3
updated: 2026-12-15
---

**Feedback System** ships with a self-contained, zero-third-party-asset showcase level (**`L_DemoFeedbackSystem`**) designed so you can test every core workflow in Play-In-Editor (PIE) within seconds.

## 1. Locating the Demo Content

Because the demo assets live inside the plugin's own `Content` folder (`Plugins/FeedbackSystem/Content/Demo/`), make sure plugin content is visible in Unreal Editor:

1. Open the **Content Browser** (or **Content Drawer**).
2. Click **Settings** (top-right gear icon) and enable **Show Plugin Content**.
3. Navigate to **`Plugins → Feedback System Content → Demo`**.
4. Open **`L_DemoFeedbackSystem`** and inspect **`DT_Feedback_Demo`**.

> **Opening in a Blank Project:** When testing inside a brand-new UE 5.7+ project, make sure **`PhysicalSurfaces`** in *Project Settings → Physics* defines `SurfaceType1 = Wood`, `SurfaceType2 = Metal`, and `SurfaceType3 = Glass`, and that `Feedback.Demo.*` GameplayTags are registered in *Project Settings → Gameplay Tags* (already configured if you inspect the included sample config).

## 2. Demo Controls (PIE)

Press **Play (PIE)** inside `L_DemoFeedbackSystem`. The level uses `BP_DemoGameMode`, `BP_DemoCharacter`, and `BP_DemoPlayerController`:

| Input | Action |
| :--- | :--- |
| **`WASD`** + **Mouse** | Move and look around the showcase gym |
| **`Left Mouse Button`** | Camera line-trace interaction (Stations 1, 2, and 4) |
| **Walk onto Pad** | Overlap trigger for continuous loop testing (Station 3) |
| **`Tab`** | Toggle mouse cursor (`Game and UI` / `Game Only`) to click Station 5 HUD buttons |
| **`Right Mouse Button`** | Toggle **`Feedback.Debug`** live viewport overlay (`SetFeedbackDebugOverlayEnabled`) |

## 3. Walkthrough of the 5 Interactive Stations

### Station 1 — One-Shot Multi-Sensory (`BP_Button`)
- **Tag Fired:** `Feedback.Demo.Pulse` via `PlayFeedbackAtLocation`
- **What It Demonstrates:** A single Blueprint call dispatches five synchronized outputs defined in `DT_Feedback_Demo`: UI/Impact audio (`confirmation_001`), a Niagara particle burst (`NS_Demo_Burst`), Camera Shake (`CS_Demo_Impact`), controller rumble (`FFE_Demo_Rumble`), and a surface decal (`M_Decal_Impact`).

### Station 2 — Physical Surface Redirects (`BP_SurfaceTarget`)
- **Tag Fired:** `Feedback.Demo.Hit` via `PlayFeedbackFromHit`
- **What It Demonstrates:** Three panels assign `PM_Wood`, `PM_Metal`, and `PM_Glass` physical materials. Clicking any panel fires the **exact same tag** (`Feedback.Demo.Hit`) with **zero `Switch on SurfaceType` nodes** in Blueprint—`SurfaceRedirects` inside `DT_Feedback_Demo` automatically resolves `Feedback.Demo.Hit.Wood`, `Feedback.Demo.Hit.Metal` (with `M_Overlay_Flash`), or `Feedback.Demo.Hit.Glass`.

### Station 3 — Looping & Live Parameter Updates (`BP_ChargePad`)
- **Tag Fired:** `Feedback.Demo.Charge` via `StartLoopingFeedbackOnActor` / `UpdateLoopingFeedback` / `StopLoopingFeedback`
- **What It Demonstrates:** Stepping onto the pad starts a persistent loop handle and ramps `Intensity` continuously from `0.0` to `1.0`. The plugin feeds `Intensity` live into `MS_ChargeLoop` (MetaSound oscillator frequency + filter) and `NS_Demo_ChargeLoop` (`User.Intensity`), plus applies `M_Overlay_Flash`. Stepping off invokes `StopLoopingFeedback`, triggering `OnStop` cleanly inside the MetaSound.

### Station 4 — Per-Actor Context Overrides (`BP_ContextTarget`)
- **Tag Fired:** `Feedback.Demo.Hit.Wood` via `PlayFeedbackFromHit`
- **What It Demonstrates:** Two identical targets receive the exact same hit tag from the player controller. The default target plays Wood; the armored target carries a **`UFeedbackContextComponent`** whose `TagOverrides` map automatically remaps `Feedback.Demo.Hit.Wood` → `Feedback.Demo.Hit.Metal` with zero changes to attacker logic.

### Station 5 — Universal Passive UI Listener (`WBP_FeedbackDemoHUD`)
- **Tags Monitored:** `Feedback` (`bMatchChildTags = true`) via `ListenForFeedbackTag`, plus `PlayUIFeedback` (`Feedback.Demo.UI.Click`)
- **What It Demonstrates:** The corner HUD widget displays the latest triggered tag and flashes its border whenever any station fires—holding **zero references** to any station Blueprint. Press **`Tab`** to unlock your mouse cursor and click **Test UI Feedback** to trigger 2D UI sound and controller haptics.

## 4. Inspecting Rows From Feedback System Hub

You can inspect and audit every row inside `DT_Feedback_Demo` directly from **Tools → Feedback System Hub**:

1. Search `Feedback.Demo` in the Hub filter bar.
2. Inspect the color-coded slot badges (`Audio`, `Niagara`, `Shake`, `Rumble`, `Decal`, `Overlay`, `Surfaces`, and inherited `Shake ↑` badges) and confirm zero `DUPLICATE` tag warnings.
3. Click **Open** on any row to jump directly to its source DataTable (`DT_Feedback_Demo`), **Usages** to find Blueprint/asset references, or toggle **PIE Debug Overlay** (or press **Right Mouse Button** in PIE) to monitor events live in the viewport.

![Feedback System Hub displaying DT_Feedback_Demo rows, slot badges, and inherited Shake ↑ indicators](/GridlineLabs/images/plugins/feedback-system/hub-overview.jpg)
