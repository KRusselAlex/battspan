# Battery science

Sources: [registry](REFERENCES.md).

| Concept | Meaning | Can our app evaluate it? |
| --- | --- | --- |
| State of charge (SOC) | How full the battery is now | Yes, rounded to 5% steps [A7] |
| Capacity-based state of health (SOH) | Current maximum capacity ÷ initial or nominal capacity [B1, B3] | Not measured. Only reported values can be compared |
| Resistance-based SOH | Health from the growth of internal resistance [B2, B3] | No. Needs current and voltage |
| State of power (SOP) | Power the battery can deliver now. Named as a separate battery state in [B1] | No. Shutdown reports are indirect evidence |
| Internal impedance | Opposition to current. It rises at low charge, in cold and with chemical age; the voltage drop can make iOS shut down [A1] | No |
| Endurance | How long the phone runs in a given use | Only for the test performed |
| Cycle | Use adding up to 100% of capacity, not one plug-in. Apple normalises it between 80% and 100% of original capacity [A1] | Only if reported |
| Rated capacity | Capacity declared by the manufacturer, in mAh | Yes for models found in EPREL [C1] |
| Nominal, raw maximum capacity | Names of undocumented Analytics fields | Meaning unresolved: [field dictionary](../technical/FIELD_DICTIONARY.md) |

## What follows for the app

1. **Capacity, power and endurance are separate results.** Resistance relates more to power fade
   and is not linearly related to capacity fade [B1]. One combined score would hide this.
2. **Ageing is non-linear** [B1] and varies between cells even in controlled conditions [B4].
   Cycle count cannot be converted into health.
3. **80% is a convention.** It is widely used as end of life [B1, B3] but is not universal [B4].
   It is not a pass/fail limit in our app.
4. **Capacity depends on how it is measured**, including temperature and discharge rate [B1].
