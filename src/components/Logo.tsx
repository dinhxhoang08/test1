"use client";

import React from "react";
import { CheckSquare } from "lucide-react";

export const Logo = () => {
  return (
    <div className="flex items-center justify-center gap-2 mb-2">
      <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20 animate-in zoom-in duration-500">
        <CheckSquare className="h-8 w-8 text-primary-foreground" />
      </div>
      <span className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
        TaskFlow
      </span>
    </div>
  );
};