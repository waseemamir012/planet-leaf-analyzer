# Bug Reports

The following database lists bugs identified during the testing execution cycles.

---

### BUG-001: Model Initialization Failure in Test Environment (ReferenceError: `setImmediate` is not defined)
- **Severity**: Critical (Blocker)
- **Environment**: Jest Test Runner (Node.js 18+)
- **Steps to Reproduce**:
  1. Run `npm test` or execute tests that load `server.js` or `mango_model.js`.
- **Expected Result**: Models load cleanly.
- **Actual Result**: ONNX Runtime-Node crashes complaining that `setImmediate` is not defined in the global execution context.
- **Root Cause**: Jest runs in a stripped Node environment where standard timer globals are modified, causing problems for native ONNX bindings.
- **Status**: **Fixed** (Added `setImmediate` and `clearImmediate` polyfills to `server.js` and `jest.setup.js`).

---

### BUG-002: Selenium `printPage` throws `InvalidArgumentError: Invalid Argument 'printBackground'`
- **Severity**: High (Major)
- **Environment**: Selenium WebDriver (Chrome Headless)
- **Steps to Reproduce**:
  1. Execute PDF generation script calling `driver.printPage({ printBackground: true })`.
- **Expected Result**: PDF is generated with styles.
- **Actual Result**: Selenium throws `InvalidArgumentError`.
- **Root Cause**: The standard argument for Chrome print page parameters in Selenium is `background`, not `printBackground`.
- **Status**: **Fixed** (Updated parameter to `{ background: true }` in script).

---

### BUG-003: Login Response does not validate Email Domain Format on Front-end
- **Severity**: Low (Minor)
- **Environment**: Front-end (`LeafLogin.js`)
- **Steps to Reproduce**:
  1. Open Login view.
  2. Input `username` (without `@` symbol) and click Sign In.
- **Expected Result**: Browser prompts email validation check.
- **Actual Result**: Form submits directly to the server which returns a credentials error.
- **Root Cause**: Input field uses standard email validation, but form lacks client-side check constraints.
- **Status**: **Open** (Deferred to next sprint).
