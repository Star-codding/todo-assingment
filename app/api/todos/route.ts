import { connectDB } from "@/lib/db"
import Todo from "@/models/Todo"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    await connectDB()
    const todos = await Todo.find({}).sort({ createdAt: -1 })

    return NextResponse.json(todos, { status: 200 })
  } catch (error) {
    console.error("[v0] Error fetching todos:", error)
    return NextResponse.json({ error: "Failed to fetch todos" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()

    const { title, description, completed } = body

    if (!title || title.trim().length === 0) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 })
    }

    const todo = await Todo.create({
      title: title.trim(),
      description: description?.trim(),
      completed: completed || false,
    })

    return NextResponse.json(todo, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating todo:", error)
    return NextResponse.json({ error: "Failed to create todo" }, { status: 500 })
  }
}
