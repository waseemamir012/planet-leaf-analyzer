# Requirements Traceability Matrix (RTM)

This matrix ensures that every requirement outlined in the Project Specification is covered by at least one test case across Katalon, Selenium, and Postman API Testing.

| Req ID | Requirement Description | Test Case ID(s) | Tool / Type |
|--------|-------------------------|-----------------|-------------|
| **FR-1** | Successful account creation using valid data | `TC-KAT-01` | Katalon Studio |
| **FR-2** | Validation messages for invalid or incomplete Sign-up data | `TC-KAT-02` | Katalon Studio |
| **FR-3** | Secure functional page navigation (Auth guards) | `TC-KAT-03` | Katalon Studio |
| **FR-4** | Successful login with valid credentials | `TC-SEL-01` | Selenium WebDriver |
| **FR-5** | Handling of invalid login attempts | `TC-SEL-02` | Selenium WebDriver |
| **FR-6** | Select plant type and upload leaf image workflows | `TC-SEL-03` | Selenium WebDriver |
| **FR-7** | Validate ONNX inference analysis and output results | `TC-SEL-03` | Selenium WebDriver |
| **FR-8** | End-to-End User Registration REST API verification | `TC-API-01` | Postman API |
| **FR-9** | Token-based Authentication API login flow | `TC-API-02` | Postman API |
| **FR-10**| Image Upload & Disease Diagnostics API verification | `TC-API-03` | Postman API |
| **FR-11**| Scan History retrieval API verification | `TC-API-04` | Postman API |
| **NFR-1**| Cross-run stability & waits synchronization | All Selenium Cases | Selenium |
| **NFR-2**| Documented and readable test execution results | Deliverables | Reports |
