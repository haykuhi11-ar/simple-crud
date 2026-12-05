import { updateUser } from "../api/users";
import { Modal } from "../components/Modal";
import { UserForm, type UserFormValues } from "../components/UserForm";
import type { User } from "../types/user";

interface UpdateUserModalProps {
    user: User | null;
    onClose: () => void;
    onUpdated: () => void;
}

export function UpdateUserModal({ user, onClose, onUpdated }: UpdateUserModalProps) {
    if (!user) return null;

    const handleSubmit = async (values: UserFormValues) => {
        await updateUser(user.id, {
            ...values,
            phone: values.phone.trim() || null,
        });
        onUpdated();
        onClose();
    };

    return (
        <Modal open onClose={onClose} title="Edit user" size="md">
            <UserForm
                key={user.id}
                defaultValues={{
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email,
                    age: user.age,
                    graduationYear: user.graduationYear,
                    phone: user.phone ?? "",
                }}
                submitLabel="Save changes"
                onSubmit={handleSubmit}
                onCancel={onClose}
            />
        </Modal>
    )
}