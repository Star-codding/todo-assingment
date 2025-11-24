"use client"

import type React from "react"

import { useState } from "react"
import { format } from "date-fns"
import { motion } from "framer-motion"
import { Check, Trash2, Calendar, Edit2, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import type { ITodo } from "@/models/Todo"

interface TodoItemProps {
  todo: ITodo & { _id: string }
  onToggle: (id: string, completed: boolean) => Promise<void>
  onDelete: (id: string) => Promise<void>
  onUpdate: (id: string, title: string) => Promise<void>
}

export function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.title)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isCompleting, setIsCompleting] = useState(false)

  const handleToggle = async () => {
    setIsCompleting(true)
    // Small delay for animation
    setTimeout(async () => {
      await onToggle(todo._id, !todo.completed)
      setIsCompleting(false)
    }, 300)
  }

  const handleDelete = async () => {
    setIsDeleting(true)
    // Allow exit animation to play
    setTimeout(async () => {
      await onDelete(todo._id)
    }, 300)
  }

  const handleUpdate = async () => {
    if (editValue.trim() !== "" && editValue !== todo.title) {
      await onUpdate(todo._id, editValue)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleUpdate()
    } else if (e.key === "Escape") {
      setEditValue(todo.title)
      setIsEditing(false)
    }
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        x: isCompleting ? [0, -5, 5, -5, 5, 0] : 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        x: -100,
        scale: 0.9,
        transition: { duration: 0.2 },
      }}
      transition={{ duration: 0.3 }}
      className={cn(
        "group relative flex items-center gap-3 rounded-2xl p-4 transition-all duration-300",
        "bg-white/60 dark:bg-black/40 border border-white/20 dark:border-white/10 backdrop-blur-md shadow-sm",
        "hover:shadow-lg hover:bg-white/80 dark:hover:bg-black/50 hover:-translate-y-0.5",
        todo.completed && "opacity-60 bg-white/30 dark:bg-black/20",
      )}
    >
      <div className="relative flex items-center justify-center">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={handleToggle}
          className="h-6 w-6 rounded-full border-2 border-primary/50 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all duration-300"
        />
      </div>

      <div className="flex-1 min-w-0 overflow-hidden">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleUpdate}
              onKeyDown={handleKeyDown}
              autoFocus
              className="h-8 text-base bg-transparent border-none shadow-none focus-visible:ring-0 px-0"
            />
            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6 text-green-500 hover:text-green-600"
              onClick={handleUpdate}
            >
              <Check className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-6 w-6 text-red-500 hover:text-red-600"
              onClick={() => {
                setEditValue(todo.title)
                setIsEditing(false)
              }}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-0.5">
            <span
              className={cn(
                "text-base font-medium truncate transition-all duration-300 cursor-pointer select-none",
                todo.completed
                  ? "text-muted-foreground line-through decoration-primary/50 decoration-2"
                  : "text-foreground",
              )}
              onClick={() => setIsEditing(true)}
            >
              {todo.title}
            </span>
            <div className="flex items-center gap-2 text-xs text-muted-foreground/80">
              <Calendar className="h-3 w-3" />
              <span>{format(new Date(todo.createdAt), "MMM d, yyyy")}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {!isEditing && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsEditing(true)}
            className="h-8 w-8 rounded-lg hover:bg-blue-500/10 hover:text-blue-500 transition-colors"
          >
            <Edit2 className="h-4 w-4" />
            <span className="sr-only">Edit</span>
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          className="h-8 w-8 rounded-lg hover:bg-red-500/10 hover:text-red-500 transition-colors"
        >
          <Trash2 className="h-4 w-4" />
          <span className="sr-only">Delete</span>
        </Button>
      </div>
    </motion.div>
  )
}
