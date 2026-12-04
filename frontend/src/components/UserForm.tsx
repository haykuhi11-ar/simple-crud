import axios from "axios";
import { useForm } from "react-hook-form";
import type { ApiErrorBody } from "../types/user";
import { Input } from "./Input";
import { Button } from "./Button";

export interface UserFormValues {
    firstName: string;
    lastName: string;
    email: string;
    age: number | null;
    graduationYear: number | null;
    phone: string;
}

export const emptyUserForm: UserFormValues = {
    firstName: "",
    lastName: "",
    email: "",
    age: null,
    graduationYear: null,
    phone: "",
};

const toNumberOrNull = (value: string) => (value === "" ? null : Number(value));

interface UserFormProps {
    defaultValues: UserFormValues;
    submitLabel: string;
    onSubmit: (values: UserFormValues) => Promise<void>;
    onCancel: () => void;
}

export function UserForm({ defaultValues, submitLabel, onSubmit, onCancel }: UserFormProps) {
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<UserFormValues>({ defaultValues });

    const submit = async (values: UserFormValues) => {
        try {
            await onSubmit(values);
        } catch (err) {
            const apiError = axios.isAxiosError<ApiErrorBody>(err) ? err.response?.data?.error : undefined;

            if (apiError?.code === "EMAIL_ALREADY_EXISTS") {
                setError("email", { message: apiError.message });
            } else if (apiError?.details) {
                apiError.details.forEach((d) =>
                    setError(d.field as keyof UserFormValues, { message: d.message })
                );
            } else {
                setError("root", { message: apiError?.message ?? "Something went wrong" });
            }
        }
    }

    return (
        <form onSubmit={handleSubmit(submit)} noValidate className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4">
                <Input id="firstName" label="First name" required
                    {...register("firstName", { required: "First name is required" })}
                    error={errors.firstName?.message} />
                <Input id="lastName" label="Last name" required
                    {...register("lastName", { required: "Last name is required" })}
                    error={errors.lastName?.message} />
            </div>

            <Input id="email" type="email" label="Email" required
                {...register("email", { required: "Email is required" })}
                error={errors.email?.message} />

            <div className="grid grid-cols-2 gap-4">
                <Input id="age" type="number" label="Age"
                    {...register("age", { setValueAs: toNumberOrNull })}
                    error={errors.age?.message} />
                <Input id="graduationYear" type="number" label="Graduation year"
                    {...register("graduationYear", { setValueAs: toNumberOrNull })}
                    error={errors.graduationYear?.message} />
            </div>

            <Input id="phone" type="tel" label="Phone" placeholder="+374 91 123456"
                {...register("phone")}
                error={errors.phone?.message} />

            {errors.root && <p className="text-sm text-red-700">{errors.root.message}</p>}

            <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
                <Button variant="secondary" onClick={onCancel}>
                    Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Saving..." : submitLabel}
                </Button>
            </div>
        </form>

    )
}