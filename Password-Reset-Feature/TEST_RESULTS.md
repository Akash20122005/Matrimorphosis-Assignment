# Password Reset Feature - Test Results

## 1. Testing Objective

The password reset implementation was tested against all six test cases specified in the assignment.

The tests verify password reset requests, token validation, token reuse prevention, token expiry, invalid-token handling, and secure handling of non-existent users.

---

## 2. Test Environment

* **Runtime:** Node.js v22.20.0
* **Language:** TypeScript
* **Test execution:** TypeScript compiled to JavaScript using `tsc`
* **Test runner:** `TEST_RUNNER.ts`

### Compilation Command

```bash
npx tsc TEST_RUNNER.ts --target ES2020 --module commonjs --esModuleInterop --skipLibCheck
```

### Execution Command

```bash
node TEST_RUNNER.js
```

---

## 3. Test Cases

### TEST 1 — Valid Email Reset Request

* **Input:**
  * **Email:** `user@example.com`
* **Expected Result:**
  * The password reset request should succeed and a reset link should be prepared for the user's email.
* **Actual Result:**
  ```json
  {
    "success": true,
    "message": "If the email exists, a password reset link has been sent."
  }
  ```
* **Status:** `PASS`

---

### TEST 2 — Valid Token Resets Password

* **Input:**
  * **Token:** Valid reset token
  * **New password:** `NewPassword@123`
* **Expected Result:**
  * The password should be updated successfully.
* **Actual Result:**
  ```json
  {
    "success": true,
    "message": "Password reset successful"
  }
  ```
* **Status:** `PASS`

---

### TEST 3 — Reuse Already-Used Token

* **Input:**
  * The same reset token used successfully in TEST 2 was submitted again.
* **Expected Result:**
  * The token should not be accepted again and should return an already-used message.
* **Actual Result:**
  ```json
  {
    "success": false,
    "message": "Token already used"
  }
  ```
* **Status:** `PASS`

---

### TEST 4 — Expired Token

* **Input:**
  * A reset token was created and its expiry time was changed to a time in the past for testing.
* **Expected Result:**
  * The expired token should be rejected.
* **Actual Result:**
  ```json
  {
    "success": false,
    "message": "Token expired"
  }
  ```
* **Status:** `PASS`

---

### TEST 5 — Invalid Token

* **Input:**
  * `this-is-an-invalid-token`
* **Expected Result:**
  * The invalid token should be rejected.
* **Actual Result:**
  ```json
  {
    "success": false,
    "message": "Invalid token"
  }
  ```
* **Status:** `PASS`

---

### TEST 6 — Non-Existent User

* **Input:**
  * **Email:** `doesnotexist@example.com`
* **Expected Result:**
  * The system should not reveal whether the email is registered.
* **Actual Result:**
  ```json
  {
    "success": true,
    "message": "If the email exists, a password reset link has been sent."
  }
  ```
* **Status:** `PASS`

---

## 4. Test Summary

| Test Case | Expected Behaviour | Result |
| :--- | :--- | :---: |
| **TEST 1** | Valid email reset request succeeds | **PASS** |
| **TEST 2** | Valid token updates password | **PASS** |
| **TEST 3** | Reused token is rejected | **PASS** |
| **TEST 4** | Expired token is rejected | **PASS** |
| **TEST 5** | Invalid token is rejected | **PASS** |
| **TEST 6** | Non-existent user handled securely | **PASS** |

### Overall Result

* **Passed:** 6 / 6 tests passed
* **Overall Status:** **PASS**

---

## 5. Conclusion

All six password reset test cases required by the assignment were executed successfully.

The implementation successfully demonstrated:

* Secure password reset token generation
* Password reset request handling
* Password update using a valid token
* One-time token usage
* Token expiry validation
* Invalid token rejection
* Secure handling of non-existent users