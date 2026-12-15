---
title: DataTable Reference (FFeedbackTableRow)
description: Complete breakdown of every sensory output slot, actor spawner, routing override, and safety control inside FFeedbackTableRow.
plugin: feedback-system
section: Core Concepts
order: 4
updated: 2026-12-13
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
