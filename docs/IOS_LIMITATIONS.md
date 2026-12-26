# iOS limitations

Read this before promising a feature. Items marked *verify* must be confirmed on a device
in the phase that uses them.

| Wanted | What iOS allows a third-party app |
| --- | --- |
| Battery percentage | Yes, through `UIDevice` / `expo-battery`. Since iOS 17 it is rounded to 5% steps. See [battery API limitations](research/IOS_BATTERY_API_LIMITATIONS.md). |
| Charging state, Low Power Mode | Yes. |
| Battery health percentage | No public API. The user must type it in. |
| Cycle count, capacity in mAh | No public API. From an imported Analytics file, if present. iPhone 15 and later also show the cycle count in Settings. |
| Other apps' battery use | No. |
| Continuous background monitoring | No. iOS suspends apps and decides when background tasks run. Gaps must be recorded and shown. |
| Code running after power-off | No. Save observations as they happen and ask the user on the next launch. |
| Private APIs | Never: they are forbidden by App Review. |

## Expo Go or development build?

| Feature | Expo Go | Development build |
| --- | --- | --- |
| Navigation, UI, charts (SVG) | Yes | Yes |
| SQLite, document picker, file system | Yes | Yes |
| Battery level and state | Yes | Yes |
| Background tasks | Module included; iOS setup needs a build (*verify, Phase 5*) | Yes, within iOS limits |
| Custom Swift modules | No | Yes |
| Opening `.ips` files from the share sheet | No | Yes |

A development build can be made from Ubuntu with EAS Build. Installing one on a physical iPhone
requires a paid Apple Developer Program membership. Docker cannot build iOS apps.
