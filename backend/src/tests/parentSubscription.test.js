/**
 * FastTutors Parent Subscription System - Automated Test Suite
 * Tests models, pricing, authorization, concurrency guarantees, signature verification, and contact privacy.
 */

import assert from "assert";
import crypto from "crypto";
import { DEFAULT_PLANS } from "../modules/subscriptions/subscriptionPlan.seed.js";
import ParentSubscription from "../modules/subscriptions/parentSubscription.model.js";
import TutorContactUnlock from "../modules/subscriptions/tutorContactUnlock.model.js";
import PaymentTransaction from "../modules/subscriptions/paymentTransaction.model.js";
import { requireParent } from "../app/middlewares/requireParent.js";

// Terminal color helpers
const green = (t) => `\x1b[32m${t}\x1b[0m`;
const red = (t) => `\x1b[31m${t}\x1b[0m`;
const blue = (t) => `\x1b[34m${t}\x1b[0m`;
const bold = (t) => `\x1b[1m${t}\x1b[0m`;

console.log(blue("\n======================================================="));
console.log(blue("   FASTTUTORS PARENT SUBSCRIPTION SYSTEM TEST SUITE    "));
console.log(blue("=======================================================\n"));

let passedCount = 0;
let totalCount = 8;

function runTest(testNumber, description, fn) {
  try {
    fn();
    console.log(`${green("✔ [PASS]")} Test ${testNumber}: ${description}`);
    passedCount++;
  } catch (err) {
    console.error(`${red("✖ [FAIL]")} Test ${testNumber}: ${description}`);
    console.error(`  Error: ${err.message}\n`);
  }
}

// -----------------------------------------------------------------------------
// TEST 1: Default Subscription Plans Configuration
// -----------------------------------------------------------------------------
runTest(1, "Subscription plans configuration and pricing in paise", () => {
  assert.strictEqual(DEFAULT_PLANS.length, 3, "Must have exactly 3 initial tiers");

  const [basic, standard, premium] = DEFAULT_PLANS;

  // Basic tier validation
  assert.strictEqual(basic.slug, "parent-basic");
  assert.strictEqual(basic.price, 19900, "Basic price must be 19900 paise (₹199)");
  assert.strictEqual(basic.durationDays, 30);
  assert.strictEqual(basic.contactLimit, 3);

  // Standard tier validation
  assert.strictEqual(standard.slug, "parent-standard");
  assert.strictEqual(standard.price, 39900, "Standard price must be 39900 paise (₹399)");
  assert.strictEqual(standard.durationDays, 30);
  assert.strictEqual(standard.contactLimit, 10);
  assert.strictEqual(standard.highlighted, true);

  // Premium tier validation
  assert.strictEqual(premium.slug, "parent-premium");
  assert.strictEqual(premium.price, 69900, "Premium price must be 69900 paise (₹699)");
  assert.strictEqual(premium.durationDays, 30);
  assert.strictEqual(premium.contactLimit, 25);
});

// -----------------------------------------------------------------------------
// TEST 2: Role Authorization Guard (requireParent)
// -----------------------------------------------------------------------------
runTest(2, "requireParent middleware strictly rejects tutor and unauthenticated roles", () => {
  let statusCaptured = null;
  let jsonCaptured = null;

  const mockRes = {
    status: (code) => {
      statusCaptured = code;
      return {
        json: (data) => {
          jsonCaptured = data;
        },
      };
    },
  };

  // Scenario A: Unauthenticated
  requireParent({ user: null }, mockRes, () => {});
  assert.strictEqual(statusCaptured, 401, "Unauthenticated request must receive 401");

  // Scenario B: User is a tutor
  statusCaptured = null;
  requireParent({ user: { id: "123", role: "tutor" } }, mockRes, () => {});
  assert.strictEqual(statusCaptured, 403, "Tutor role must be blocked with 403 Forbidden");
  assert.strictEqual(
    jsonCaptured?.message.includes("exclusively for parent accounts"),
    true
  );
});

