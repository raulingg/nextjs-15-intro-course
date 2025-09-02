'use server'

import prisma from "@/app/utils/db"
import { revalidatePath } from "next/cache"

function wait (timeInMs = 2000) {
  return new Promise((resolve) => setTimeout(resolve, timeInMs))
}

export const createTodo = async (formData: FormData) => {
  await wait(2000)
  await prisma.todo.create({
    data: {
      title: String(formData.get('title')),
      content: String(formData.get('content'))
    },
  })

  revalidatePath('/todos')
}

export const completeTodo = async (id: string) => {
  await wait(2000)
  await prisma.todo.update({
    where: { id },
    data: { 
      completed: true
    },
  })
  revalidatePath('/todos')
}