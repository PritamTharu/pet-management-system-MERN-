import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    type: { type: String, enum: ["Dog", "Cat", "Other"], required: true },
    age: Number,
    breed: String,
    description: String,
    image: String,
    status: {
      type: String,
      enum: ["Available", "Adopted"],
      default: "Available",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Pet", petSchema);
