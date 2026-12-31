# CALL OF CRAFT — Baseline Audit

Audit date: 2026-12-31
Audited ref: `main` at `0ab404963543dcf045f1a2d4b2d56cec24e29288`
Protected baseline branch: `baseline-preserved`
Active development branch: `development`

## Preservation policy

- The current playable source is retained unchanged on `baseline-preserved`.
- All new work is additive and is made on `development`; do not replace the baseline with a stripped-down prototype.
- Existing maps, four weapon definitions, soldier/enemy systems, touch controls, wave loop, score/health/ammo, and weapon models must remain available unless a specific change is approved.
- Do not call a feature complete until its behavior has been tested.

## Repository inventory (complete recursive tree at audit time)

| Path | Purpose | Status |
|---|---|---|
| `README.md` | Project overview and preservation/build policy | Present |
| `index.html` | Redirects GitHub Pages root to `game/` | Present |
| `game/index.html` | Entire current game: markup, styles, Three.js scene, maps, weapons, AI, controls, HUD and render loop | Present |
| `game/three.min.js` | Vendored Three.js r128 runtime, loaded locally | Present |

The recursive Git tree reported exactly these four files (no truncation). The README mentions `original/anbar-fps-v3.apk`, `android/`, and `.github/workflows/`, but none of those paths currently exist in the repository. The original APK is therefore not presently preserved as a repository file; its recovered HTML game source is what is currently in `game/index.html`.

## Existing gameplay found in source

### Maps and world
- Two selectable maps: warehouse (`load(0)`) and forest (`load(1)`).
- Procedurally assembled ground, perimeter walls, crates/metal cover, rocks, trees and grass.
- Simple axis-aligned solid collision rectangles for selected obstacles.

### Player and controls
- First-person camera with pointer/touch look.
- Touch joystick-style movement, fire, reload, jump, slide and weapon-switch controls.
- Movement collision checks against the `solid` list.
- Jump vertical velocity, slide duration and lowered camera height.
- Camera pitch clamped to a limited range.

### Weapons
Four existing weapons in `W`: assault rifle (کلاش), SMG (مسلسل), shotgun (شاتگان), and sniper (تک‌تیرانداز).
Each has magazine size, fire interval, damage, pellet count, spread, reload duration, recoil and weapon length; sniper has zoom.
Procedural first-person weapon meshes are built from Three.js geometry.

### Combat, HUD and progression
- Raycast hits against world objects and enemies.
- Head hit multiplier based on head mesh userData.
- Ammo/reload, firing cooldown, muzzle flash, simple synthesized gun sound, recoil and hit marker.
- Health, score, wave and ally/enemy counts in HUD.
- Three allies are spawned; enemy count increases by wave; next wave starts when enemies are cleared.
- Death returns to the menu.

### AI
- Enemy and ally soldiers are procedural meshes.
- Basic target selection, line-of-sight ray checks, movement/strafe and timed attacks.
- AI damage and kill handling.

### Rendering
- Three.js r128, WebGLRenderer, fog, hemisphere and directional light, shadows, procedural canvas textures, ACES tone mapping and an FPS counter.
- Three.js is now bundled locally at `game/three.min.js`; game page references that local file rather than a remote CDN.

## Known limitations observed in the source (not yet fixed)

- No third-person camera mode.
- No prone/crouch state; slide is the only low-profile movement.
- No desktop WASD/mouse-lock input layer.
- Aim/ADS is only an automatic FOV zoom while firing the sniper; no separate aim control.
- No armor, attachments, weapon progression or loadout persistence.
- Only four weapons; grenade, LMG and pistol are absent.
- No true multiplayer/network transport, matchmaking or server authority.
- No Battle Royale or distinct TDM/FFA mode selection.
- Buildings are simple cover geometry; there is no interior/door traversal system.
- AI is basic pursuit/strafe and line-of-sight shooting, not cover-based squad tactics.
- No dedicated graphics-quality settings UI or device-specific preset system.
- Current source is a single large HTML script; a later refactor must preserve behavior and be done in small verified steps.

## Validation status

- Repository tree and all four existing files were inspected.
- Three.js local asset and local script reference were verified in GitHub.
- Branches `baseline-preserved` and `development` were created from the audited main commit.
- No browser/device gameplay test has been performed as part of this audit. Do not claim runtime validation or APK build success.

## Upgrade sequence

1. Add automated static checks and runtime error reporting without removing existing game systems.
2. Stabilize the existing map start, touch controls, combat, reload, weapon switching, waves and AI on mobile.
3. Add desktop controls and configurable sensitivity.
4. Add aim/ADS, third-person camera, crouch/prone and sprint as additive player states.
5. Add armor and additional weapon classes while keeping the four original weapons selectable.
6. Improve AI cover selection, navigation and squad behaviors.
7. Add mode selection and offline practice variants; label network multiplayer as unavailable until a backend exists.
8. Add settings/loadout/profile UI only when each control has a working behavior and saved state.
9. Build Android packaging only after the original APK/manifest/package identity and signing constraints are confirmed.
