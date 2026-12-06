import * as crypto from "crypto";
import * as bcrypt from "bcrypt";

// ============================================================
// TYPES
// ============================================================

export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;

  // Password reset fields
  passwordResetTokenHash?: string | null;
  passwordResetExpires?: Date | null;
  passwordResetUsedTokenHash?: string | null;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  error?: string;
}

export interface PasswordResetRequest {
  email: string;
}

export interface PasswordResetPayload {
  token: string;
  newPassword: string;
}

export interface ResetResult {
  success: boolean;
  message: string;
}

// ============================================================
// DATABASE INTERFACE
// ============================================================

interface Database {
  findUserByEmail(email: string): Promise<User | null>;

  findUserById(userId: string): Promise<User | null>;

  findUserByResetTokenHash(
    tokenHash: string
  ): Promise<User | null>;

  findUserByUsedTokenHash(
    tokenHash: string
  ): Promise<User | null>;

  updateUser(
    userId: string,
    updates: Partial<User>
  ): Promise<User>;
}

// ============================================================
// IN-MEMORY DATABASE
// Used only so this assignment implementation can be
// executed and tested independently.
// ============================================================

class InMemoryDatabase implements Database {
  private readonly users: Map<string, User> = new Map();

  constructor(initialUsers: User[]) {
    for (const user of initialUsers) {
      this.users.set(user.id, { ...user });
    }
  }

  async findUserByEmail(
    email: string
  ): Promise<User | null> {
    const normalizedEmail = email.trim().toLowerCase();

    for (const user of this.users.values()) {
      if (
        user.email.toLowerCase() === normalizedEmail
      ) {
        return { ...user };
      }
    }

    return null;
  }

  async findUserById(
    userId: string
  ): Promise<User | null> {
    const user = this.users.get(userId);

    return user ? { ...user } : null;
  }

  async findUserByResetTokenHash(
    tokenHash: string
  ): Promise<User | null> {
    for (const user of this.users.values()) {
      if (
        user.passwordResetTokenHash === tokenHash
      ) {
        return { ...user };
      }
    }

    return null;
  }

  async findUserByUsedTokenHash(
    tokenHash: string
  ): Promise<User | null> {
    for (const user of this.users.values()) {
      if (
        user.passwordResetUsedTokenHash === tokenHash
      ) {
        return { ...user };
      }
    }

    return null;
  }

  async updateUser(
    userId: string,
    updates: Partial<User>
  ): Promise<User> {
    const existingUser = this.users.get(userId);

    if (!existingUser) {
      throw new Error("User not found");
    }

    const updatedUser: User = {
      ...existingUser,
      ...updates
    };

    this.users.set(userId, updatedUser);

    return { ...updatedUser };
  }
}

// ============================================================
// USER SERVICE
// ============================================================

export class UserService {
  private readonly db: Database;

  constructor(db: Database) {
    this.db = db;
  }

  async findByEmail(
    email: string
  ): Promise<User | null> {
    return await this.db.findUserByEmail(email);
  }

  async findById(
    userId: string
  ): Promise<User | null> {
    return await this.db.findUserById(userId);
  }

  async findByResetTokenHash(
    tokenHash: string
  ): Promise<User | null> {
    return await this.db.findUserByResetTokenHash(
      tokenHash
    );
  }

  async findByUsedTokenHash(
    tokenHash: string
  ): Promise<User | null> {
    return await this.db.findUserByUsedTokenHash(
      tokenHash
    );
  }

  async updateUser(
    userId: string,
    updates: Partial<User>
  ): Promise<User> {
    return await this.db.updateUser(
      userId,
      updates
    );
  }
}

// ============================================================
// EMAIL SERVICE
// ============================================================

export class EmailService {
  private lastResetToken: string | null = null;

  async sendPasswordResetEmail(
    email: string,
    resetToken: string
  ): Promise<void> {
    /*
     * In a real application this would use the existing
     * email provider.
     *
     * The plaintext token is sent through the email,
     * but it is NOT stored in the User object.
     */

    this.lastResetToken = resetToken;

    const resetLink =
      `https://example.com/reset-password?token=${encodeURIComponent(
        resetToken
      )}`;

    console.log(
      `Password reset email sent to: ${email}`
    );

    console.log(
      `Reset link: ${resetLink}`
    );
  }

  /*
   * Test helper used only to obtain the token that would
   * have been delivered by email.
   */
  getLastResetToken(): string | null {
    return this.lastResetToken;
  }
}

// ============================================================
// AUTH SERVICE
// ============================================================

export class AuthService {
  private readonly userService: UserService;
  private readonly emailService: EmailService;

  private readonly SALT_ROUNDS = 10;

  private readonly ONE_HOUR_IN_MS =
    60 * 60 * 1000;

  constructor(
    userService: UserService,
    emailService: EmailService
  ) {
    this.userService = userService;
    this.emailService = emailService;
  }

  // ==========================================================
  // EXISTING LOGIN
  // ==========================================================

