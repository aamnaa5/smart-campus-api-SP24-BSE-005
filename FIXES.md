
## **Bug 1: Missing Comma**

- **File:** `src/models/Request.js`
- **Problem:** A comma was missing after the priority field, which caused a syntax error.
- **Fix:** Added the missing comma so the code works correctly.

## **Bug 2: Assignment Instead of Comparison**

- **File:** `src/middleware/auth.js`
- **Problem:** The code was using `=` instead of `===`. Because of this, every logged-in user was treated as an admin, even if they were a student.
- **Fix:** Replaced `=` with `===` so only actual admins can access admin-only routes. Students now get a 403 error.

## **Bug 3: Missing Ownership Check**

- **File:** `src/routes/requests.js`
- **Problem:** Any logged-in student could view another student's request by entering its ID.
- **Fix:** Added an ownership check so students can only view their own requests. Admins can still view all requests.

## **Bug 4: Incorrect Status Workflow**

- **File:** `src/utils/workflow.js`
- **Problem:** A request could skip important status steps. For example, it could move directly from Submitted to Closed.
- **Fix:** Updated the code so a request can only move to the next status, one step at a time.

## **Bug 5: Incorrect Unresolved Request Count**

- **File:** `src/routes/requests.js`
- **Problem:** Closed requests were also being counted as unresolved requests.
- **Fix:** Updated the condition to exclude both Resolved and Closed requests from the unresolved count.

## **Bug 6: Error Handler Problem**

- **File:** `src/middleware/errorHandler.js`
- **Problem:** The API was showing detailed error information, including stack traces. It was also treating some database errors as server errors.
- **Fix:** Removed stack traces from responses and added proper error handling. Invalid data now returns 400, duplicate records return 409, and unexpected errors return a general 500 message.

## **Bug 7: Password Hash Exposure**

- **File:** `src/models/User.js`
- **Problem:** The API was returning users' hashed passwords in its responses. Even though passwords were hashed, they should never be visible.
- **Fix:** Added a JSON transformation to automatically remove the password field whenever user data is returned by the API.

## **Warning 1: Duplicate Email Index**

- **File:** `src/models/User.js`
- **Problem:** The email field had an index defined twice, which caused a Mongoose warning.
- **Fix:** Removed the extra index so the email field is indexed only once.

