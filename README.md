# HR Workflow Designer — Tredence Case Study

A production-grade HR workflow automation designer built with **Vite + React + TypeScript + ReactFlow + Zustand**.

---

## Overview

This application lets HR teams visually design, configure, and simulate end-to-end HR automation workflows — from employee onboarding and leave approvals to performance review cycles and offboarding.

### Key Features

| Feature | Details |
|---|---|
| **Visual Canvas** | Drag-and-drop ReactFlow canvas with snap-to-grid |
| **5 Node Types** | Trigger, Condition, Action, Notification, Delay |
| **Node Forms** | Contextual property panels for each node type |
| **Mock API** | Simulated REST layer with realistic latency |
| **Simulation** | BFS-based step-by-step execution tracer |
| **3 Sample Workflows** | Onboarding, Leave Approval, Performance Review |
| **Dark Theme** | Industrial clarity aesthetic with CSS variables |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Architecture

```
src/
├── api/
│   └── mockApi.ts          # Simulated REST API (workflows CRUD + simulation runner)
├── components/
│   ├── forms/
│   │   └── NodeForms.tsx   # Per-node-type property forms (5 form components)
│   ├── nodes/
│   │   ├── nodeConfig.ts   # Node color/icon/label config
│   │   ├── TriggerNode.tsx
│   │   ├── ConditionNode.tsx
│   │   ├── ActionNode.tsx
│   │   ├── NotificationNode.tsx
│   │   └── DelayNode.tsx
│   └── panels/
│       ├── Topbar.tsx      # Top navigation bar
│       ├── Sidebar.tsx     # Palette / Properties / Simulation panels
│       ├── WorkflowCanvas.tsx  # ReactFlow canvas with drag-and-drop
│       └── Dashboard.tsx   # Workflow list / home screen
├── store/
│   └── workflowStore.ts    # Zustand store (global state + actions)
├── styles/
│   └── global.css          # Design system + component styles
├── types/
│   └── index.ts            # TypeScript type definitions
├── App.tsx
└── main.tsx
```

---

## Node Types

### ⚡ Trigger
Starts a workflow in response to an HR system event.

**Configuration:**
- **Event Type** — `employee_hired`, `leave_requested`, `review_cycle_start`, etc.
- **Department Filter** — Scope trigger to a specific department or "All"
- **Description** — Human-readable notes

### ◇ Condition
Branches workflow execution based on field logic.

**Configuration:**
- **Field** — HR data field to evaluate (`department`, `leave_days`, `salary_band`, etc.)
- **Operator** — `equals`, `not_equals`, `greater_than`, `less_than`, `contains`, `not_contains`
- **Value** — Comparison value
- Has two output handles for branching (true / false paths)

### ▶ Action
Executes a task or operation within the HR system.

**Configuration:**
- **Action Type** — `approval_request`, `provision_access`, `update_record`, `schedule_meeting`, etc.
- **Assignee** — Person or team responsible
- **Priority** — `low`, `medium`, `high`, `critical`

### ◉ Notification
Sends a message via a chosen communication channel.

**Configuration:**
- **Channel** — `email`, `slack`, `sms`, `teams`, `webhook`
- **Recipients** — Target audience(s)
- **Template** — Message template key
- **Subject** — Message subject/title

### ◷ Delay
Introduces a timed pause in workflow execution.

**Configuration:**
- **Duration** — Numeric value
- **Unit** — `minutes`, `hours`, `days`, `weeks`

---

## Mock API

All data is in-memory; no backend required. The API layer (`src/api/mockApi.ts`) includes:

| Function | Description |
|---|---|
| `apiGetWorkflows()` | List all workflows |
| `apiGetWorkflow(id)` | Fetch a single workflow |
| `apiSaveWorkflow(wf)` | Create or update a workflow |
| `apiDeleteWorkflow(id)` | Delete a workflow |
| `apiCreateWorkflow(name, desc)` | Create a blank workflow |
| `apiRunSimulation(wf, onStep)` | Run BFS simulation with step callbacks |

Simulated network delays range from 300–600ms to mimic real API behavior.

---

## Simulation Engine

The simulation uses **BFS (Breadth-First Search)** to traverse the workflow graph:

1. Finds start nodes (no incoming edges)
2. Processes each node with realistic step messages
3. For Condition nodes, randomly selects one branch to simulate real branching
4. Each step has an **8% random failure rate** to test error paths
5. Results are streamed via an `onStep` callback for live UI updates
6. Final summary shows pass/fail counts and total duration

---

## State Management

Zustand store (`src/store/workflowStore.ts`) manages:

- **Workflow list** — loaded from mock API
- **Active workflow** — currently open workflow + ReactFlow nodes/edges
- **Selection** — selected node for property editing
- **Simulation** — running state, steps, and final result
- **UI state** — sidebar open/closed, active panel tab

---

## Design System

The UI uses a custom **Industrial Clarity** dark theme:

| Token | Value |
|---|---|
| Background | `#0d0f14` |
| Surface | `#13161e` |
| Accent | `#5b6af0` (Electric Indigo) |
| Font | DM Sans + DM Mono |
| Node: Trigger | `#f0825b` (Amber) |
| Node: Condition | `#f0c45b` (Gold) |
| Node: Action | `#5bf09e` (Mint) |
| Node: Notification | `#5bc8f0` (Sky) |
| Node: Delay | `#c45bf0` (Violet) |

---

## Sample Workflows

The mock API ships with three pre-built workflows:

1. **New Employee Onboarding** — Trigger → Condition (dept) → Action → Delay → Notification
2. **Leave Approval Process** — Trigger → Condition (days > 5) → Action → Notification  
3. **Performance Review Cycle** — Trigger → Action → Notification → Delay → Condition → Notification/Action

---

## Tech Stack

| Library | Version | Purpose |
|---|---|---|
| Vite | 5.x | Build tool & dev server |
| React | 18.x | UI framework |
| TypeScript | 5.x | Type safety |
| ReactFlow | 11.x | Node-based canvas |
| Zustand | 4.x | State management |
| Lucide React | 0.344 | Icons |
| DM Sans / DM Mono | Google Fonts | Typography |

---

## Extending the Project

**Add a new node type:**
1. Add type to `src/types/index.ts`
2. Create component in `src/components/nodes/`
3. Add config entry in `nodeConfig.ts`
4. Add form in `NodeForms.tsx`
5. Register in `WorkflowCanvas.tsx` nodeTypes map

**Connect a real API:**
- Replace functions in `src/api/mockApi.ts` with real `fetch()` calls
- All store actions already route through the API layer

---

*Built for the Tredence HR Automation Platform Case Study.*
