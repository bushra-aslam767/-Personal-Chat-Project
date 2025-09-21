import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    room: String,
    user: String,
    message: String,
  },
  { timestamps: true }
);

export default mongoose.model("Message", messageSchema);

