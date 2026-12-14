---
title: Triggering & Looping API
description: Reference for UFeedbackBlueprintLibrary, hit detection helpers, AnimNotifies, and stateful looping handles in Blueprint & C++.
plugin: feedback-system
section: Core Concepts
order: 4
updated: 2026-12-13
---

All firing functions live in `UFeedbackBlueprintLibrary`, making them callable from any Actor, Widget, AnimInstance, Subsystem, or C++ module.

## One-Shot Triggers

| Function | Typical Use Case |
| :--- | :--- |
| `TriggerFeedback` | Full manual control via `FFeedbackParams` (Intensity, Location, Normal, TargetActor, Color). |
| `PlayFeedbackAtLocation` | Spawns world-space audio, particles, and nearby camera/haptic impact at coordinates. |
| `PlayFeedbackOnActor` | Attaches VFX, sound, and overlay flashes directly to a target Actor. |
| `PlayFeedbackFromHit` | Reads `FHitResult` directly to place VFX along `ImpactNormal`, project decals, and detect `PhysMaterial` for `SurfaceRedirects`. |
| `PlayUIFeedback` | Triggers non-spatial 2D UI sounds, DualSense ticks, and controller rumble without world distance culling. |

## C++ Example

Include `FeedbackBlueprintLibrary.h` and pass native `FGameplayTag` references:

```cpp
#include "FeedbackBlueprintLibrary.h"
#include "NativeGameplayTags.h"

void ACombatCharacter::HandleHitImpact(const FHitResult& HitResult, float DamageRatio)
{
	const float ClampedIntensity = FMath::Clamp(DamageRatio, 0.2f, 2.0f);
	UFeedbackBlueprintLibrary::PlayFeedbackFromHit(
		this,
		FeedbackTag_Combat_Hit,
		HitResult,
		ClampedIntensity
	);
}
```

## Looping Feedbacks

Continuous effects (charging weapons, sprint loops, poison aura, UI hold timers) return an active handle so you can modulate intensity live or stop cleanly:

- `StartLoopingFeedback` / `StartLoopingFeedbackOnActor`: Starts looping audio/VFX/overlay slots and returns a loop handle (`FFeedbackHandle`).
- `UpdateLoopingFeedback`: Feeds updated `Intensity`, `Color`, or world location into running Niagara and MetaSound graphs every tick without re-spawning assets.
- `StopLoopingFeedback`: Cleanly stops the active handle and fires `OnStop` triggers inside MetaSounds and `IFeedbackActorInterface::OnFeedbackStopped`.
- `StopFeedbackByTag` / `StopAllFeedbacksOnActor`: Bulk interruption for stun, death, or cutscene transitions.

## Animation Notifies

Feedback System includes two native AnimNotifies ready for Sequencer and Animation Montages:

- **`UAnimNotify_PlayFeedback`**: Plays a `Feedback.*` tag from an actor bone/socket. Enable **`bPerformSurfaceTrace`** on footstep notifies to automatically trace downward, extract the `PhysMaterial`, and apply `SurfaceRedirects`.
- **`UAnimNotifyState_LoopFeedback`**: Starts a looping feedback at `NotifyBegin`, updates it during active frames, and automatically stops it at `NotifyEnd` (including when montages are interrupted or blended out).