  async login(
    request: LoginRequest
  ): Promise<AuthResponse> {

    const user =
      await this.userService.findByEmail(
        request.email
      );

    if (!user) {
      return {
        success: false,
        error: "User not found"
      };
    }

    const valid =
      await this.comparePassword(
        request.password,
        user.passwordHash
      );

    if (!valid) {
      return {
        success: false,
        error: "Invalid password"
      };
    }

    return {
      success: true,
      token: this.generateAuthToken()
    };
  }

  // ==========================================================
  // REQUEST PASSWORD RESET
  // ==========================================================

  async requestPasswordReset(
    request: PasswordResetRequest
  ): Promise<ResetResult> {

    const user =
      await this.userService.findByEmail(
        request.email
      );

    /*
     * Do not reveal whether the email exists.
     * This prevents account enumeration.
     */

    if (!user) {
      return {
        success: true,
        message:
          "If the email exists, a password reset link has been sent."
      };
    }

    // Generate secure random token
    const resetToken =
      crypto.randomBytes(32).toString("hex");

    // Store only the hash
    const tokenHash =
      this.hashResetToken(resetToken);

    // Exactly one hour
    const expiresAt =
      new Date(
        Date.now() + this.ONE_HOUR_IN_MS
      );

    await this.userService.updateUser(
      user.id,
      {
        passwordResetTokenHash: tokenHash,
        passwordResetExpires: expiresAt,
        passwordResetUsedTokenHash: null
      }
    );

    // Send plaintext token only through email
    await this.emailService.sendPasswordResetEmail(
      user.email,
      resetToken
    );

    return {
      success: true,
      message:
        "If the email exists, a password reset link has been sent."
    };
  }

  // ==========================================================
  // RESET PASSWORD
  // ==========================================================

  async resetPassword(
    payload: PasswordResetPayload
  ): Promise<ResetResult> {

    const token =
      payload.token.trim();

    if (!token) {
      return {
        success: false,
        message: "Invalid token"
      };
    }

    if (!payload.newPassword) {
      return {
        success: false,
        message:
          "New password is required"
      };
    }

    // Hash supplied token
    const tokenHash =
      this.hashResetToken(token);

    // First check active token
    const user =
      await this.userService.findByResetTokenHash(
        tokenHash
      );

    // If not active, check whether it was already used
    if (!user) {

      const usedUser =
        await this.userService.findByUsedTokenHash(
          tokenHash
        );

      if (usedUser) {
        return {
          success: false,
          message: "Token already used"
        };
      }

      return {
        success: false,
        message: "Invalid token"
      };
    }

    // Check expiry
    if (
      !user.passwordResetExpires ||
      user.passwordResetExpires.getTime() <=
        Date.now()
    ) {

      await this.userService.updateUser(
        user.id,
        {
          passwordResetTokenHash: null,
          passwordResetExpires: null
        }
      );

      return {
        success: false,
        message: "Token expired"
      };
    }

    // Hash new password using bcrypt
    const newPasswordHash =
      await this.hashPassword(
        payload.newPassword
      );

    /*
     * Consume the token.
     *
     * The token hash is moved to the used-token field.
     * The plaintext token is never stored.
     */

    await this.userService.updateUser(
      user.id,
      {
        passwordHash: newPasswordHash,

        passwordResetTokenHash: null,

        passwordResetExpires: null,

        passwordResetUsedTokenHash:
          tokenHash
      }
    );

    return {
      success: true,
      message:
        "Password reset successful"
    };
  }

  // ==========================================================
  // PASSWORD HASHING
  // ==========================================================

  private async hashPassword(
    password: string
  ): Promise<string> {

    const salt =
      await bcrypt.genSalt(
        this.SALT_ROUNDS
      );

    return await bcrypt.hash(
      password,
      salt
    );
  }

  // ==========================================================
  // PASSWORD COMPARISON
  // ==========================================================

  private async comparePassword(
    password: string,
    passwordHash: string
  ): Promise<boolean> {

    return await bcrypt.compare(
      password,
      passwordHash
    );
  }

  // ==========================================================
  // RESET TOKEN HASHING
  // ==========================================================

  private hashResetToken(
    token: string
  ): string {

    return crypto
      .createHash("sha256")
      .update(token, "utf8")
      .digest("hex");
  }

  // ==========================================================
  // AUTH TOKEN
  // ==========================================================

  private generateAuthToken(): string {

    return crypto
      .randomBytes(32)
      .toString("hex");
  }
}

// ============================================================
// DEMO SETUP
// ============================================================

export async function createTestApplication() {

  const passwordHash =
    await bcrypt.hash(
      "OldPassword@123",
      10
    );

  const database =
    new InMemoryDatabase([
      {
        id: "U001",
        email: "user@example.com",
        passwordHash,
        createdAt: new Date(),

        passwordResetTokenHash: null,
        passwordResetExpires: null,
        passwordResetUsedTokenHash: null
      }
    ]);

  const userService =
    new UserService(database);

  const emailService =
    new EmailService();

  const authService =
    new AuthService(
      userService,
      emailService
    );

  return {
    userService,
    emailService,
    authService
  };
}