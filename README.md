# CALL OF CRAFT

A mobile-first FPS project combining voxel-inspired visuals with tactical shooter gameplay.

## Project status

- Original Android APK received: `anbar-fps-v3.apk`
- The original build is the baseline and must be preserved.
- Mobile controls, graphics settings, and gameplay upgrades are planned.
- APK rebuilding and installation testing on a real Android device are required before publishing a release.

## Repository layout

```
CALL-OF-CRAFT/
├── README.md
├── original/
│   └── anbar-fps-v3.apk
├── game/
├── android/
└── .github/
    └── workflows/
```

## Build policy

Do not replace the original game or its Android manifest blindly. Keep the baseline intact, make changes on a separate development branch, and verify the APK package, manifest, signing schemes, and installation on a real Android device before calling a build a release.

## Planned mobile features

- Touch movement and camera controls
- Fire, aim, reload, jump, and slide buttons
- Adjustable camera sensitivity
- Low / Medium / High graphics presets
- Preserve the original maps, weapons, and existing gameplay
