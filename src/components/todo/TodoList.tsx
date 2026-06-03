"use client";

import React from "react";
import { TodoItem } from "./TodoItem";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoList = ({
  todos,
  onToggle,
  onDelete,
}: TodoListProps) => {
  if (todos.length === 0) {
    return <p className="text-muted-foreground">No todos yet.</p>;
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          title={todo.title}
          completed={todo.completed}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};