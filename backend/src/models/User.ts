import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  sex: "male" | "female";
  bio?: string;
  phoneNumber?: string;
  interests?: string[];
  age?: number;
  photos?: string[];        // profile photos (URLs)
  location?: {
    city: string;
    country: string;
  };
  likes?: mongoose.Types.ObjectId[];     // Users this person liked
  matches?: mongoose.Types.ObjectId[];   // Mutual matches
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    sex: { type: String, enum: ["male", "female"], required: true },
    bio: { type: String },
    phoneNumber: { type: String },
    interests: { type: [String] },
    age: { type: Number },
    photos: { type: [String] }, // e.g. ["https://img.com/pic1.jpg", "https://img.com/pic2.jpg"]
    location: {
      city: { type: String },
      country: { type: String },
    },
    likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
    matches: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

export default mongoose.model<IUser>("User", UserSchema);
