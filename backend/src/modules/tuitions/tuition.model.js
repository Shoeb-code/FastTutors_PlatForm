import mongoose from "mongoose";

const tuitionSchema = new mongoose.Schema(
  {
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parent",
      required: true,
    },

    studentClass: {
      type: String,
      required: true,
      trim: true,
    },

    board: {
      type: String,
      required: true,
      trim: true,
    },

    // Multiple subjects
    subject: {
      type: [String],
      required: true,
      validate: {
        validator: function (subjects) {
          return Array.isArray(subjects) && subjects.length > 0;
        },
        message: "At least one subject is required",
      },
    },

    numberOfStudents: {
      type: Number,
      default: 1,
    },

    teachingMode: {
      type: String,
      enum: ["online", "offline", "both"],
      required: true,
    },

    preferredTutorGender: {
      type: String,
      enum: ["male", "female", "any"],
      default: "any",
    },

    experienceRequired: {
      type: String,
      trim: true,
    },

    classesPerWeek: {
      type: Number,
    },

    preferredTime: {
      type: String,
      trim: true,
    },

    startDate: {
      type: Date,
    },

    fee: {
      type: Number,
    },

    isNegotiable: {
      type: Boolean,
      default: true,
    },

    description: {
      type: String,
      trim: true,
    },

    address: {
      country: {
        type: String,
        trim: true,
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

      fullAddress: {
        type: String,
        trim: true,
      },

      pincode: {
        type: String,
        trim: true,
      },

      latitude: {
        type: Number,
      },

      longitude: {
        type: Number,
      },

      placeId: {
        type: String,
        trim: true,
      },
    },

    applicants: [
      {
        tutor: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Tutor",
        },

        appliedAt: {
          type: Date,
          default: Date.now,
        },

        status: {
          type: String,
          enum: ["pending", "accepted", "rejected"],
          default: "pending",
        },
      },
    ],

    fastCoins: {
      type: Number,
      required: true,
      default: 100,
    },

    status: {
      type: String,
      enum: ["active", "matched", "closed"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

const Tuition = mongoose.model("Tuition", tuitionSchema);

export default Tuition;