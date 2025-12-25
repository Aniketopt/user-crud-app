"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch users
  useEffect(() => {
    api.get("/users")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Delete
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    const originalUsers = [...users];
    setUsers(users.filter((user) => user.id !== id));
    setDeletingId(id);

    try {
      await api.delete(`/users/${id}`);
    } catch (err) {
      alert("Delete failed. Rolling back.");
      setUsers(originalUsers);
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading users...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Users</h1>
        <Link href="/users/create" className="btn-primary">
          + Create User
        </Link>
      </div>

      {/* Users List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-4 rounded shadow"
          >
            <h3 className="font-semibold text-lg">{user.name}</h3>
            <p className="text-gray-600">{user.email}</p>

            <div className="flex gap-3 mt-4">
              <Link
                href={`/users/${user.id}`}
                className="btn-primary flex-1 text-center"
              >
                View
              </Link>

              <button
                onClick={() => handleDelete(user.id)}
                disabled={deletingId === user.id}
                className="btn-danger"
              >
                {deletingId === user.id ? "..." : "Delete"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {users.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No users available.
        </p>
      )}
    </div>
  );
}
