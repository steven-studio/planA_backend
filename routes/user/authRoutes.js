import express from "express";
const router = express.Router();

import {
  registerUser,
  verifyOtp,
  completeProfile,
  resendOtp,
  loginUser,
  forgotPassword,
  resetPassword,
  updateUser,
  changePassword,
  deleteUser,
  getUsers,
  getUsersById,
  adminChangePassword,
  updateUserByAdmin,
  adminResetPassword,
} from "../../controller/user/authController.js";

import { verifyUser } from "../../middleware/user/auth.js";

// =============================================
// NEW OTP-based Registration Flow (Public routes)
// =============================================
/**
 * @openapi
 * /api/user/register:
 *   post:
 *     tags:
 *       - User Auth
 *     summary: "Register new user (Step 1: Email only)"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: OTP sent.
 */
router.post("/register", registerUser); // Step 1: Email only
/**
 * @openapi
 * /api/user/verify-otp:
 *   post:
 *     tags:
 *       - User Auth
 *     summary: Verify OTP code
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               otp:
 *                 type: string
 *     responses:
 *       200:
 *         description: OTP verified successfully
 */
router.post("/verify-otp", verifyOtp); // Step 2: Verify OTP
/**
 * @openapi
 * /api/user/resend-otp:
 *   post:
 *     tags:
 *       - User Auth
 *     summary: "Resend OTP to user"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: "test@example.com"
 *     responses:
 *       200:
 *         description: "OTP resent successfully"
 */
router.post("/resend-otp", resendOtp); // Resend OTP if needed

// Profile completion (requires token from OTP verification)
/**
 * @openapi
 * /api/user/complete-profile:
 *   post:
 *     tags:
 *       - User Profile
 *     summary: Complete user profile (after OTP)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *     responses:
 *       200:
 *         description: Profile completed
 */
router.post("/complete-profile", verifyUser, completeProfile); // Step 3: Complete profile

// =============================================
// Existing routes (Public)
// =============================================
/**
 * @openapi
 * /api/user/login:
 *   post:
 *     tags:
 *       - User Auth
 *     summary: User login
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login success
 */
router.post("/login", loginUser);
/**
 * @openapi
 * /api/user/get:
 *   get:
 *     tags:
 *       - User Management
 *     summary: "Get all users"
 *     responses:
 *       200:
 *         description: "List of all users"
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   phone:
 *                     type: string
 *                   email:
 *                     type: string
 */
router.get("/get", getUsers);
/**
 * @openapi
 * /api/user/get/{id}:
 *   get:
 *     tags:
 *       - User Management
 *     summary: "Get user by ID"
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: "User ID"
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: "User data retrieved successfully"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 _id:
 *                   type: string
 *                 name:
 *                   type: string
 *                 phone:
 *                   type: string
 *                 email:
 *                   type: string
 *       404:
 *         description: "User not found"
 */
router.get("/get/:id", getUsersById);
/**
 * @openapi
 * /api/user/forgot:
 *   post:
 *     tags:
 *       - User Auth
 *     summary: "Initiate forgot password flow"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: "test@example.com"
 *     responses:
 *       200:
 *         description: "Password reset link or OTP sent"
 *       404:
 *         description: "User not found"
 */
router.post("/forgot", forgotPassword);
/**
 * @openapi
 * /api/user/reset-password:
 *   put:
 *     tags:
 *       - User Auth
 *     summary: "Reset password with token or OTP"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               token:
 *                 type: string
 *                 example: "reset-token-or-otp"
 *               newPassword:
 *                 type: string
 *                 example: "newPassword123"
 *     responses:
 *       200:
 *         description: "Password reset successfully"
 *       400:
 *         description: "Invalid or expired token"
 */
router.put("/reset-password", resetPassword);
/**
 * @openapi
 * /api/user/admin/update/{id}:
 *   put:
 *     tags:
 *       - Admin User Management
 *     summary: "Admin update user data by ID"
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: "User ID"
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: true
 *     responses:
 *       200:
 *         description: "User updated successfully by admin"
 *       404:
 *         description: "User not found"
 */
router.put("/admin/update/:id", updateUserByAdmin);
/**
 * @openapi
 * /api/user/admin/change-password/{id}:
 *   put:
 *     tags:
 *       - Admin User Management
 *     summary: "Admin change user password by ID"
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: "User ID"
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               newPassword:
 *                 type: string
 *                 example: "newPassword123"
 *     responses:
 *       200:
 *         description: "Password changed successfully by admin"
 *       404:
 *         description: "User not found"
 */
router.put("/admin/change-password/:id", adminChangePassword);
/**
 * @openapi
 * /api/user/admin/reset-password/{id}:
 *   put:
 *     tags:
 *       - Admin User Management
 *     summary: "Admin reset user password by ID"
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: "User ID"
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: "Password reset successfully by admin"
 *       404:
 *         description: "User not found"
 */
router.put("/admin/reset-password/:id", adminResetPassword);
/**
 * @openapi
 * /api/user/change-password/{id}:
 *   put:
 *     tags:
 *       - User Profile
 *     summary: "User change own password"
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: "User ID"
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               oldPassword:
 *                 type: string
 *               newPassword:
 *                 type: string
 *     responses:
 *       200:
 *         description: "Password changed successfully"
 *       400:
 *         description: "Old password incorrect"
 *       401:
 *         description: "Unauthorized"
 */
router.put("/change-password/:id", changePassword);

// =============================================
// Protected routes (require full authentication + profile completion)
// =============================================
/**
 * @openapi
 * /api/user/update/{id}:
 *   put:
 *     tags:
 *       - User Profile
 *     summary: "Update user profile by ID"
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: "User ID"
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             additionalProperties: true
 *     responses:
 *       200:
 *         description: "User profile updated successfully"
 *       401:
 *         description: "Unauthorized"
 *       404:
 *         description: "User not found"
 */
router.put("/update/:id", verifyUser, updateUser);
/**
 * @openapi
 * /api/user/delete/{id}:
 *   delete:
 *     tags:
 *       - User Profile
 *     summary: "Delete user account by ID"
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: "User ID"
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: "User deleted successfully"
 *       401:
 *         description: "Unauthorized"
 *       404:
 *         description: "User not found"
 */
router.delete("/delete/:id", verifyUser, deleteUser);

export default router;
