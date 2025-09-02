'use client'

import { Todo as TodoType } from "@/app/generated/prisma";
import { completeTodo } from "../actions/todoActions";
import { startTransition, useActionState } from "react";
import Loading from "../(dashboard)/todos/loading";

const Todo = ({ todo }: { todo: TodoType }) => {
  const [,action, pending] = useActionState(() => completeTodo(todo.id), undefined)


  return (
    <div 
      className={`border border-gray-400 p-4 rounded-lg cursor-pointer ${todo.completed ? 'line-through':  ''}`} 
      onClick={() => startTransition(action)}>
      <h2>{todo.title}</h2>
      <p>{todo.content}</p>
      {pending && <Loading />}
    </div>
  );
};

export default Todo;
