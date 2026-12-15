---
title: DataTable Reference (FFeedbackTableRow)
description: Complete breakdown of every sensory output slot, actor spawner, routing override, and safety control inside FFeedbackTableRow.
plugin: feedback-system
section: Core Concepts
order: 4
updated: 2026-12-15
---

Each row inside a **Feedback DataTable** represents one complete multi-sensory response (`FFeedbackTableRow`) bound to a `FeedbackTag`. Every asset pointer uses `TSoftObjectPtr` to avoid forcing giant hard-reference load chains into memory at startup.

## Identity & Routing

| Property | Type | Purpose |
| :--- | :--- | :--- |
| `FeedbackTag` | `FGameplayTag` | Primary key (filtered under `Feedback.*`). Multiple tables are scanned automatically. |
| `SurfaceRedirects` | `TMap<EPhysicalSurface, FGameplayTag>` | Optional surface routing table (e.g., `Wood` → `Feedback.Impact.Wood`, `Metal` → `Feedback.Impact.Metal`). Any slot left as `None`/empty on the redirected child row automatically inherits from the parent row. |
| `AlsoTriggerTags` | `FGameplayTagContainer` | Secondary tags fired alongside this row (cycle-safe, max recursion depth 4). |
| `StopFeedbackTags` | `FGameplayTagContainer` | Active looping feedbacks or spawned actors to stop before triggering this row. |
| `bGlobalCameraAndHaptics` | `bool` | Sends camera shake and controller haptics to all local players within `GlobalCameraAndHapticsRadius`. |
| `bInheritFromParentTags` | `bool` | Enabled by default: any empty (`None`) asset slot on a child tag (e.g., `Feedback.Combat.Hit.Boss`) or redirected surface row inherits automatically from its parent tag row (`Feedback.Combat.Hit`) without leaking routing rules (`SurfaceRedirects`, `AlsoTriggerTags`, `StopFeedbackTags`). Empty slots inheriting from a parent render an inline **`↑ Inherited`** indicator inside the DataTable Row Editor with **`Open Asset`**, **`Browse`**, and **`Parent Table`** jump buttons. |

![FFeedbackTableRow Details Customization in Unreal DataTable Editor](/GridlineLabs/images/plugins/feedback-system/datatable-row-editor.png)

## Built-in Sensory Slots

### Audio & Particles

- **`Sound` (`USoundBase`)**: Plays a SoundCue or MetaSound. For rich interactive audio, see [MetaSounds, Niagara & Debugging](../metasounds-niagara-debug/) for automatic parameter injection (`FeedbackTag`, `Surface`, `SurfaceType`, `Intensity`, and `OnStop`).
- **`NiagaraSystem` (`UNiagaraSystem`)**: Spawns one-shot or attached looping particles at the impact/actor transform with automatic `User.Intensity`, `User.Color`, and `User.Normal` parameter forwarding.

### Custom Blueprint Spawner

- **`FeedbackActorClass` (`TSubclassOf<AActor>`)**: Spawns your own Blueprint at the event transform. If the spawned Blueprint implements `IFeedbackActorInterface`, it receives `OnFeedbackTriggered` and `OnFeedbackStopped` lifecycle callbacks automatically. Ideal for custom decals, timeline-driven meshes, or bespoke Niagara behaviors positioned cleanly in the Blueprint viewport.

### Tactile & Controller Hardware

- **`ForceFeedback` (`UForceFeedbackEffect`)**: Standard controller rumble asset.
- **`HapticEffect` (`UHapticFeedbackEffect_Base`)**: Trigger/controller haptic curves routed to both Left and Right hands.
- **`DeviceProperties` (`TArray<TSubclassOf<UInputDeviceProperty>>`)**: PS5 DualSense adaptive trigger resistance, lightbar LED color, and platform-specific input device properties.

### Camera & Visual Overlays

- **`CameraShake` (`TSubclassOf<UCameraShakeBase>`)**: Scaled dynamically by incoming feedback `Intensity` and spatial falloff.
- **`CameraLensEffect` (`TSubclassOf<AActor>`)**: Spawns camera lens effects implementing `ICameraLensEffectInterface` (blood splatter, speed lines, lens frost).
- **`DecalMaterial` (`UMaterialInterface`)**: Projects aligned surface decals at hit locations (`DefaultDecalSize`, `DefaultDecalLifeSpan`).
- **`MeshOverlayMaterial` (`UMaterialInterface`)**: Applies brief hit-flash or status highlight materials to target skeletal/static meshes (`DefaultOneShotOverlayDuration` for one-shots, persistent until stopped for loops).

## Parent Tag Inheritance and Asset Provenance

To eliminate repetitive asset wiring in large DataTables, empty (`None`) asset slots automatically inherit from parent GameplayTags (as well as parent `SurfaceRedirects` rows) when **`bInheritFromParentTags`** is enabled (`true` by default).

### Example: Combat Specialization Without Duplication

| Tag | Configured Locally | Automatically Inherited |
| :--- | :--- | :--- |
| `Feedback.Combat.Hit` | `Sound = SFX_HitBase`, `CameraShake = CS_Light` | — |
| `Feedback.Combat.Hit.Boss` | `ForceFeedback = FFE_Heavy`, `CameraShake = CS_Boss` | `Sound = SFX_HitBase` *(from `Feedback.Combat.Hit`)* |
| `Feedback.Combat.Hit.Ghost` | `Sound = SFX_EtherealHit`, `bInheritFromParentTags = false` | *None — opt-out barrier stops `CameraShake` from leaking* |

### Strict Inheritance Rules & Safeguards

1. **Asset Slots Only (Zero Hidden Routing Side Effects)**: Only the 10 sensory asset slots inherit (`Sound`, `NiagaraSystem`, `FeedbackActorClass`, `ForceFeedback`, `HapticEffect`, `DeviceProperties`, `CameraShake`, `CameraLensEffect`, `DecalMaterial`, `MeshOverlayMaterial`). Routing rules (`SurfaceRedirects`, `StopFeedbackTags`, `AlsoTriggerTags`, `bGlobalCameraAndHaptics`) stay strictly local to each row so a child tag never triggers unexpected side chains.
2. **Deterministic Priority Order**: **Exact Child Row → Parent GameplayTag Hierarchy → Redirect Parent (`SurfaceRedirects`)**.
3. **One-Checkbox Opt-Out (`bInheritFromParentTags`)**: Unchecking **`Inherit Empty Slots From Parent Tags`** makes that row 100% standalone and acts as a barrier so ancestor slots do not pass through it to deeper children.

### Studio Jump Tooling in Editor & Hub

- **DataTable Row Editor (`↑ Inherited`)**: Whenever an empty slot on the currently selected row inherits an asset from a parent tag, an inline **`↑ Inherited`** bar appears right underneath it displaying the inherited asset name, parent tag `(from Feedback.Combat.Hit)`, and three 1-click navigation buttons:
  - **`Open Asset`**: Opens the parent Sound, Niagara, Material, or Blueprint directly in its editor.
  - **`Browse`**: Syncs the Content Browser directly to the inherited parent asset.
  - **`Parent Table`**: Opens the DataTable asset that owns the parent row.
- **Feedback System Hub (`<Slot> ↑` Pills)**: Inherited slots render as semi-transparent **`Audio ↑`**, **`Shake ↑`** pills next to local slots—click any inherited pill in the Hub to jump straight into the parent asset.

![Inherited Shake ↑ badges and Open/Usages buttons in Feedback System Hub](/GridlineLabs/images/plugins/feedback-system/hub-inheritance-usages.png)
