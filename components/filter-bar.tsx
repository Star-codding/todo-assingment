"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type FilterType = "all" | "active" | "completed"

interface FilterBarProps {
  currentFilter: FilterType
  onFilterChange: (filter: FilterType) => void
  counts: {
    all: number
    active: number
    completed: number
  }
}

export function FilterBar({ currentFilter, onFilterChange, counts }: FilterBarProps) {
  const filters: { id: FilterType; label: string }[] = [
    { id: "all", label: "All" },
    { id: "active", label: "Pending" },
    { id: "completed", label: "Completed" },
  ]

  return (
    <div className="flex p-1 gap-1 bg-black/5 dark:bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 dark:border-white/5">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className={cn(
            "relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors z-10",
            currentFilter === filter.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {currentFilter === filter.id && (
            <motion.div
              layoutId="activeFilter"
              className="absolute inset-0 bg-primary rounded-lg -z-10 shadow-md shadow-primary/20"
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
            />
          )}
          <span>{filter.label}</span>
          <span
            className={cn(
              "px-1.5 py-0.5 rounded-full text-[10px] leading-none",
              currentFilter === filter.id ? "bg-white/20 text-white" : "bg-black/5 dark:bg-white/10",
            )}
          >
            {counts[filter.id]}
          </span>
        </button>
      ))}
    </div>
  )
}
