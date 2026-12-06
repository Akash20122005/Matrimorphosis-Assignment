# Learning Notes - Password Reset Feature Integration

## 1. What I Learned

This assignment helped me understand how a real-world TypeScript feature is planned, implemented, validated, integrated, and tested instead of writing code without first understanding the existing application.

I learned that a new feature should follow the existing architecture and coding patterns instead of replacing existing services or structures.

## 2. Understanding the Existing Code

The existing application follows a service-based architecture.

The main patterns I identified were:

- TypeScript interfaces are used to define application data.
- `UserService` handles user-related database operations.
- `AuthService` handles authentication logic.
- `EmailService` handles email-related functionality.
- `async` and `await` are used for asynchronous operations.
- Methods return typed `Promise<T>` values.
- bcrypt is already used for secure password hashing.
- Dependency injection is used between services.

The password reset feature was designed to follow these existing patterns.

## 3. Password Reset Workflow

The password reset workflow contains the following steps:

1. The user requests a password reset using their email address.
2. The system searches for the user.
3. If the user exists, a secure random reset token is generated.
4. The token is hashed before being stored.
5. The token is given an expiration time of exactly one hour.
6. The plaintext token is sent to the user's email through `EmailService`.
7. The user submits the token and a new password.
8. The submitted token is hashed and compared with the stored token hash.
9. The token expiry is checked.
10. The new password is hashed using bcrypt.
11. The password is updated.
12. The reset token is invalidated so it cannot be reused.

## 4. Security Concepts Learned

### Secure Token Generation

I learned that password reset tokens should be generated using a cryptographically secure random generator.

The implementation uses:

```ts
crypto.randomBytes(32).toString("hex")
```

This provides a high-entropy reset token.

### Token Hashing

The plaintext reset token should not be stored in the user record.

The implementation stores a SHA-256 hash of the token:

```ts
crypto
  .createHash("sha256")
  .update(token, "utf8")
  .digest("hex")
```

The plaintext token is only used to construct the reset link sent through email.

### Token Expiration

The reset token is valid for exactly one hour.

The implementation uses:

```ts
60 * 60 * 1000
```

and checks the expiry boundary using:

```ts
passwordResetExpires.getTime() <= Date.now()
```

### One-Time Token Usage

After a successful password reset, the active reset token is removed and the token is marked as used.

This prevents the same reset token from being used again.

### Password Hashing

The new password follows the existing bcrypt approach with 10 salt rounds.

```ts
const salt = await bcrypt.genSalt(10);
const passwordHash = await bcrypt.hash(password, salt);
```

## 5. Secure Handling of Non-Existent Users

I learned that the application should not reveal whether a particular email address is registered.

For a non-existent user, the implementation returns the same general response:

```text
If the email exists, a password reset link has been sent.
```

This helps prevent user enumeration.

## 6. AI Code Validation

The assignment also taught me that AI-generated code should not be accepted without validation.

The generated implementation was checked for:

- Secure token generation
- Token hashing
- Plaintext token storage
- One-hour expiration
- Token reuse prevention
- Password hashing
- Invalid token handling
- Non-existent user handling
- Compatibility with the existing architecture

Several issues were identified in the initial AI-generated code, including removal of the existing `createdAt` field, incomplete already-used-token handling, an expiry-boundary issue, replacement of the existing database architecture, and non-atomic token consumption.

These issues were addressed before the final implementation was tested.

## 7. TypeScript Concepts Learned

This assignment improved my understanding of:

- Interfaces
- Optional properties
- `Partial<T>`
- Classes
- Access modifiers
- Dependency injection
- `async` / `await`
- `Promise<T>`
- Typed service methods
- Error handling
- Node.js modules
- TypeScript compilation

I also learned the importance of preserving existing types when extending an application.

## 8. Testing and Debugging

The implementation was compiled using the TypeScript compiler and tested using a separate test runner.

The six required test cases were:

1. Valid email reset request
2. Valid token password reset
3. Reuse of an already-used token
4. Expired token
5. Invalid token
6. Non-existent user

All six tests passed successfully.

Final test result:

```text
6 / 6 tests passed
Overall Status: PASS
```

## 9. Important Development Lessons

### Preserve Existing Architecture

A new feature should integrate with existing services rather than unnecessarily replacing them.

### Validate AI-Generated Code

AI-generated code can contain logical, architectural, or security issues. It must be reviewed and tested before integration.

### Security Requirements Must Be Explicitly Tested

Security features such as token expiration, token hashing, and one-time use should not only be implemented but also tested.

### Compilation Is Not Enough

A program can compile successfully but still fail at runtime. Therefore, both compilation and functional testing are necessary.

### Test Edge Cases

Invalid tokens, expired tokens, reused tokens, and non-existent users are important edge cases for a password reset system.

## 10. Key Takeaways

The main lessons I gained from this assignment are:

- Understand the existing code before implementing a new feature.
- Follow existing architectural and coding patterns.
- Never store password reset tokens in plaintext.
- Generate reset tokens using secure randomness.
- Set and validate token expiration.
- Ensure reset tokens can only be used once.
- Hash passwords using the application's established bcrypt approach.
- Do not reveal whether an email belongs to a registered user.
- Validate AI-generated code before integration.
- Compile and execute tests instead of relying only on static code inspection.
- Document the implementation, validation, and testing process clearly.

## 11. Overall Learning

This workflow helped me understand how a real development task moves from requirement analysis to AI-assisted implementation, validation, integration, testing, debugging, and documentation.

It also showed me that using AI effectively requires human review and verification, especially for security-sensitive features such as password reset functionality.
