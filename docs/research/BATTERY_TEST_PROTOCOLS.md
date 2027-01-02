# Battery test protocols

Status: proposal. Not tried on a device.

## Completion is measured in steps, not minutes

The level moves in 5% steps [A7], so a test is complete when enough **changes** have been seen.

| Changes observed, unplugged and without gaps | Result |
| --- | --- |
| 0 or 1 | "Not enough change to measure". No rate |
| 2 | Rate shown, evidence quality low |
| 3 or more | Rate shown, evidence quality moderate |

The first change only starts the clock. Quick, Standard and Extended become **expected** durations. At 5 points
per hour, three changes can take about 2 to 3 hours, so a 30–60 minute test will often end without a result on
light workloads. The app must say so before the user starts.

## Procedure

1. Unplug. Start between 80% and 50% (assumption S: keeps away from full and from the low-charge region where
   shutdowns are more likely [A1]).
2. Record iOS version, Low Power Mode, brightness, volume, network and the user's description of temperature.
3. Keep the app in the foreground: in the background iOS suspends it [A8].
4. Save each reading as it arrives, with its time and charging state.
5. End after the target number of changes, at 20%, when plugged in, or when the user stops.

Stop immediately if the phone becomes very hot, swells or smells.

## Workloads

| Test | Workload | Main limitation |
| --- | --- | --- |
| Idle | Screen on, static dark screen | Not real standby, which the app cannot observe |
| Video | Bundled clip, looped: 8 s, 1920×1080, 30 frames/s, H.264, no sound | Not streaming, and no sound |
| Browsing | Six web pages made in the app, 20 s each, scrolled down | Not Safari. No network, so Wi-Fi and mobile radio use is missing |
| Graphics | Eight see-through layers of moving shapes, and calculation for 50 ms in every 100 ms. Both stop when the test screen closes | Not a commercial game. A hot iPhone slows itself down, which changes the load |
| Mixed | Fixed sequence of the above | Not the user's own day |
| Charging | None; record while plugged in, below 80% | Does not give watts, current or efficiency |

## Reporting

Show start, end, changes seen, elapsed time, gaps, conditions, and the rate **as a range**. A rate is shown only
after a finished test, with the workload named. Following Apple's warning [A6], the app shows no live drain rate
and no remaining-time prediction. Compare tests only on the same phone, workload and settings.
