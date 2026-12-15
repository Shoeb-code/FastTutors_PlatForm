/**
 * One-time CLI script to create or promote a FastTutors Admin user without hardcoding secrets.
 *
 * Usage:
 *   cd backend
 *   ADMIN_NAME="Site Admin" ADMIN_EMAIL="admin@example.com" ADMIN_PHONE="9000000000" ADMIN_PASSWORD="StrongPassword123!" node src/modules/admin/seedAdmin.js
 */

import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { env } from "../../app/config/env.js";
import User from "../auth/auth.model.js";

async function run() {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  const name = (process.env.ADMIN_NAME || "FastTutors Admin").trim();
  const phone = (process.env.ADMIN_PHONE || "9999900000").trim();

  if (!email || !password) {
    console.error(
      "Missing ADMIN_EMAIL or ADMIN_PASSWORD environment variables. Refusing to seed hardcoded credentials."
    );
    process.exit(1);
  }

  if (password.length < 8) {
    console.error("ADMIN_PASSWORD must be at least 8 characters long.");
    process.exit(1);
  }

  await mongoose.connect(env.MONGO_URI);

  const hashedPassword = await bcrypt.hash(password, 12);
  const existing = await User.findOne({ email }).select("+password");

  if (existing) {
    existing.role = "admin";
    existing.status = "active";
    existing.isEmailVerified = true;
    existing.password = hashedPassword;
    await existing.save();
    console.log(`Updated existing account "${email}" with role="admin".`);
  } else {
    await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
      role: "admin",
      isEmailVerified: true,
      status: "active",
      isProfileCompleted: true,
    });
    console.log(`Created new admin account "${email}".`);
  }

  await mongoose.disconnect();
}

run().catch((err) => {
  console.error("Admin bootstrap failed:", err.message);
  process.exit(1);
});