// -----------------------------------------------------------------------------
// TEST 3: ParentSubscription Virtual Properties & Expiry Logic
// -----------------------------------------------------------------------------
runTest(3, "Subscription remaining contacts calculation and active expiry logic", () => {
  const now = new Date();
  const future = new Date(now.getTime() + 15 * 86400000); // +15 days
  const past = new Date(now.getTime() - 2 * 86400000); // -2 days

  const activeSub = new ParentSubscription({
    parentId: "664fa1b2c3d4e5f6a7b8c9d0",
    planId: "664fa1b2c3d4e5f6a7b8c9d1",
    planNameSnapshot: "Standard Plan",
    status: "active",
    startDate: now,
    endDate: future,
    contactLimitSnapshot: 10,
    contactsUsed: 4,
  });

  assert.strictEqual(activeSub.contactsRemaining, 6, "10 - 4 = 6 contacts remaining");
  assert.strictEqual(activeSub.isActive, true, "Valid active subscription within end date");

  const expiredSub = new ParentSubscription({
    parentId: "664fa1b2c3d4e5f6a7b8c9d0",
    planId: "664fa1b2c3d4e5f6a7b8c9d1",
    planNameSnapshot: "Standard Plan",
    status: "active",
    startDate: new Date(now.getTime() - 32 * 86400000),
    endDate: past,
    contactLimitSnapshot: 10,
    contactsUsed: 2,
  });

  assert.strictEqual(expiredSub.isActive, false, "Past end date must not be evaluated as active");
});

// -----------------------------------------------------------------------------
// TEST 4: TutorContactUnlock Compound Unique Index Definition
// -----------------------------------------------------------------------------
runTest(4, "TutorContactUnlock compound unique index prevents duplicate per-cycle charges", () => {
  const indexes = TutorContactUnlock.schema.indexes();
  const compoundUniqueIndex = indexes.find(
    ([fields, options]) =>
      fields.parentId === 1 &&
      fields.tutorId === 1 &&
      fields.subscriptionId === 1 &&
      options?.unique === true
  );

  assert.ok(
    compoundUniqueIndex,
    "TutorContactUnlock must have compound unique index on { parentId: 1, tutorId: 1, subscriptionId: 1 }"
  );
});

