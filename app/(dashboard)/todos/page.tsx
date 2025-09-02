import NewTodoForm from "@/app/components/NewTodoForm";
import TodoList from "@/app/components/TodoList";
import prisma from "@/app/utils/db";

async function getTodoList() {
  const todoList = prisma.todo.findMany()
  return todoList
}
export default async function Dashboard() {
  const todos = await getTodoList()
  return (
    <main>
      <NewTodoForm />
      <TodoList todos={todos} />
    </main>
  )
}
