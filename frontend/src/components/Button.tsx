import type { ComponentProps } from "react";

const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50",
    ghost: "text-slate-600 hover:bg-slate-100",
    danger: "text-red-700 hover:bg-red-50",
    destructive: "bg-red-600 text-white hover:bg-red-700",

};

type ButtonProps = ComponentProps<"button"> & {
    variant?: keyof typeof variants;
}

export function Button({ variant = "primary", type = "button", className = "", ...props }: ButtonProps) {
    return (
        <button
            type={type}
            className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
            {...props}
        />
    )
}