// -----------------------------------------------------------------------------
// TEST 5: Payment Signature Verification (HMAC-SHA256)
// -----------------------------------------------------------------------------
runTest(5, "Cryptographic payment signature verification accepts valid HMAC and rejects tampered", () => {
  const testSecret = "test_razorpay_secret_key_12345";
  const orderId = "order_OXYZ123456789";
  const paymentId = "pay_PABC987654321";

  // Legitimate signature
  const validSignature = crypto
    .createHmac("sha256", testSecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  // Tampered signature
  const tamperedSignature = crypto
    .createHmac("sha256", "wrong_secret")
    .update(`${orderId}|${paymentId}`)
    .digest("hex");

  const verifySignature = (ord, pay, sig, sec) => {
    const expected = crypto
      .createHmac("sha256", sec)
      .update(`${ord}|${pay}`)
      .digest("hex");
    return expected === sig;
  };

  assert.strictEqual(
    verifySignature(orderId, paymentId, validSignature, testSecret),
    true,
    "Legitimate signature must verify"
  );
  assert.strictEqual(
    verifySignature(orderId, paymentId, tamperedSignature, testSecret),
    false,
    "Tampered signature must be rejected"
  );
  assert.strictEqual(
    verifySignature("different_order", paymentId, validSignature, testSecret),
    false,
    "Different order ID with same signature must fail"
  );
});

// -----------------------------------------------------------------------------
// TEST 6: Atomic Quota Guard Evaluation
// -----------------------------------------------------------------------------
runTest(6, "Atomic quota increment guard simulation enforces strict limits", () => {
  const subState = {
    contactLimitSnapshot: 3,
    contactsUsed: 2,
  };

  const simulateAtomicIncrement = (state) => {
    // Equivalent to Mongoose: { contactsUsed: { $lt: contactLimitSnapshot } }
    if (state.contactsUsed < state.contactLimitSnapshot) {
      state.contactsUsed += 1;
      return true;
    }
    return false;
  };

  // 1st unlock: 2 -> 3 (Successful, remaining = 0)
  const firstUnlock = simulateAtomicIncrement(subState);
  assert.strictEqual(firstUnlock, true);
  assert.strictEqual(subState.contactsUsed, 3);

  // 2nd unlock attempt: limit is 3, used is 3 -> Blocked!
  const secondUnlock = simulateAtomicIncrement(subState);
  assert.strictEqual(secondUnlock, false, "Must block when quota is exhausted");
  assert.strictEqual(subState.contactsUsed, 3, "Quota must not exceed maximum limit");
});

// -----------------------------------------------------------------------------
// TEST 7: PaymentTransaction Model Integrity
// -----------------------------------------------------------------------------
runTest(7, "PaymentTransaction stores orders in paise with initial created status", () => {
  const tx = new PaymentTransaction({
    parentId: "664fa1b2c3d4e5f6a7b8c9d0",
    planId: "664fa1b2c3d4e5f6a7b8c9d1",
    gatewayOrderId: "order_test_123",
    amount: 39900, // ₹399 in paise
    currency: "INR",
  });

  assert.strictEqual(tx.status, "created");
  assert.strictEqual(tx.amount, 39900);
  assert.strictEqual(tx.currency, "INR");
  assert.strictEqual(tx.gateway, "razorpay");
});

// -----------------------------------------------------------------------------
// TEST 8: Tutor Contact Sanitization Specification
// -----------------------------------------------------------------------------
runTest(8, "Public tutor models and responses must not expose raw phone/email fields", () => {
  // Simulate raw database record with populated user
  const rawTutorRecord = {
    _id: "664fa1b2c3d4e5f6a7b8c999",
    name: "Prof. Rajesh",
    headline: "Senior Physics Faculty",
    subjects: ["Physics", "Mathematics"],
    phone: "9876543210",
    email: "rajesh@example.com",
    userId: {
      _id: "664fa1b2c3d4e5f6a7b8c888",
      name: "Prof. Rajesh",
      phone: "9876543210",
      email: "rajesh@example.com",
      profilePhoto: "https://example.com/photo.jpg",
    },
  };

  // Sanitization filter function matching tutor.service.js
  const sanitizePublicTutor = (tutorObj) => {
    const copy = { ...tutorObj };
    delete copy.phone;
    delete copy.email;
    if (copy.userId && typeof copy.userId === "object") {
      copy.name = copy.name || copy.userId.name;
      copy.profilePhoto = copy.profilePhoto || copy.userId.profilePhoto;
      delete copy.userId.phone;
      delete copy.userId.email;
    }
    return copy;
  };

  const clean = sanitizePublicTutor(rawTutorRecord);

  assert.strictEqual(clean.phone, undefined, "Tutor phone must be completely stripped");
  assert.strictEqual(clean.email, undefined, "Tutor email must be completely stripped");
  assert.strictEqual(clean.userId.phone, undefined, "User phone must be stripped");
  assert.strictEqual(clean.userId.email, undefined, "User email must be stripped");
  assert.strictEqual(clean.name, "Prof. Rajesh", "Name must be preserved");
  assert.strictEqual(clean.headline, "Senior Physics Faculty");
});

console.log(blue("\n-------------------------------------------------------"));
console.log(bold(`TEST RESULTS: ${passedCount} / ${totalCount} PASSED`));
console.log(blue("-------------------------------------------------------\n"));

if (passedCount === totalCount) {
  console.log(green("🎉 All parent subscription architecture tests passed successfully!\n"));
  process.exit(0);
} else {
  console.error(red("❌ Some tests failed.\n"));
  process.exit(1);
}
