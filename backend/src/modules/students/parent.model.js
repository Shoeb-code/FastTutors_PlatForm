import mongoose from "mongoose";

const parentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    isEmailVerified: {
      type: Boolean,
      default: true,
    },

    // -----------------------------
    // LOCATION
    // -----------------------------

    country: {
      type: String,
      trim: true,
      default: "India",
    },

    state: {
      type: String,
      trim: true,
    },

    city: {
      type: String,
      trim: true,
    },

    area: {
      type: String,
      trim: true,
    },

    address: {
      type: String,
      trim: true,
    },

    pincode: {
      type: String,
      trim: true,
    },

    // Complete address returned by Mapbox
    formattedAddress: {
      type: String,
      trim: true,
    },

    // Mapbox place ID
    placeId: {
      type: String,
      trim: true,
    },

    // GeoJSON Point
    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point",
      },

      coordinates: {
        type: [Number],
        default: undefined,
      },
    },

    // -----------------------------
    // USER ROLE
    // -----------------------------

    role: {
      type: String,
      default: "parent",
    },

    // -----------------------------
    // SAVED / SHORTLISTED TUTORS
    // -----------------------------
    savedTutors: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tutor",
      },
    ],
  },
  {
    timestamps: true,
  }
);

// Geospatial index
parentSchema.index({ location: "2dsphere" });

const Parent = mongoose.model("Parent", parentSchema);

export default Parent;