# AegisFlow Risk Engine

## Overview

The risk engine calculates a numeric risk score (0–100) for each processed event. It combines multiple factors to produce a transparent, explainable assessment.

## Scoring Factors

| Factor | Weight | Description |
|--------|--------|-------------|
| Severity | 30% | Base severity of the event type |
| Frequency | 20% | How often similar events occur |
| Asset Criticality | 20% | Criticality of the affected asset |
| Confidence | 15% | Confidence in detection accuracy |
| Recency | 15% | How recently similar events occurred |

## Risk Levels

| Score Range | Level | Color |
|-------------|-------|-------|
| 0–25 | low | Blue |
| 26–50 | medium | Yellow |
| 51–75 | high | Orange |
| 76–100 | critical | Red |

## Explanation Output

The engine produces a human-readable explanation:

```json
{
  "riskScore": 75,
  "severity": "high",
  "confidence": 0.85,
  "explanation": "Risk score of 75/100 driven by high base severity (30 points), frequent occurrence (16 points), and critical asset (15 points)."
}
```

## Methodology

This is an internal scoring system designed for operational use. It is not an industry-standard risk framework. The weights and thresholds are configurable and should be tuned to your environment.
