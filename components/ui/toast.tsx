"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from "lucide-react";

interface ToastProps {
  id: string;
  title?: string;
  description?: string;
  variant?: "default" | "success" | "error" | "warning";
  onDismiss: (id: string) => void;
}

const variantStyles = {
  default: "bg-[hsl(var(--background))] border-[hsl(var(--border))]",
  success: "bg-green-50 border-green-200 text-green-900",
  error: "bg-red-50 border-red-200 text-red-900",
  warning: "bg-yellow-50 border-yellow-200 text-yellow-900",
};

const variantIcons = {
  default: Info,
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
};

const Toast: React.FC<ToastProps> = ({
  id,
  title,
  description,
  variant = "default",
  onDismiss,
}) => {
  const Icon = variantIcons[variant];

  return (
    <div
      className={cn(
        "pointer-events-auto flex w-full max-w-md rounded-lg border p-4 shadow-lg transition-all",
        "animate-in slide-in-from-top-full fade-in duration-300",
        variantStyles[variant]
      )}
      role="alert"
    >
      <div className="flex items-start gap-3 flex-1">
        <Icon className={cn("h-5 w-5 flex-shrink-0 mt-0.5", {
          "text-green-600": variant === "success",
          "text-red-600": variant === "error",
          "text-yellow-600": variant === "warning",
          "text-[hsl(var(--primary))]": variant === "default",
        })} />
        <div className="flex-1">
          {title && (
            <div className="text-sm font-semibold mb-1">{title}</div>
          )}
          {description && (
            <div className="text-sm opacity-90">{description}</div>
          )}
        </div>
      </div>
      <button
        onClick={() => onDismiss(id)}
        className="ml-4 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-sm opacity-70 hover:opacity-100 transition-opacity"
      >
        <X className="h-4 w-4" />
        <span className="sr-only">Close</span>
      </button>
    </div>
  );
};

export function Toaster() {
  const { toasts, dismiss } = useToast();

  return (
    <div className="fixed top-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:top-auto sm:right-0 sm:bottom-0 sm:flex-col md:max-w-[420px] gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          title={toast.title}
          description={toast.description}
          variant={toast.variant}
          onDismiss={dismiss}
        />
      ))}
    </div>
  );
}

export { Toast };
