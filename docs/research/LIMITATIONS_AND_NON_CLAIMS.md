# Limitations and non-claims

| Topic | The app may say | The app must not say |
| --- | --- | --- |
| Capacity | "This file reports X mAh" | "Your battery holds X mAh" |
| Health | "Apple reports X%", "Analytics ratio Y%" | "Your real battery health is Y%" |
| Manipulation | "These values do not match" | "This battery was manipulated" |
| Originality | "Settings shows this message", as entered by the user | "This battery is genuine" or "fake" |
| Temperature, voltage, current, watts | "Not available to apps" | Any value |
| Daily monitoring | "Observed 6 h of 24 h" | "Monitored all day" |
| Drain | "Fell 10 points in this video test" | "Your battery lasts X hours" |
| Validation | "Not yet validated" | "Scientifically proven" |

## Open questions

1. What do `NominalChargeCapacity`, `AppleRawMaxCapacity` and `MaximumFCC` each mean?
2. What is a verified reference capacity for iPhone 13 Pro Max and other older models?
3. Does the level behave as documented at 5% boundaries on current iOS?
4. How large are normal differences between Apple's percentage and an Analytics ratio?
5. Which identifiers in Analytics files, if any, belong to the battery?
6. Does the full text of [B2] change anything? Only its abstract was read.
