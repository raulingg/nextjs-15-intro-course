import { Todo as TodoType } from "@/app/generated/prisma";
import Todo from "./Todo";


const TodoList = ({ todos }: { todos: TodoType[] }) => {
  return (
    <div className="grid grid-cols-responsive-list gap-4">
      {todos.map((todo) => (
        <Todo key={todo.id} todo={todo} />
      ))}
    </div>
  )
}

export default TodoList