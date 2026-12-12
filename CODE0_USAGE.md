# Code0 Usage Documentation

Code0 was used as a development assistant during the development and testing of TaskFlow, a MERN stack task management application.

## Activity 1 – Project Structure Analysis

**Task given to Code0:**

Analyze the TaskFlow project structure and explain the responsibilities of the frontend, backend, routes, controllers, models, and database.

**Purpose:** Understand the overall application architecture and how the frontend communicates with the backend.

**Independent Verification:** Reviewed the actual project folders and files and compared them with Code0's explanation.

**Outcome:** Understood the application structure and the data flow from the React frontend through Express APIs and Mongoose to MongoDB.

## Activity 2 – Backend Security and Validation Review

**Task given to Code0:**

Review the backend model, controller, routes, and server configuration. Identify validation, error-handling, and security issues without modifying the code.

**Purpose:** Identify potential backend issues before final testing.

**Independent Verification:** Compared the findings with the existing backend implementation.

**Outcome:** Identified issues including missing request validation, invalid MongoDB ID handling, internal error-message exposure, permissive CORS, and the absence of authentication.

## Activity 3 – Backend Validation and Error Handling Improvements

**Task given to Code0:**

Improve request validation and error handling in the task controller while preserving the existing API structure and successful response formats.

**Purpose:** Make backend API handling more reliable and handle invalid requests safely.

**Independent Verification:** Reviewed the controller changes and checked the reported targeted tests and JavaScript syntax validation.

**Outcome:** Updated only `server/controllers/taskController.js`. Added request-body validation, unsupported-field checks, title type validation, MongoDB ObjectId validation, and appropriate 400, 404, and 500 error responses.

## Activity 4 – REST API Testing

**Task given to Code0:**

Test the TaskFlow REST API for successful CRUD operations, invalid inputs, malformed IDs, and nonexistent task IDs.

**Purpose:** Verify the backend API behavior and identify potential failures.

**Independent Verification:** Reviewed the test results and confirmed that the temporary test task was deleted.

**Outcome:** Code0 executed 16 API checks covering GET, POST, PUT, and DELETE operations, including validation and error scenarios. All 16 checks passed.

## Activity 5 – Final Code Quality Review

**Task given to Code0:**

Review the frontend, backend, and project configuration for code quality, build issues, and deployment limitations without making changes.

**Purpose:** Identify remaining issues before submitting the project.

**Independent Verification:** Reviewed the findings and independently fixed the ESLint issue in `client/src/App.jsx`. Verified the frontend using the lint and production build commands.

**Outcome:** Identified deployment considerations such as the hardcoded API URL, permissive CORS, missing authentication, and the lack of automated test scripts. The ESLint check and production build passed after the fix.

## Reflection

Code0 supported project understanding, backend review, implementation, API testing, and final quality checks. Its suggestions and code changes were reviewed against the actual project. I independently verified the application workflows in the browser and checked the frontend lint and build results before submission.