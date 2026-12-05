import { useCallback, useEffect, useState } from "react";
import type { PaginationMeta, User } from "../types/user";
import { getUsers } from "../api/users";
import { Table, type Column } from "../components/Table";
import { Button } from "../components/Button";
import { AddUserModal } from "../modals/AddUserModal";
import { UpdateUserModal } from "../modals/UpdateUserModal";
import { DeleteUserModal } from "../modals/DeleteUserModal";

const LIMIT = 10;

export function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getUsers({ page, limit: LIMIT });
      setUsers(res.users);
      setMeta(res.meta);
    } catch {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleCreated = () => {
    if (page === 1) loadUsers();
    else setPage(1);
  };

  const handleDeleted = () => {
    if (users.length === 1 && page > 1) setPage(page - 1);
    else loadUsers();
  };

  const columns: Column<User>[] = [
    {
      key: "name",
      header: "Name",
      render: (u) => (
        <span className="font-medium text-slate-900">
          {u.firstName} {u.lastName}
        </span>
      ),
    },
    { key: "email", header: "Email", render: (u) => u.email },
    { key: "age", header: "Age", render: (u) => u.age ?? "—" },
    { key: "graduationYear", header: "Graduation year", render: (u) => u.graduationYear ?? "—" },
    { key: "phone", header: "Phone", render: (u) => u.phone ?? "—" },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      render: (u) => (
        <div className="flex justify-end gap-2">
          <Button variant="secondary" className="h-9 px-3" onClick={() => setEditingUser(u)}>
            Edit
          </Button>
          <Button variant="danger" className="h-9 px-3" onClick={() => setDeletingUser(u)}>
            Delete
          </Button>
        </div>
      ),
    },
  ];

  const from = meta && meta.total > 0 ? (meta.page - 1) * meta.limit + 1 : 0;
  const to = from + users.length - 1;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center px-6">
          <span className="text-lg font-bold">Simple CRUD</span>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Users</h1>
            <p className="text-sm text-slate-600">All graduates in the database</p>
          </div>
          <Button onClick={() => setIsAddOpen(true)}>+ Add user</Button>
        </div>

        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          {loading && <p className="px-4 py-10 text-center text-slate-500">Loading...</p>}

          {!loading && error && <p className="px-4 py-10 text-center text-red-700">{error}</p>}

          {!loading && !error && (
            <Table columns={columns} rows={users} getRowKey={(u) => u.id} emptyText="No users yet" />
          )}

          {meta && meta.total > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3 text-sm text-slate-600">
              <span>
                Showing {from}–{to} of {meta.total}
              </span>
              <div className="flex items-center gap-2">
                <Button variant="secondary" className="h-9" disabled={page <= 1}
                  onClick={() => setPage(page - 1)}>
                  Previous
                </Button>
                <span className="px-2 font-medium text-slate-900">
                  Page {meta.page} of {meta.totalPages}
                </span>
                <Button variant="secondary" className="h-9" disabled={page >= meta.totalPages}
                  onClick={() => setPage(page + 1)}>
                  Next
                </Button>
              </div>
            </div>
          )}
        </section>
      </main>

      <AddUserModal
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onCreated={handleCreated}
      />

      <UpdateUserModal
        user={editingUser}
        onClose={() => setEditingUser(null)}
        onUpdated={loadUsers}
      />

      <DeleteUserModal
        user={deletingUser}
        onClose={() => setDeletingUser(null)}
        onDeleted={handleDeleted}
      />
    </div>
  );
}