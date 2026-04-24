# HR Workflow Designer

A production-quality, visually composable workflow designer built to model and simulate HR processes using a node-based interface.
This project demonstrates strong frontend architecture, clean state management, and extensible system design.

---

## 🌐 Live Demo

[https://hrworkflow-designer.vercel.app](https://hrworkflow-designer.vercel.app)

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

---

## 🧠 Overview

This tool allows an HR admin to:

- Drag and drop workflow nodes onto a canvas
- Connect nodes to form a workflow graph
- Configure each node using dynamic forms
- Validate workflow structure and rules
- Simulate execution via a mock API

---

## 🏗️ Project Structure

```
src/
├── components/
│   ├── nodes/         # Node renderers + registry (core abstraction)
│   ├── forms/         # Per-node configuration forms
│   ├── layout/        # Canvas, sidebar, panels
│   └── ui/            # Reusable UI primitives
├── store/             # Zustand state (nodes, edges, history)
├── services/          # Mock API (simulation + automations)
├── utils/             # Validation logic (graph rules, cycles)
├── types/             # Workflow types
├── hooks/             # Reusable hooks
└── routes/            # Routing
```

---

## ⚙️ Architecture & Design Decisions

### 1. Node Registry (Core Architecture)

All node types are defined in a single registry containing:
- Renderer component
- Default data
- Validation logic

All parts of the app (canvas, forms, validation) consume this registry generically.

**Result:** Adding a new node = one file + one registry entry

### 2. Strongly Typed Node Data

Each node is modeled using strict TypeScript types:
- `Start`
- `Task`
- `Approval`
- `Automated`
- `End`

This ensures:
- Type safety
- Predictable form handling
- Reduced runtime errors

### 3. Centralized State Management (Zustand)

The store manages:
- Nodes and edges
- Selected node
- Undo / redo history

All mutations go through the store — the canvas remains purely presentational.

### 4. Separation of Concerns

| Layer | Responsibility |
|-------|-----------------|
| Canvas | UI interactions only |
| Store | State + mutations |
| Utils | Validation logic |
| Services | Mock API + simulation |

This ensures scalability and testability.

### 5. Validation Strategy

Workflow validation includes:
- Exactly one Start node
- No cycles (DFS-based detection)
- No disconnected nodes
- Required fields per node

Validation is reused for:
- UI feedback
- Simulation guard

### 6. Simulation Engine

A mock API simulates execution by:
- Traversing the graph from the Start node
- Producing step-by-step execution output
- Flagging unreachable nodes

---

## ✨ Features

- ✅ Drag & drop workflow builder
- ✅ Dynamic node configuration forms
- ✅ Undo / redo support
- ✅ Import / export workflows (JSON)
- ✅ Graph validation
- ✅ Simulation panel
- ✅ Mini-map visualization
- ✅ Node-level validation indicators

---

## ✅ What Was Completed

- Fully functional workflow canvas using React Flow
- Custom node types (Start, Task, Approval, Automated, End)
- Dynamic node configuration forms
- Graph validation (cycles, disconnected nodes, required fields)
- Mock API integration for automations and simulation
- Workflow simulation panel with execution steps
- Undo / redo support
- Import / export workflow JSON

---

## ⚠️ Assumptions

- Only one Start node is allowed per workflow
- Workflows are treated as directed graphs
- Mock API responses are static and synchronous
- Validation is handled entirely on the client
- No authentication or persistence layer is implemented

---

## 🔧 What I Would Improve With More Time

- Backend persistence (database + API integration)
- Conditional branching (approve/reject flows)
- Performance optimizations for large graphs
- Memoized validation for efficiency
- Unit and integration tests
- Edge labels and richer workflow logic
- Role-based access control

---

## 📝 Notes

**Focused on:**
- Clean and scalable architecture
- Extensibility (easy to add new node types)
- Functional completeness

---

## 📄 License

MIT License - feel free to use this in your projects!

---

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

---

## 🤝 Support

If you have any questions or need help, please open an issue or reach out!