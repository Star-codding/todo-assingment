"use client"

import { useState, useMemo } from "react"
import useSWR from "swr"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Loader2 } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { TodoForm } from "@/components/todo-form"
import { TodoItem } from "@/components/todo-item"
import { FilterBar } from "@/components/filter-bar"
import type { ITodo } from "@/models/Todo"

type FilterType = "all" | "active" | "completed"

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error("Failed to fetch data")
  }
  return res.json()
}

export default function TodosPage() {
  const [filter, setFilter] = useState<FilterType>("all")
  const {
    data: todos,
    error,
    isLoading,
    mutate,
  } = useSWR<(ITodo & { _id: string })[]>("/api/todos", fetcher, {
    revalidateOnFocus: false,
  })

  const filteredTodos = useMemo(() => {
    if (!todos || !Array.isArray(todos)) return []
    if (filter === "all") return todos
    if (filter === "active") return todos.filter((t) => !t.completed)
    return todos.filter((t) => t.completed)
  }, [todos, filter])

  const counts = useMemo(() => {
    if (!todos || !Array.isArray(todos)) return { all: 0, active: 0, completed: 0 }
    return {
      all: todos.length,
      active: todos.filter((t) => !t.completed).length,
      completed: todos.filter((t) => t.completed).length,
    }
  }, [todos])

  const handleAddTodo = async (values: { title: string; description?: string }) => {
    try {
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })

      if (response.ok) {
        mutate()
      }
    } catch (error) {
      console.error("[v0] Failed to add todo:", error)
    }
  }

  const handleToggleTodo = async (id: string, completed: boolean) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed }),
      })

      if (response.ok) {
        mutate()
      }
    } catch (error) {
      console.error("[v0] Failed to toggle todo:", error)
    }
  }

  const handleDeleteTodo = async (id: string) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        mutate()
      }
    } catch (error) {
      console.error("[v0] Failed to delete todo:", error)
    }
  }

  const handleUpdateTodo = async (id: string, title: string) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      })

      if (response.ok) {
        mutate()
      }
    } catch (error) {
      console.error("[v0] Failed to update todo:", error)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden gradient-mesh">
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:60px_60px]" />

      <header className="relative z-10 flex items-center justify-between p-6 max-w-5xl mx-auto">
        <Link href="/">
          <Button variant="ghost" size="icon" className="glass hover:bg-accent/20">
            <ArrowLeft className="h-5 w-5" />
            <span className="sr-only">Back to home</span>
          </Button>
        </Link>

        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
        >
          My Tasks
        </motion.h1>

        <ThemeToggle />
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 pb-12 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-3xl p-6 sm:p-8 border border-white/20 dark:border-white/10 shadow-2xl"
        >
          <TodoForm onSubmit={handleAddTodo} isSubmitting={isLoading} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center"
        >
          <FilterBar currentFilter={filter} onFilterChange={setFilter} counts={counts} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {error && (
            <div className="glass-strong rounded-2xl p-8 text-center border border-red-500/20">
              <p className="text-red-500">Failed to load todos. Please try again.</p>
            </div>
          )}

          {!isLoading && !error && filteredTodos.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-strong rounded-2xl p-12 text-center border border-white/20 dark:border-white/10"
            >
              <p className="text-lg text-muted-foreground">
                {filter === "all" && "No tasks yet. Add one to get started!"}
                {filter === "active" && "No pending tasks. Great job!"}
                {filter === "completed" && "No completed tasks yet."}
              </p>
            </motion.div>
          )}

          <AnimatePresence mode="popLayout">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo._id}
                todo={todo}
                onToggle={handleToggleTodo}
                onDelete={handleDeleteTodo}
                onUpdate={handleUpdateTodo}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {!isLoading && !error && todos && todos.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-sm text-muted-foreground pt-4"
          >
            {counts.completed} of {counts.all} tasks completed
          </motion.div>
        )}
      </main>
    </div>
  )
}
