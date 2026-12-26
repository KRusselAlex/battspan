# Diagnostic report specification

Built so far (version 1): [`create-report.ts`](../../src/core/report/create-report.ts). Not built: one status per dimension,
"Why am I seeing this?", method versions and references in the PDF, and monitoring data.

## Part A: Your battery diagnostic

1. **Assessment**, one sentence, with a status and confidence. No overall score.
2. **Device:** model, iOS version, report date, import date.
3. **Three dimensions**, each with its own status: capacity, power, endurance. "Not assessed" is a normal result.
4. **Values:** each with unit, source label and date. Apple's figure and the Analytics ratio on separate lines.
5. **Tests and monitoring:** conditions, changes seen, gaps, coverage, unfinished sessions.
6. **Findings:** what was observed, why it matters, innocent explanations, next step, and "Why am I seeing this?".
7. **What we could not establish.** Always present.
8. **Next steps.** Never recommend replacing a battery only on a "Low" confidence finding.

| Status | Meaning |
| --- | --- |
| Normal | The evidence available shows nothing to check |
| Needs attention | A clear finding with an ordinary explanation and a useful action |
| Needs further investigation | Evidence conflicts and is not explained |
| Insufficient data | Not enough evidence to conclude |

"Needs further investigation" replaces "Suspicious", which can read as an accusation against a seller.

## Part B: How we reached this result

For each calculation used: name and version, formula, values with units, substitution, result or range, source of
each input, interpretation, assumptions, limitations, references.

> **Synthetic example**
> Analytics capacity ratio (CALC-B, version 1)
> Formula: capacity field ÷ reference capacity × 100
> Inputs: `NominalChargeCapacity` 4100 mAh (Analytics file); 4823 mAh (rated, EU registry, model A3526)
> Calculation: 4100 ÷ 4823 × 100 = **85.0%**
> Confidence: Low. Apple does not document this field.
> This is not a measurement of your battery's physical capacity.

Then short explanations of only the concepts used in this report, the question "Can this prove manipulation?"
(answer: no, and why), and the references cited, with full links printed so they work on paper.

## Rules

- Synthetic or demo data prints "SAMPLE" on every page.
- The PDF includes the app version, method versions and disclaimer.
- Serial numbers are never included.
