# CALL OF CRAFT — Android LAN build

This Android wrapper packages the game assets locally and embeds a small WebSocket relay server for hotspot matches.

## Build
The GitHub Actions workflow `.github/workflows/android-apk.yml` builds a debug APK on pushes that touch `android/**` or `game/**`. Download the `call-of-craft-android-debug` artifact from the workflow run.

## Intended LAN flow
1. Install the same APK on each Android phone.
2. Turn on the hotspot on the host phone.
3. Connect every other phone to that hotspot (mobile data/internet is not needed).
4. On the host, open Multiplayer and choose **ساخت اتاق روی این گوشی**.
5. Share the IP address shown by the host.
6. On each other phone, enter that IP and choose **ورود به اتاق دوست**.

The embedded relay listens on TCP port 8765 and accepts up to eight connected clients.

## Current status
The APK packaging and JavaScript syntax have been checked by CI/static inspection. A real multi-device hotspot test has not yet been performed. Treat LAN play as an early implementation until it has been tested on physical phones.
