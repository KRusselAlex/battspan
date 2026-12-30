# Source registry

All sources were opened on **2026-12-26** unless noted. Documents cite them by ID, such as [A1].
Do not cite a source that is not listed here, and do not cite one for a claim it does not make.

## Classes

| Class | Meaning | May support |
| --- | --- | --- |
| A | Apple documentation | iPhone and iOS behaviour |
| B | Peer-reviewed research | Battery science, definitions, methods |
| C | Standards and official registries | Rated values, test procedures |
| D | Community reverse engineering, press and vendor claims | Leads only. Never a confirmed meaning |
| E | Development tool documentation | How our tools behave |
| O | Our own observations | What we measured, on the stated devices |
| S | Our assumptions | Nothing by itself. Must be labelled as an assumption |

## A: Apple

| ID | Source | Used for |
| --- | --- | --- |
| A1 | [iPhone battery and performance](https://support.apple.com/en-us/101575) (published 2026-06-01) | Maximum capacity, ageing, impedance, shutdowns, cycles, unverified batteries, iPhone 11 recalibration |
| A2 | [About the battery and performance of iPhone 11 and later](https://support.apple.com/en-us/106348) (published 2026-10-22) | Design retention by model, which models show cycle count |
| A3 | [Batteries: service and recycling](https://www.apple.com/batteries/service-and-recycling/) | Design retention |
| A4 | [UIDevice.batteryLevel](https://developer.apple.com/documentation/uikit/uidevice/batterylevel) | Level range, unknown value |
| A5 | [UIDevice.BatteryState](https://developer.apple.com/documentation/uikit/uidevice/batterystate-swift.enum) | Charging states |
| A6 | [batteryLevelDidChangeNotification](https://developer.apple.com/documentation/uikit/uidevice/batteryleveldidchangenotification) | Notification frequency, warning about drain rate |
| A7 | [iOS 17 release notes](https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-17-release-notes), UIKit, 107718393 | Rounding of the battery level |
| A8 | [Configuring background execution modes](https://developer.apple.com/documentation/xcode/configuring-background-execution-modes) | Suspension in the background |
| A9 | [BGProcessingTask](https://developer.apple.com/documentation/backgroundtasks/bgprocessingtask) | When background processing runs |
| A10 | [isLowPowerModeEnabled](https://developer.apple.com/documentation/foundation/processinfo/islowpowermodeenabled) | Low Power Mode |
| A11 | [If you want to buy a preowned iPhone](https://support.apple.com/en-us/104999) (published 2026-03-16) | Buyer checks, Settings paths |
| A12 | [iPhone Parts and Service History](https://support.apple.com/en-us/102658) (published 2026-10-22) | Meaning of Genuine, Used, Unknown |
| A13 | [Activation Lock for iPhone and iPad](https://support.apple.com/en-us/108794) (published 2026-12-14) | Locked and erased phones |
| A14 | [Why lithium-ion?](https://www.apple.com/batteries/why-lithium-ion/) (read 2026-12-30) | Fast charging to 80%, then slower charging |

## B: Peer-reviewed research

| ID | Source | How much was read |
| --- | --- | --- |
| B1 | Peng J. et al. (2022). *A Review of Lithium-Ion Battery Capacity Estimation Methods for Onboard Battery Management Systems.* Batteries 8(11), 229. [doi:10.3390/batteries8110229](https://doi.org/10.3390/batteries8110229) | Sections 1, 2 and part of 3 |
| B2 | Su L., Xu Y., Dong Z. (2024). *State-of-health estimation of lithium-ion batteries: A comprehensive literature review from cell to pack levels.* Energy Conversion and Economics 5(4), 224–242. [doi:10.1049/enc2.12125](https://doi.org/10.1049/enc2.12125) | **Abstract only** (publisher refused automated access) |
| B3 | Tang K. et al. (2025). *The State of Health Estimation of Lithium-Ion Batteries: A Review of Health Indicators, Estimation Methods, Development Trends and Challenges.* World Electric Vehicle Journal 16(8), 429. [doi:10.3390/wevj16080429](https://doi.org/10.3390/wevj16080429) | Section 1 and most of 2 |
| B4 | Sohail M., Tanveer M., Kim H. S. (2026). *Trustworthy Machine Learning and Mathematical Modelling for Lithium-Ion Battery State-of-Health Estimation.* Mathematics 14(11), 1879. [doi:10.3390/math14111879](https://doi.org/10.3390/math14111879) | Sections 1 and 2 |

B1 to B3 study cells, vehicles and energy storage, not phones. They support definitions, not
claims about iPhones.

## C: Official registries

| ID | Source | Used for |
| --- | --- | --- |
| C1 | [EPREL](https://eprel.ec.europa.eu/), the EU product registry. Sheets read: [A3526](https://eprel.ec.europa.eu/fiches/smartphonestablets20231669/Fiche_2402618_EN.pdf), [A3409](https://eprel.ec.europa.eu/fiches/smartphonestablets20231669/Fiche_2261239_EN.pdf) | Rated battery capacity declared by Apple |

IEC and ISO capacity-test procedures are known only through B1. Read them before citing them.

## D: Community

| ID | Source | Notes |
| --- | --- | --- |
| D1 | [Reading an iPhone's real battery history from its own Analytics logs](https://dev.to/gomgomhi/reading-an-iphones-real-battery-history-from-its-own-analytics-logs-kk), M. Oh (2026-12-16) | Derivation, iOS versions and models not stated |
| D2 | [ios-battery-checker](https://github.com/MrjTheDeveloper/ios-battery-checker) (last commit 2022-10-04) | No licence stated: **do not copy its code** |
| D3 | [Device turning old iPhones into 'new' ones](https://vietnamnet.vn/en/device-turning-old-iphones-into-new-ones-available-in-vietnam-545547.html), VietNamNet (2019) | Technicians and users say health can be reset to 100% and cycle counts fabricated, and that battery apps are fooled |
| D4 | JCID product page for a battery "data cycle modify" board, iPhone 11 to 15 Pro Max (seen 2026-12-26) | The vendor states it can reset health data or cycles. Not linked, to avoid promoting it |

## O: Our own observations

| ID | Observation | Used for |
| --- | --- | --- |
| O1 | One real Analytics file, one iPhone, iOS 27, read on 2026-12-26. Kept private | File layout and field names. Not a validation |

## E: Tools

| ID | Source |
| --- | --- |
| E1 | [expo-battery, SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/battery/) |
| E2 | [expo-background-task, SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/background-task/) |

## Rules

- Record the date opened and how much was read. Recheck class A sources before each release.
- Paraphrase and link. Do not copy passages or figures into the app.
- If a source changes or disappears, keep its entry and mark it.
