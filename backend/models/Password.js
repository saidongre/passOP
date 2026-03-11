import mongoose from 'mongoose'

const PasswordSchema = new mongoose.Schema(
  {
    site: { type: String, required: true, trim: true },
    username: { type: String, required: true, trim: true },
    password: { type: String, required: true }
  },
  { timestamps: true }
)

export const Password =
  mongoose.models.Password ?? mongoose.model('Password', PasswordSchema)

