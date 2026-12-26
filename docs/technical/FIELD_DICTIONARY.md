# Analytics field dictionary

Version 0.1. **No field has been seen in a real file by us yet.** Sources: [registry](../research/REFERENCES.md).

"Tested models" and "iOS versions" are **none** for every row, because neither community source states them.

| Key | Type | Unit | Interpretation | Source | Confidence | Used in calculations? |
| --- | --- | --- | --- | --- | --- | --- |
| `last_value_CycleCount` | number | cycles | Cycle count | D1 | Low | Yes: AN-1 |
| `com.apple.ioreport.BatteryCycleCount` | unknown | cycles | Cycle count | D2 | Low | Yes: AN-1 |
| `last_value_NominalChargeCapacity` | number | mAh (assumed) | Capacity the phone is willing to charge to | D1 | Low | Exploratory: CALC-B, C, D |
| `com.apple.power.battery.NominalChargeCapacity` | unknown | mAh (assumed) | Current capacity | D2 | Low | Exploratory: CALC-B, C, D |
| `last_value_AppleRawMaxCapacity` | number | mAh | Measured full capacity now | D1 | Low | Exploratory: CALC-B, C, D |
| `last_value_MaximumFCC` | number | mAh (assumed) | Current full capacity | D1 | **Conflict** | No |
| `com.apple.power.battery.MaximumFCC` | unknown | mAh (assumed) | Capacity when new | D2 | **Conflict** | No |
| `last_value_DesignCapacity` | number | mAh (assumed) | Design capacity; often absent | D1 | Low | No: display only |
| Battery identifiers | - | - | No key confirmed | - | None | No |

## Rules

- Never merge two keys into one, even when the names look alike.
- Store the exact key. Do not rename it in the database.
- An unknown key goes to "unrecognised", never into a calculation.
- Changing an interpretation requires a source, a new dictionary version, and a changelog entry.
