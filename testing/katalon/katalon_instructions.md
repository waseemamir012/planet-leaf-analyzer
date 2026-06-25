# Katalon Studio Project Integration Instructions

This folder contains a fully constructed, import-ready **Katalon Studio** project.

## How to Import the Project into Katalon Studio
1. Launch **Katalon Studio** on your desktop.
2. Go to **File** > **Open Project**.
3. Navigate to this repository directory:
   `D:\planet leaf analuzer\testing\katalon\`
4. Select the file: **`PlanetLeafAnalyzer.prj`** and click **Open**.
5. Katalon Studio will parse the workspace structure and load the Test Cases, Object Repository elements, and Scripts.

---

## Running the Automated Test Cases
In the Katalon Studio sidebar navigation:

1. Expand the **Test Cases** directory:
   - **`Signup_Valid`**: Automates account creation with unique emails and verifies redirection to the home page with session credentials.
   - **`Signup_Invalid`**: Automates filling the form with missing fields or invalid format and verifies that HTML5 validation intercepts the submit.
   - **`Leaf_Upload`**: Logs in a test user, navigates to the diagnostic workbench, selects "Guava", uploads a sample picture, runs the server ONNX models, and asserts that prediction outputs display.

2. Double-click a Test Case (e.g. `Signup_Valid`).
3. Click the **Run** button (or press `Ctrl + Shift + R`) on the top toolbar. Select **Chrome** or **Chrome (headless)**.
4. Watch the script execute automatically.

---

## Exporting execution reports (For Submissions)
1. In the sidebar, expand **Test Suites**.
2. Create or open a test suite (e.g. `Signup_Suite`).
3. Add the target test cases to the suite.
4. Click **Run** on the Test Suite.
5. Once complete, click the **Log Viewer** tab at the bottom.
6. Click the **Report** button to generate an HTML or PDF execution report with screenshots. These reports can be found in the project's `<KatalonProject>/Reports` directory.
