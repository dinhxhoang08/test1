"use client";

import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface TodoItemProps {
  id: string;
  title: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem = ({
  id,
  title,
  completed,
  onToggle,
  onDelete,
}: TodoItemProps) => {
  return (
    <div className="flex items-center justify-between p-2 border rounded-lg bg-card hover:bg-muted transition-colors">
      <div className="flex items-center gap-2">
        <Checkbox checked={completed} onCheckedChange={() => onToggle(id)} />
        <span className={completed ? "line-through text-muted-foreground" : ""}>
          {title}
        </span>
      </div>
      <Button variant="ghost" size="icon" onClick={() => onDelete(id)}>
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
};