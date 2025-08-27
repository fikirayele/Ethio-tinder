import mongoose, { Schema, Document } from "mongoose";

export interface INotification extends Document {
  recipient: mongoose.Types.ObjectId; // user who gets the notification
  sender?: mongoose.Types.ObjectId;   // user who triggered it (like/match/message)
  type: "like" | "match" | "message"; // type of notification
  message: string;                     // notification text
  read: boolean;                       // whether user opened it
  createdAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    recipient: { type: Schema.Types.ObjectId, ref: "User", required: true },
    sender: { type: Schema.Types.ObjectId, ref: "User" },
    type: { type: String, enum: ["like", "match", "message"], required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model<INotification>("Notification", notificationSchema);
