import type { ComponentProps } from "react";

type InputProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  error?: string;
};

export function Input({id, label, error, required, className = "", ...props }: InputProps) {
    return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-900">
        {label} {required && <span className="text-red-700">*</span>}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`h-11 rounded-lg border px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? "border-red-600 bg-red-50" : "border-slate-300"
        } ${className}`}
        {...props}
      />
      {error && (
        <span id={`${id}-error`} className="text-[13px] text-red-700">
          {error}
        </span>
      )}
    </div>
  );
}