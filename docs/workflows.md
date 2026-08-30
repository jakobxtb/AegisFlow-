# AegisFlow Workflows

## Overview

AegisFlow uses a human-in-the-loop workflow engine. Every potentially impactful action requires explicit human approval before execution.

## Workflow Lifecycle

```
Event Detected
    ↓
Analysis Generated (rules + risk + AI)
    ↓
Actions Proposed
    ↓
Human Review (approve/reject)
    ↓
Action Executed (if approved)
    ↓
Audit Entry Recorded
```

## Workflow States

| State | Description |
|-------|-------------|
| created | Workflow just instantiated |
| pending_approval | Waiting for human decision |
| approved | Human approved the action |
| rejected | Human rejected the action |
| executing | Action being carried out |
| completed | Action finished successfully |
| failed | Action failed |
| cancelled | Workflow cancelled |

## Approval Process

1. System proposes actions based on analysis
2. Operator reviews in the Approvals UI
3. Operator enters a reason and approves/rejects
4. System records: who, when, decision, reason
5. If approved, safe actions are executed
6. Full audit trail maintained

## Safety Guarantees

- No action executes without approval
- All decisions are logged immutably
- AI recommendations are advisory only
- Rejecting a workflow has no side effects
