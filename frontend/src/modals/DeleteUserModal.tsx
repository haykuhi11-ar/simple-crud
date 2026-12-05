import { useState } from "react";
import type { User } from "../types/user";
import { deleteUser } from "../api/users";
import { Modal } from "../components/Modal";
import { Button } from "../components/Button";

interface DeleteUserModalProps {
    user: User | null;
    onClose: () => void;
    onDeleted: () => void;
}

export function DeleteUserModal({ user, onClose, onDeleted }: DeleteUserModalProps) {
    const [deleting, setDeleting] = useState(false);
    const [error, setError] = useState("");

    if (!user) return null;

    const handleClose = () => {
        setError("");
        onClose();
    };

    const handleDelete = async () => {
        setDeleting(true);
        setError("");
        try {
            await deleteUser(user.id);
            onDeleted();
            handleClose();
        } catch {
            setError("Failed to delete user. Try again.");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <Modal open onClose={handleClose} title="Delete user" size="sm">
            <p className="text-sm text-slate-700">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-slate-900">
                    {user.firstName} {user.lastName}
                </span>
                ? This cannot be undone.
            </p>

            {error && <p className="mt-3 text-sm text-red-700">{error}</p>}

            <div className="mt-5 flex justify-end gap-3">
                <Button variant="secondary" onClick={handleClose}>
                    Cancel
                </Button>
                <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
                    {deleting ? "Deleting..." : "Delete"}
                </Button>
            </div>
        </Modal>
    )
}