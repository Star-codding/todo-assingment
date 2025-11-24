import mongoose, { type Document, type Model, Schema } from "mongoose"

export interface ITodo extends Document {
  title: string
  description?: string
  completed: boolean
  createdAt: Date
  updatedAt: Date
}

const TodoSchema = new Schema<ITodo>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [1, "Title must be at least 1 character"],
    },
    description: {
      type: String,
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

const Todo: Model<ITodo> = mongoose.models.Todo || mongoose.model<ITodo>("Todo", TodoSchema)

export default Todo
