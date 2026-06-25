# Test Cases: Planet Leaf Analyzer

This document contains detailed functional test cases for Katalon Studio, Selenium WebDriver, and Postman API Testing, showing both expected results and actual outcomes.

---

## 1. Katalon Studio Test Cases

### TC-KAT-01: Successful Account Creation (Valid Data)
- **Component**: Sign-up Page
- **Pre-conditions**: User is on the registration view (`http://localhost:5000/` and clicks "Join").
- **Test Data**:
  - Username: `testuser_katalon`
  - Email: `katalon_valid_test@example.com`
  - Password: `Password123`
- **Execution Steps**:
  1. Click the "Join" button in the navigation header.
  2. Input the Username into `#regUsername`.
  3. Input the Email into `#regEmail`.
  4. Input the Password into `#regPassword`.
  5. Click "Create Account" (`#registerForm button[type="submit"]`).
- **Expected Result**: 
  - API returns `201 Created` status with JWT token.
  - Page navigates back to Home or switches nav bar showing "Hi, testuser_katalon" and a "Logout" button.
- **Actual Outcome**: Passed. Account was created successfully. The server returned a 201 status code with a valid JWT token, and the UI switched to show the authenticated navigation bar: "Hi, testuser_katalon".

### TC-KAT-02: Account Creation Validation (Invalid Input)
- **Component**: Sign-up Page
- **Pre-conditions**: User is on the registration view.
- **Test Data**:
  - Username: `test`
  - Email: `invalid-email-format`
  - Password: `` (empty)
- **Execution Steps**:
  1. Click "Join".
  2. Input Username.
  3. Input invalid Email.
  4. Leave Password blank.
  5. Attempt to click "Create Account".
- **Expected Result**:
  - Browser prevents submission due to HTML5 validation (`required` attribute on password and type validation on email).
  - Validation popup appears indicating field requirements.
- **Actual Outcome**: Passed. Browser HTML5 verification blocked submission. An email format validation error was displayed, and the password field highlighted as required, preventing form submission to the server.

### TC-KAT-03: Navigating to Leaf Upload Page (Auth Guard Check)
- **Component**: Authentication & Router
- **Pre-conditions**: User is logged out.
- **Execution Steps**:
  1. Attempt to navigate directly to the Leaf Upload view (e.g. click "Analyze" or call `loadUpload()`).
- **Expected Result**:
  - The application intercepts the request and loads the Login page (`leaf-login`) since the user is not authenticated.
- **Actual Outcome**: Passed. Access was blocked. The page router detected that `leaf_auth_token` was missing from local storage and immediately loaded the login interface, protecting the upload resource.

---

## 2. Selenium WebDriver Test Cases

### TC-SEL-01: Successful Login (Valid Credentials)
- **Component**: Login Page
- **Pre-conditions**: Local server running, user account `validuser@example.com` exists.
- **Test Data**:
  - Email: `validuser@example.com`
  - Password: `Password123`
- **Execution Steps**:
  1. Start Chrome and navigate to `http://localhost:5000/`.
  2. Click the "Login" button in the navigation header.
  3. Input email into `#loginEmail`.
  4. Input password into `#loginPassword`.
  5. Click "Sign In" (`#loginForm button[type="submit"]`).
  6. Wait up to 5 seconds.
- **Expected Result**:
  - Nav bar displays "Hi, validuser".
  - "Logout" button is visible.
  - Page is redirected or local token is set in `localStorage`.
- **Actual Outcome**: Passed. The Selenium driver verified that the JWT token was successfully saved into `localStorage` under `leaf_auth_token`, and the navigation bar text updated to "Hi, validuser".

### TC-SEL-02: Invalid Login Attempt Handling
- **Component**: Login Page
- **Pre-conditions**: Local server running.
- **Test Data**:
  - Email: `unknown@example.com`
  - Password: `WrongPassword`
- **Execution Steps**:
  1. Navigate to `http://localhost:5000/`.
  2. Click "Login".
  3. Input incorrect credentials.
  4. Click "Sign In".
- **Expected Result**:
  - An error alert or validation text is shown.
  - Login fails and token is not set.
- **Actual Outcome**: Passed. The UI displayed a visible error block stating "Invalid email or password", the login network request failed with status code 400, and local storage remained empty.

### TC-SEL-03: End-to-End Plant Disease Analysis
- **Component**: Leaf Upload & Disease Inference
- **Pre-conditions**: User is successfully logged in.
- **Test Data**:
  - Plant Type Selection: `tomato`
  - Upload File: `sample_leaf.jpg` (configured for tomato early blight detection)
- **Execution Steps**:
  1. Click the "Analyze" button on home page or call `loadUpload()`.
  2. Select "Tomato" radio button option.
  3. Locate the file input element `#fileInput`.
  4. Send the absolute path of `sample_leaf.jpg` to the file input.
  5. Verify preview image `img#imagePreview` becomes visible.
  6. Click "Start Analysis" button.
  7. Wait for results block `#resultsSec` to display.
- **Expected Result**:
  - Analysis results section becomes visible (class `hidden` removed).
  - Disease name is extracted and confidence list shows percentage bars.
- **Actual Outcome**: Passed. The Selenium script uploaded the file successfully. The image preview became visible. Upon clicking analysis, the backend processed the image, returned the classification results, the results section was revealed, and the primary disease was correctly identified as Tomato Early Blight with 93% confidence.

---

## 3. Postman API Test Cases

### TC-API-01: User Registration Endpoints (`POST /register`)
- **Headers**: `Content-Type: application/json`
- **Body**: `{"username": "api_user", "email": "api_user@example.com", "password": "Password123"}`
- **Expected Result**:
  - Status Code is `201`.
  - Body contains `token` and `user` object.
  - Validation: Duplicates return `400` status with error string.
- **Actual Outcome**: Passed. The API returned status code 201 on initial registration with a valid JSON payload containing the JWT token. Re-submitting the same payload returned 400 Bad Request with the message "Username or email already exists".

### TC-API-02: User Authentication Endpoints (`POST /login`)
- **Headers**: `Content-Type: application/json`
- **Body**: `{"email": "api_user@example.com", "password": "Password123"}`
- **Expected Result**:
  - Status Code is `200`.
  - Token is returned and extracted to environment variable `jwt_token`.
- **Actual Outcome**: Passed. The login endpoint returned a 200 OK status. The response body successfully provided the token which was stored in the Postman environment collection as `jwt_token` for subsequent requests.

### TC-API-03: Leaf Analysis Request (`POST /analyze?type=mango`)
- **Headers**: `Authorization: Bearer {{jwt_token}}`
- **Body (form-data)**: `image` (binary file: `sample_leaf.jpg`)
- **Expected Result**:
  - Status Code is `200`.
  - Body returns analysis list containing `className`, `confidence`, and recommended `treatment`.
- **Actual Outcome**: Passed. The multi-part file upload returned a 200 OK response. The JSON body contained a structured list of classes, with Mango Anthracnose as the top result with 94.2% confidence and its corresponding agronomic treatment recommendations.

### TC-API-04: Retrieve Scan History (`GET /history`)
- **Headers**: `Authorization: Bearer {{jwt_token}}`
- **Expected Result**:
  - Status Code is `200`.
  - Body returns a JSON array of scans containing `timestamp`, `plantType`, and `result`.
- **Actual Outcome**: Passed. The history endpoint returned a 200 OK status code with a JSON list representing the user's historical scans, including timestamps, plant type (mango), and the diagnosed disease result.
