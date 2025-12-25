"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import api from "@/lib/axios";

export default function UserDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState(false);
  const [form, setForm] = useState({ name: "", email: "" });

  useEffect(() => {
    api.get(`/users/${id}`).then((res) => {
      setUser(res.data);
      setForm({ name: res.data.name, email: res.data.email });
    });
  }, [id]);

  const updateUser = async () => {
    const original = { ...user };
    setUser({ ...user, ...form });

    try {
      await api.put(`/users/${id}`, form);
      setEdit(false);
    } catch {
      setUser(original);
      alert("Update failed");
    }
  };

  const deleteUser = async () => {
    router.push("/users");
    await api.delete(`/users/${id}`);
  };

  if (!user) return <p className="text-center mt-10">Loading user...</p>;

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded shadow">
      <Link href="/users" className="text-blue-600">← Back</Link>

      {!edit ? (
        <>
          <h2 className="text-xl font-bold mt-4">{user.name}</h2>
          <p>{user.email}</p>

          <div className="flex gap-3 mt-4">
            <button onClick={() => setEdit(true)} className="btn-primary">
              Edit
            </button>
            <button onClick={deleteUser} className="btn-danger">
              Delete
            </button>
          </div>
        </>
      ) : (
        <>
          <input
            className="input mt-4"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input mt-2"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <div className="flex gap-3 mt-4">
            <button onClick={updateUser} className="btn-primary">
              Save
            </button>
            <button onClick={() => setEdit(false)} className="btn-danger">
              Cancel
            </button>
          </div>
        </>
      )}
    </div>
  );
}
