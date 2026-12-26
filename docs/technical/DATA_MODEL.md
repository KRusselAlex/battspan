# Diagnostic data model

Status: proposal. These types would live in `src/core/models/`; SQLite tables would follow them.

```ts
type SourceClass = 'A' | 'B' | 'C' | 'D' | 'E' | 'O' | 'S';
type Confidence = 'high' | 'moderate' | 'low' | 'not-assessable';
type DataQuality = 'good' | 'limited' | 'unusable';
type Dimension = 'capacity' | 'power' | 'endurance';

interface ResearchSource {
  id: string; // "A1"
  class: SourceClass;
  title: string;
  authors?: string;
  publishedOn?: string;
  url: string;
  accessedOn: string;
  extentRead: 'full' | 'partial' | 'abstract';
}

/** Ties one claim to one source. A source is never attached without the claim it supports. */
interface SourceCitation {
  sourceId: string;
  claim: string;
  location?: string; // "Section 2.2"
}

interface MethodologyDefinition {
  id: string;
  version: number;
  title: string;
  simpleExplanation: string;
  technicalExplanation: string;
  howWeUseIt: string;
  limitations: string[];
  citations: SourceCitation[];
}

interface CalculationDefinition {
  id: string; // "CALC-B"
  version: number;
  methodologyId: string;
  formula: string;
  inputs: { name: string; unit: string }[];
  resultKind: 'measurement' | 'proxy' | 'comparison' | 'estimate' | 'category';
  assumptions: string[];
  status: 'enabled' | 'display-only' | 'disabled';
}

/** One observed fact. Never edited after it is saved. */
interface DiagnosticEvidence {
  id: string;
  deviceId: string;
  origin: 'analytics-file' | 'ios-api' | 'user' | 'controlled-test' | 'reference-data';
  originalKey?: string; // exact Analytics key
  value: number | string;
  unit: string | null; // null: unknown, not "none"
  observedAt: string | null;
  iosVersion: string | null;
  quality: DataQuality;
}

interface CalculationResult {
  id: string;
  calculationId: string;
  calculationVersion: number;
  evidenceIds: string[];
  value: number;
  range?: { low: number; high: number };
}

interface DiagnosticFinding {
  id: string;
  reportId: string;
  dimension: Dimension;
  ruleId?: string; // "AN-1"
  ruleVersion?: number;
  statement: string;
  innocentExplanations: string[];
  nextStep: string;
  confidence: Confidence;
  evidenceIds: string[]; // at least one
  resultIds: string[];
  methodologyId: string;
  methodologyVersion: number;
}

interface ValidationRecord {
  id: string;
  subjectId: string; // calculation or rule ID
  subjectVersion: number;
  devices: { model: string; iosVersion: string }[];
  reference: string;
  outcome: string;
  falsePositives: { count: number; of: number } | null;
  falseNegatives: { count: number; of: number } | null;
  limitations: string[];
  performedOn: string;
}
```

## Rules

- **"Why am I seeing this?"** follows finding → results → evidence, and finding → methodology → citations. A finding
  that cannot complete that path must not be saved.
- **Old reports do not change.** Definitions are versioned and never edited in place. A saved report keeps the
  versions it used. Recalculating creates a new report.
- **Content ships with the app.** Sources, methods and calculations are typed TypeScript data, checked by tests.
  Only evidence, results, findings and reports go in SQLite.
- No serial number is stored. If identifiers must be compared, store only a salted hash kept on the device.
