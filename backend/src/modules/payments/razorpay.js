import Razorpay from "razorpay";
import { env } from "../../app/config/env.js";

let razorpayInstance = null;

if (env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET) {
  razorpayInstance = new Razorpay({
    key_id: env.RAZORPAY_KEY_ID,
    key_secret: env.RAZORPAY_KEY_SECRET,
  });
} else {
  console.warn(
    "⚠️ Razorpay credentials missing (RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET). Payment order creation will be disabled until configured."
  );
}

const unconfiguredProxy = {
  orders: {
    create: async () => {
      const err = new Error(
        "Razorpay is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in backend/.env."
      );
      err.status = 503;
      throw err;
    },
  },
};

export default razorpayInstance || unconfiguredProxy;
