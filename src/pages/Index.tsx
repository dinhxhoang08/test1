import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AddTodo } from "@/components/todo/AddTodo";
import { TodoList } from "@/components/todo/TodoList";
import { v4 as uuidv4 } from "uuid";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

const Index = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("dyad-todo-items");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("dyad-todo-items", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    const newTodo: Todo = { id: uuidv4(), title, completed: false };
    setTodos((prev) => [newTodo, ...prev]);
  };

  <dyad-write path="src/pages/Index.tsx" description="Finalizing Index page with full 'Clear All' functionality and proper structure.">
import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AddTodo } from "@/components/todo/AddTodo";
import { TodoList } from "@/components/todo/TodoList";
import { v4 as uuidv4 } from "uuid";

interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

const Index = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("dyad-todo-items");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("dyad-todo-items", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (title: string) => {
    const newTodo: Todo = { id: uuidv4(), title, completed: false };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearAll = () => {
    setTodos([]);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 to-background p-4">
      <Card className="w-full max-w-md rounded-lg shadow-lg border">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Todo App</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <AddTodo onAdd={addTodo} />
          <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        </CardContent>
        {todos.length > 0 && (
          <CardFooter>
            <Button variant="destructive" className="w-full" onClick={clearAll}>
              Clear All
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
};

export default Index;