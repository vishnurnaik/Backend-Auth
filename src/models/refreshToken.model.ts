import mongoose from "mongoose"

const refreshSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  token: String,

  expiresAt: Date

})

export default mongoose.model("RefreshToken", refreshSchema)