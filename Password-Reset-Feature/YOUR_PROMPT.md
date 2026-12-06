# AI Prompt – Password Reset Feature Integration

You are a senior TypeScript developer. I need to integrate a secure Password Reset feature into an existing TypeScript authentication system.

## Existing Project Structure

The existing project follows this structure:

src/
├── types/
│   └── auth.ts
├── services/
│   ├── userService.ts
│   ├── authService.ts
│   └── emailService.ts

## Existing Patterns & Architectural Conventions

* **Architecture:** Class-based services using Dependency Injection via constructors.
* **Asynchronous Patterns:** Consistent use of `async/await` returning typed `Promise<T>`.
* **TypeScript Strictness:** Strict mode enabled. Absolute ban on `any`. Define and use precise interfaces and types throughout.
* **Password Security:** Use `bcrypt` for user password hashing (`bcrypt.genSalt(10)` and `bcrypt.hash()`) and verification (`bcrypt.compare()`).

## Required Feature: Password Reset Workflow

Implement the end-to-end password reset flow across the appropriate services:

1. **Request Reset:** Accept an email address to initiate the reset process.
2. **Generate Token:** Generate a cryptographically secure random token (e.g., via `crypto.randomBytes(32).toString('hex')`).
3. **Send Reset Link:** Use the existing EmailService to send a password-reset link containing the plaintext reset token to the user's email. Never store the plaintext token in the database or user record.
4. **Validate Token:** Verify that the supplied token matches the stored token hash, is not expired, and has not been marked as used.
5. **Update Password:** Hash the new password with `bcrypt` (cost factor 10), update the user record, and mark the reset token as used/invalidated.

## Critical Security Requirements

* **Secure Token Generation:** Tokens must be generated using Node's native `crypto` module to ensure high entropy.
* **Hashed Token Storage:** NEVER store the raw token in the database or user record. Hash the token (e.g., using `crypto.createHash('sha256').update(token).digest('hex')`) before saving it to `passwordResetTokenHash`.
* **Strict Expiration:** Reset tokens must expire exactly 1 hour after generation (`Date.now() + 3600000`).
* **Single-Use Enforcement:** Tokens can only be redeemed once. Once consumed, the token must be cleared or marked as used.
* **Explicit Failure Handling:** 
  * Expired tokens must fail with a specific expiration error or rejection.
  * Invalid/tampered tokens must fail securely.
  * Non-existent user requests must fail safely without leaking account existence (mitigating user enumeration attacks).

## TypeScript & Code Quality Constraints

* Strict TypeScript: No `any`, no implicit types, no unsanitized type assertions (`as unknown as ...`).
* Follow existing Dependency Injection patterns: `AuthService` must take `UserService` and `EmailService` dependencies through its constructor.
* Declare all new types/interfaces in `src/types/auth.ts` (e.g., `PasswordResetRequest`, `PasswordResetPayload`, updated `User` interface fields).

## Required Test Coverage

The generated solution must directly facilitate and pass these six explicit test cases:

1. **Valid email → success:** Submitting a registered email triggers secure token generation, storage of the token hash, and an email dispatch.
2. **Valid token → password updated:** Providing a valid, active token and a new password successfully updates the user's hashed password and invalidates the token.
3. **Reuse token → already used:** Attempting to consume an already-used token fails with an invalid/used token error.
4. **Expired token → expired:** Attempting to consume a token past the 1-hour expiration threshold fails with an expiration error.
5. **Invalid token → invalid:** Providing a malformed or mismatched token string fails validation.
6. **Non-existent user → secure failure:** Requesting a reset for an unregistered email fails securely without exposing account non-existence or leaking system errors.

Please provide the complete, typed implementations for the updated interfaces, service method signatures, and logic.