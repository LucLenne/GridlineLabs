---
title: Universal Binding & Context Overrides
description: React to any Feedback.* tag across UI widgets, props, and actors without coupling gameplay code, and remap tags per character or zone.
plugin: feedback-system
section: Core Concepts
order: 5
updated: 2026-12-13
---

Triggering a row in a DataTable is only half of game feel. Often a HUD widget wants to pulse when damage happens, or an environmental prop needs to shake when an explosion tag fires nearby—without gameplay programmers adding direct widget references.

## Universal Tag Listening (`ListenForFeedbackTag`)

Use the async Blueprint node **`UAsyncAction_ListenForFeedback::ListenForFeedbackTag`** inside any Actor, UserWidget, or Level Blueprint:

- **`OnTriggered`**: Fires whenever the subscribed tag (or any child tag when `bMatchChildTags` is enabled) is triggered anywhere in the world.
- **`OnStopped`**: Fires when a looping instance or actor tied to that tag stops.
- **`OptionalFilterActor`**: Restrict notifications so a character's HUD only reacts to feedbacks targeting that specific pawn.

> **Important**: `ListenForFeedbackTag` binds cleanly inside UMG Widgets and Actors without creating hard dependency chains back into combat or movement components.

## Actor Context Overrides (`UFeedbackContextComponent`)

Attach **`UFeedbackContextComponent`** to characters, armor pickups, vehicles, or hazard volumes to customize reactions without changing caller code:

- **`TagOverrides`**: Remap incoming tags per actor. Example: an armored boss maps `Feedback.Combat.Hit` → `Feedback.Combat.Hit.ArmorMetal` while a shield buff is active.
- **`AdditionalContextTags`**: Broadcast contextual state tags alongside triggered events.
- **`SubscribedGlobalTags`**: Opt this actor into receiving specific global event callbacks (`OnFeedbackTriggered` / `OnFeedbackStopped` delegates).
- **`bSuppressAllFeedbacks`**: Instantly mute incoming feedbacks during invulnerability, respawn fade-ins, or cutscenes.

## Custom Spawned Blueprints (`IFeedbackActorInterface`)

When your DataTable specifies a `FeedbackActorClass`, implement **`IFeedbackActorInterface`** on that Blueprint to receive lifecycle events directly:

- `OnFeedbackTriggered(Tag, Params, ContextActor)`
- `OnFeedbackStopped(Tag)`

This pattern keeps complex Niagara beam attachments, custom timeline post-process blends, or multi-stage projectile echoes self-contained inside their own Blueprints while still being triggered from a single DataTable row.
