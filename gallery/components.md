# Components and states

![ZORA dark-mode component specimen board showing primary, secondary, loading, and disabled actions; selection and navigation; fields and focus; status messages; empty and offline states; and deletion confirmation](../docs/images/zora-components-dark.png)

This generated concept board uses the same aligned-card composition as the [product showcases](README.md). It illustrates ZORA's dark-mode grayscale treatment across normal and alternate states. It is a visual brief, not a runtime capture or an accessibility test result.

## Actions

A filled primary action leads each group; outlined secondary actions remain available without competing for attention. Loading keeps a named action visible alongside its spinner. Disabled appearance is shown separately. In implementation, preserve button width while loading, prevent duplicate submission, and explain unavailable actions when the reason matters.

## Fields and focus

Persistent labels identify email and password fields. A light outline illustrates focus; the invalid field pairs a glyph with an explicit correction. Implement the focus ring through the theme with a visible offset, associate hints and errors with their fields, and verify keyboard and screen-reader behavior.

## Selection and navigation

Filled selections, checkmarks, and switch position provide cues beyond tone. Navigation has both labels and icons. Expose selected and checked state through platform semantics, preserve focus when results change, and allow longer or translated labels.

## Status messages

Success, warning, information, and error share grayscale surfaces. Each message has a recognizable glyph and specific wording: Settings saved, Storage almost full, A new version is available, and Upload failed. Try again. Announce relevant changes accessibly and provide a working recovery action where needed.

## Empty states and recovery

An empty collection offers Add your first item. Offline recovery explains that saved work remains available and gives Retry and Open saved work as named actions. Preserve existing input and progress when recovery can reuse them.

## Destructive confirmation

The deletion specimen names the affected collection, states the consequence, and keeps Cancel beside Delete collection. A real dialog must support focus management, dismissal, and focus return, with confirmation proportionate to the impact.

Use the [component contracts](../references/components.md) for behavior and the [QA guide](../references/qa.md) for rendered verification. The [prompt record](../docs/images/PROMPTS.md) documents the visual generation process.
