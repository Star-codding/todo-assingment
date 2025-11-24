"use client"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Plus } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"

const formSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Title is too long"),
  description: z.string().max(500, "Description is too long").optional(),
})

interface TodoFormProps {
  onSubmit: (values: z.infer<typeof formSchema>) => Promise<void>
  isSubmitting?: boolean
}

export function TodoForm({ onSubmit, isSubmitting = false }: TodoFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  })

  const handleSubmit = async (values: z.infer<typeof formSchema>) => {
    await onSubmit(values)
    form.reset()
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="flex flex-col sm:flex-row gap-3 w-full relative z-10">
        <div className="flex-1 space-y-2">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormControl>
                  <div className="relative group">
                    <Input
                      placeholder="What needs to be done?"
                      {...field}
                      className="h-12 sm:h-14 text-lg px-5 bg-white/40 dark:bg-black/30 border-white/20 dark:border-white/10 shadow-inner backdrop-blur-md focus:ring-primary/50 transition-all duration-300 rounded-2xl"
                    />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500" />
                  </div>
                </FormControl>
                <FormMessage className="pl-2 font-medium text-red-500" />
              </FormItem>
            )}
          />
        </div>

        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-shrink-0">
          <Button
            type="submit"
            size="lg"
            disabled={isSubmitting}
            className="h-12 sm:h-14 w-full sm:w-14 rounded-2xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/30 hover:shadow-primary/50 p-0 flex items-center justify-center transition-all duration-300"
          >
            <Plus className={`h-6 w-6 text-white ${isSubmitting ? "animate-spin" : ""}`} />
            <span className="sr-only">Add Todo</span>
          </Button>
        </motion.div>
      </form>
    </Form>
  )
}
