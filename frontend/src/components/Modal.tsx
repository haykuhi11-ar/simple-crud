import type { ReactNode } from "react";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    size: "sm" | "md";
}

export function Modal({ open, onClose, title, children, size = "md" }: ModalProps) {
    if (!open) return null;

    const width = size === "sm" ? "max-w-sm" : "max-w-lg";


    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
            <div className={`w-full ${width} max-w-lg rounded-xl bg-white shadow-lg`}>
                <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                    <h2 className="text-xl font-bold">{title}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="h-10 w-10 rounded-lg text-2xl text-slate-500 hover:bg-slate-100"
                    >
                        &times;
                    </button>
                </div>

                <div className="px-6 py-5">{children}</div>
            </div>
        </div>
    )
}