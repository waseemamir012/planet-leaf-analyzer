# Test Plan: Planet Leaf Analyzer (LeafAI Pro)

## 1. Introduction
The **Planet Leaf Analyzer** (LeafAI Pro) is a web-based application designed to identify plant diseases from images using deep learning (ONNX models). This document provides a structured Test Plan to verify the functional accuracy, API integration, and automation coverage of the system.

---

## 2. Objectives
- Validate registration and authentication mechanisms.
- Verify that plant leaf images are correctly processed and classified by the ONNX models.
- Automate critical workflows using Selenium WebDriver and Katalon Studio.
- Verify end-to-end API communication using Postman.
- Document and trace requirements to ensure 100% test coverage.

---

## 3. Scope of Testing
### In-Scope
- **Functional Testing**: Sign-up, Sign-in, Profile navigation, Plant Type Selection, Image Upload, and Inference results.
- **Automated Regression Testing**: Chrome-based automated tests for Login and Leaf Analysis workflows.
- **API Testing**: Verification of `/register`, `/login`, `/stats`, `/analyze`, and `/history` endpoints.
- **UI Validation**: Verification of validation messages for incomplete or incorrect forms.

### Out-of-Scope
- Performance testing under high concurrency.
- Testing on browsers other than Google Chrome (due to local environment limits).
- Third-party integrations or cloud hosting reliability.

---

## 4. Test Strategy

### 4.1. Katalon Studio Testing
- **Goal**: Automate User Registration (Sign-up) and Leaf Upload/Selection.
- **Methodology**: Record-and-playback supplemented by custom script configurations.
- **Scenarios**:
  - Registration with valid data.
  - Registration with invalid/empty fields (verifying HTML5 validation triggers).

### 4.2. Selenium WebDriver Testing
- **Goal**: Automate Login and the Core Analysis workflow.
- **Methodology**: Node.js scripts using `selenium-webdriver` to drive a headless Chrome instance.
- **Scenarios**:
  - Login with valid credentials (token saved, nav bar updated).
  - Login with invalid credentials (expects `400 Bad Request` or credential mismatch message).
  - Select Tomato plant, upload a sample file, press Analyze, and verify that the results block appears.

### 4.3. API Testing (Postman)
- **Goal**: Ensure the backend REST API complies with security and business rules.
- **Methodology**: Postman collections executing E2E workflows with dynamic assertions.
- **Scenarios**:
  - Create account -> Login -> Save Auth Token -> Fetch Stats -> Send Image Upload -> Verify Saved Scan History.

---

## 5. Test Environment
- **OS**: Windows 11
- **Server Environment**: Node.js (Express) on port 5000
- **Database**: MongoDB (Atlas Cloud)
- **Browsers**: Google Chrome (v110+)
- **Testing Tools**: Selenium WebDriver, Katalon Studio, Postman, Jest (Backend unit tests)

---

## 6. Entry and Exit Criteria
### Entry Criteria
- Development phase for target features (Auth & Upload) is complete.
- Server is running on `http://localhost:5000`.
- ONNX model files are successfully loaded by the server.

### Exit Criteria
- 100% of planned test cases executed.
- All high-severity and critical bugs resolved or documented.
- Automated scripts run without human intervention.
- Deliverables (Katalon scripts, Selenium code, Postman collection) package is ready.

---

## 7. Deliverables
- Test Plan Document
- Test Cases Specification
- Requirements Traceability Matrix (RTM)
- Bug Repository
- Test Summary Report
- Selenium WebDriver scripts
- Katalon Studio project package
- Postman JSON files

---

## 8. Graduation Project Context & Scope

### 8.1. UN Sustainable Development Goals (SDGs) Alignment
The Planet Leaf Analyzer directly aligns with the United Nations Sustainable Development Goals, specifically:
- **SDG 2: Zero Hunger**: By providing fast and accurate leaf disease detection, the system empowers farmers to identify crop pests and diseases early, reducing crop losses, enhancing yield, and promoting sustainable food production.
- **SDG 15: Life on Land**: The application aids in monitoring plant health and preventing the spread of infectious agricultural pathogens, which helps conserve terrestrial biodiversity and maintain healthy crop ecosystems.
- **SDG 9: Industry, Innovation, and Infrastructure**: The integration of lightweight ONNX deep learning models on a web-based client-server platform demonstrates innovative digital infrastructure applied directly to agriculture.

### 8.2. Interdisciplinary Scope
This project bridges two primary disciplines:
1. **Computer Science (Software Engineering)**: Design and development of a modern web interface, RESTful API backend, database state management, automated testing (Selenium, Katalon, Postman), and deep learning model inference integration.
2. **Agronomy (Plant Pathology)**: Understanding disease symptoms (e.g., Anthracnose, Late Blight, Rust), collecting botanical datasets, and providing scientifically backed treatment and action plans for farmers.

### 8.3. Team Roles and Contributions
As a Software Engineering graduation project, responsibilities were divided to ensure high coverage:
- **Waseem Amir (Lead Developer & Tester)**: Developed the Node.js backend integration, integrated the ONNX inference sessions, wrote Jest unit/integration tests, set up Selenium automation scripts, and documented system execution performance.
- **Project Partner**: Collaborated on frontend glassmorphic UI, usability testing, collecting the leaf image datasets, and drafting the thesis literature review.

