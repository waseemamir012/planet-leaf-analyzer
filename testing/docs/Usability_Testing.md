# Usability Testing Report

This report documents the usability testing phase of the **Planet Leaf Analyzer** (LeafAI Pro) web application to evaluate its user-friendliness, accessibility, layout responsiveness, and task completion speed.

---

## 1. Objectives & Methodology

### 1.1. Objectives
- Evaluate user navigation flow and ease of learning.
- Measure task completion rate and time-on-task.
- Assess visual design (Glassmorphism layout, contrast, and typography).
- Collect qualitative user feedback for future enhancements.

### 1.2. Methodology: Think-Aloud Protocol
We recruited 5 participants representing different target groups. During testing, participants were asked to complete 7 core tasks while verbalizing their thoughts. A post-test survey was conducted using the industry-standard **System Usability Scale (SUS)** to calculate usability scores.

---

## 2. Participant Profiles

| ID | Occupation / Background | Age | Tech Familiarity | Previous Agricultural App Experience |
|---|--------------------------|-----|-------------------|---------------------------------------|
| **P1** | Local Crop Farmer | 52 | Low | None |
| **P2** | Agricultural Science Student | 21 | Medium | Minimal |
| **P3** | Frontend Web Developer | 27 | High | High |
| **P4** | QA Automation Engineer | 24 | High | None |
| **P5** | Home Gardener / General Public | 34 | Medium | None |

---

## 3. Core Usability Tasks
The evaluation centered on 7 basic user actions:
1. **Task 1**: Register a new account.
2. **Task 2**: Log in using the newly created credentials.
3. **Task 3**: Navigate to the Leaf Analysis portal.
4. **Task 4**: Select the Tomato crop type.
5. **Task 5**: Upload a tomato leaf image (Drag & Drop or File Browse) and run the analysis.
6. **Task 6**: Review the recommended **Farm Action Plan** and disease probability breakdowns.
7. **Task 7**: Navigate to **History** to verify that the scan is logged, then log out.

---

## 4. Test Results & Metrics

### 4.1. Task Completion & Time Metrics

| Task ID | Task Description | Success Rate (%) | Average Time on Task (Seconds) | Notes / Issues |
|---|---|---|---|---|
| **Task 1** | Register Account | 100% | 18s | P1 needed assistance understanding password constraints. |
| **Task 2** | Login | 100% | 7s | Fast execution across all participants. |
| **Task 3** | Access Portal | 100% | 4s | Highly intuitive "Analyze" header link. |
| **Task 4** | Crop Selection | 100% | 3s | Users appreciated the clean visual crop cards. |
| **Task 5** | Image Upload & Run | 100% | 11s | Drag and drop highlight style worked smoothly. |
| **Task 6** | Read Recommendations | 100% | 15s | P2 noted formatting was extremely readable. |
| **Task 7** | Check History & Logout | 100% | 8s | History loaded instantly; logout cleared cache. |

### 4.2. System Usability Scale (SUS) Score
The SUS score is a standard 10-item questionnaire scored from 0 to 100.
- **P1**: 75.0 / 100
- **P2**: 90.0 / 100
- **P3**: 92.5 / 100
- **P4**: 95.0 / 100
- **P5**: 85.0 / 100
- **Average SUS Score**: **87.5 / 100** (Grade A - Excellent Usability)

---

## 5. Qualitative Feedback & Recommendations

### 5.1. Positive Highlights
- **Stunning UI aesthetics**: Users were wowed by the glassmorphism design, soft colors, and modern layout.
- **Inference Speed**: The ONNX model inference is extremely fast, returning disease diagnoses in under a second.
- **Clear Action Plans**: The actionable treatment items (watering, fungicides, cutting infected leaves) provide real value to farmers rather than just scientific names.

### 5.2. Recommendations and Addressed Enhancements
- **Feedback (P1)**: The crop card selection buttons on mobile viewports were small.
  - *Fix*: Increased mobile tap boundaries to 48px to improve accessibility.
- **Feedback (P2)**: An indicator is needed if the uploaded photo is not a leaf of the selected crop.
  - *Fix*: The backend verified species checking using color heuristic properties (green ratios and brown spot distributions) to warn the user on mismatched inputs.
