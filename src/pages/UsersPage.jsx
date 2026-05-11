import { useMemo, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import SearchBar from "../components/users/SearchBar";
import Pagination from "../components/users/Pagination";
import UserTable from "../components/users/UserTable";
import UserModal from "../components/users/UserModal";
import { useUsers } from "../hooks/useUsers";

const UsersPage = () => {
  const {
    users,
    loading,
    error,
    setUsers,
  } = useUsers();

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] =
    useState(1);

  // modal states
  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingUser, setEditingUser] =
    useState(null);

  const [viewingUser, setViewingUser] =
    useState(null);

  const usersPerPage = 5;

  // search filter
  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [users, search]);

  // pagination
  const indexOfLastUser =
    currentPage * usersPerPage;

  const indexOfFirstUser =
    indexOfLastUser - usersPerPage;

  const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  const totalPages = Math.ceil(
    filteredUsers.length / usersPerPage
  );

  // delete user
  const handleDelete = (id) => {
    const updated = users.filter(
      (user) => user.id !== id
    );

    setUsers(updated);
  };

  // add user
  const handleAddUser = () => {
    setViewingUser(null);
    setEditingUser(null);
    setIsModalOpen(true);
  };

  // edit user
  const handleEditUser = (user) => {
    setViewingUser(null);
    setEditingUser(user);
    setIsModalOpen(true);
  };

  // view user
  const handleViewUser = (user) => {
    setEditingUser(null);
    setViewingUser(user);
    setIsModalOpen(true);
  };

  // save user
  const handleSaveUser = (formData) => {
    if (editingUser) {
      // update existing user
      const updatedUsers = users.map((user) =>
        user.id === editingUser.id
          ? {
              ...user,
              ...formData,
            }
          : user
      );

      setUsers(updatedUsers);
    } else {
      // add new user
      const newUser = {
        id: Date.now(),
        ...formData,
        company: {
          name: "New Company",
        },
      };

      setUsers([newUser, ...users]);
    }

    setIsModalOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 mb-10">
        {/* top header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-black text-2xl text-black" style={{ fontFamily: "'Sora', sans-serif", color: "#000" }}>
              Users
            </h1>

            <p className="mt-1 text-sm text-stone-500">
              Manage all platform users.
            </p>
          </div>

          {/* add user button */}
          <button
            onClick={handleAddUser}
            className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-3 text-sm font-bold text-white shadow-[0_4px_18px_rgba(217,119,6,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_22px_rgba(217,119,6,0.45)]"
          >
            + Add User
          </button>
        </div>

        {/* search */}
        <SearchBar
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {/* loading */}
        {loading && (
          <div className="rounded-3xl border border-amber-100 bg-white/80 p-10 text-center text-stone-600 shadow-sm backdrop-blur-xl">
            Loading users...
          </div>
        )}

        {/* error */}
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-medium text-red-600">
            {error}
          </div>
        )}

        {/* users table */}
        {!loading && !error && (
          <>
            <UserTable
              users={currentUsers}
              onView={handleViewUser}
              onEdit={handleEditUser}
              onDelete={handleDelete}
            />

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}

        {/* add/edit/view modal */}
        <UserModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setEditingUser(null);
            setViewingUser(null);
          }}
          onSave={handleSaveUser}
          user={viewingUser || editingUser}
          viewOnly={!!viewingUser}
        />
      </div>
    </DashboardLayout>
  );
};

export default UsersPage;