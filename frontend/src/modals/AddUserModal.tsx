import { createUser } from "../api/users";
import { Modal } from "../components/Modal";
import { emptyUserForm, UserForm, type UserFormValues } from "../components/UserForm";

interface AddUserModalProps {
    open: boolean;
    onClose: () => void;
    onCreated: () => void;
}

export function AddUserModal({ open, onClose, onCreated }: AddUserModalProps) {
    const handleSubmit = async (values: UserFormValues) => {
        await createUser({
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
            age: values.age ?? undefined,
            graduationYear: values.graduationYear ?? undefined,
            phone: values.phone.trim() || undefined,
        });
        onCreated();
        onClose();
    };

    return (
        <Modal open={open} onClose={onClose} title="Add user" size="md">
            <UserForm
                defaultValues={emptyUserForm}
                submitLabel="Save user"
                onSubmit={handleSubmit}
                onCancel={onClose}
            />
        </Modal>
    )
}