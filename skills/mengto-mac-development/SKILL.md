---
name: mengto-mac-development
description: MengTo mac-development skills. Native Mac app development workflows. 3 upstream skills. Read the matching reference before starting.
---

# MengTo mac-development

Upstream: https://github.com/MengTo/Skills/tree/main/agent-skills/mac-development  
Synced from: `f83641b8d988b3fb63e20365fd3d47d9cb29dbb7`

Read only the skill that matches the task. Do not load every reference.

| Skill | Use for | Read |
| --- | --- | --- |
| `3d-realism-with-dream-loop` | Raise a three.js scene toward a realism target with a scored loop, the way Andon's 3D home was pushed toward "8 out of 10 in terms of quality and realism". Covers a scorecard out of 10 per part, a target picture per part, rounds with before and after screenshots and a written verdict, one part changed per round, fresh blind judges and paired A/B judging, real assets where code-built ones stall (Blender-built GLBs, CC0 Poly Haven scans, skies and plants), idle progressive refinement so the still view is beautiful and motion stays cheap, a frame budget with 0 frames when idle, and an honest stop when the scores plateau. Built around Dream Loop by Anshu Chimala. Use when someone asks to make a three.js or WebGL scene more realistic, "get everything to 8 out of 10", "improve every part until 8/10", to score or judge 3D views, to run a dream loop on a scene, or to compare two builds of a model. | [SKILL.md](reference/3d-realism-with-dream-loop/SKILL.md) |
| `build-mac-app-with-threejs` | Build a native SwiftUI Mac app that hosts a three.js scene in a WKWebView, the way Andon (a Mac smart-home app that shows the whole home as a live 3D model) was built with Claude Code. Covers the Swift package layout (core library, app target, probe tool, tests), bundling the web engine and serving it through a custom URL scheme, a JSON bridge in both directions with a written contract, a demo dataset so the engine runs with no app and no devices, state that flows one way, rendering nothing when idle, building the .app with a script, swift test plus a headless browser check, and reusing the same engine on a website. Use when someone wants a Mac app with a 3D view, three.js or WebGL inside SwiftUI, a WKWebView bridge, "turn my web 3D scene into a Mac app", or a native shell around a web engine. | [SKILL.md](reference/build-mac-app-with-threejs/SKILL.md) |
| `reverse-engineer-devices-and-apps` | Find out how a real device or app talks before writing an integration for it, the way Andon wired a HomePod mini over AirPlay (pyatv in a small helper process) and a Philips Hue bridge (mDNS discovery, link-button pairing, a pinned certificate checked against Philips' root certificates, which were found with REA). Covers observing first, preferring documented and open-source paths, a tiny probe before any app code, a helper-process boundary, simulated devices behind the same interface, recorded replies for tests, confirming every command, what to verify on real hardware, and the legal and ethical line. Use when someone wants to control a smart-home device, speaker, light or appliance from their own app, asks "how does this device's app talk to it", wants to reverse engineer a protocol or integrate a device with no public API, or wants to read how a desktop app talks to its hardware. | [SKILL.md](reference/reverse-engineer-devices-and-apps/SKILL.md) |

Upstream scripts, demos and assets are omitted. If a skill needs one, open its upstream folder.
