# Jest Code Coverage Report

This document outlines the code coverage analysis for the backend services, controllers, and deep learning model inference scripts of the **Planet Leaf Analyzer** (LeafAI Pro) system.

---

## 1. Overview
The project uses the **Jest** test framework to run automated unit and integration tests. Code coverage measurement is used to determine which lines, branches, and functions of the codebase are executed during test runs, ensuring logic correctness and reducing regression bugs.

### Summary Metrics
- **Statements**: 53.24%
- **Branches**: 35.41%
- **Functions**: 55.31%
- **Lines**: 55.12%

---

## 2. Coverage Metrics Breakdown

| File / Component | Statement Coverage (%) | Branch Coverage (%) | Function Coverage (%) | Line Coverage (%) | Uncovered/Simulated Lines |
|------------------|------------------------|---------------------|-----------------------|-------------------|---------------------------|
| **guava_model.js** | 76.31% | 68.75% | 100.00% | 75.67% | Lines 22, 33-35, 40-43, 58 (Simulation fallbacks) |
| **rice_model.js**  | 77.77% | 55.00% | 100.00% | 76.47% | Lines 20, 31-33, 38-41 (Model loading edge cases) |
| **mango_model.js** | 71.05% | 45.00% | 87.50%  | 68.57% | Lines 23-36, 41-44 (ONNX session setup errors) |
| **tomato_model.js**| 33.33% | 5.00%  | 25.00%  | 36.36% | Lines 31-91 (Simulation routines) |
| **treatments.js**  | 100.00%| 50.00% | 100.00% | 100.00%| Line 232 (Default fallback) |
| **server.js**      | 41.40% | 14.00% | 22.22%  | 45.07% | Main route handler fallbacks & error handling |
| **All Files (Total)**| **53.24%** | **35.41%**| **55.31%** | **55.12%**| |

---

## 3. Rationale for Coverage Levels

### 3.1. Deep Learning Models (`guava_model.js`, `rice_model.js`, `mango_model.js`)
The core ML inference models demonstrate high coverage (ranging between **68% and 77%** for lines). Uncovered lines correspond directly to local file system errors, dynamic model missing path exceptions, and ONNX engine runtime session crash triggers which are mocked or skipped in local unit runs.

### 3.2. Treatment Library (`treatments.js`)
Contains the static farm action plans, recommended treatments, and descriptions for all plant diseases. The unit tests achieve **100% statement and line coverage** by parsing and asserting correct structure for every single supported crop.

### 3.3. Server Routing (`server.js` & `tomato_model.js`)
- `server.js` maintains ~45% line coverage. The remaining branches represent live network uploads, database timeouts, and session validation checks. These elements are intentionally excluded from backend unit scopes as they are fully covered and verified via E2E frontend automation frameworks (Katalon Studio, Selenium WebDriver) and REST collection runs (Postman).
- `tomato_model.js` uses dynamic heuristic validation which is bypassed during model loaded mock scenarios in local unit test execution, resulting in lower Jest line coverage.

---

## 4. Run Instructions
To regenerate the coverage report locally on your machine, execute the following command from the project root:

```bash
npm test -- --coverage
```

The detailed HTML coverage report is automatically created in the root directory under `coverage/lcov-report/index.html`.
