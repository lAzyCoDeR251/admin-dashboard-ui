import { useState } from "react";

// ─── Icons ────────────────────────────────────────────────────────────────────
const EyeIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const PencilIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);

const BuildingIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2"/>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
  </svg>
);

// ─── Avatar ───────────────────────────────────────────────────────────────────
const Avatar = ({ name }) => {
  const initials = name
    ? name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
    : "??";

  const hue = name
    ? [...name].reduce((acc, c) => acc + c.charCodeAt(0), 0) % 360
    : 30;

  return (
    <div
      style={{
        background: `hsl(${hue}, 65%, 92%)`,
        color: `hsl(${hue}, 55%, 35%)`,
        border: `1.5px solid hsl(${hue}, 50%, 82%)`,
      }}
      className="w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 tracking-wide"
    >
      {initials}
    </div>
  );
};

// ─── Action Button ────────────────────────────────────────────────────────────
const ActionButton = ({ onClick, variant, icon, label }) => {
  const variants = {
    view: "text-sky-600 bg-sky-50 border-sky-200 hover:bg-sky-100 hover:border-sky-300 hover:text-sky-700 focus-visible:ring-sky-300",
    edit: "text-amber-600 bg-amber-50 border-amber-200 hover:bg-amber-100 hover:border-amber-300 hover:text-amber-700 focus-visible:ring-amber-300",
    delete: "text-red-500 bg-red-50 border-red-200 hover:bg-red-100 hover:border-red-300 hover:text-red-600 focus-visible:ring-red-300",
  };

  return (
    <button
      onClick={onClick}
      title={label}
      className={`
        inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border
        text-xs font-semibold tracking-wide
        transition-all duration-150 ease-out
        cursor-pointer
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1
        active:scale-95
        ${variants[variant]}
      `}
    >
      {icon}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
};

// ─── Delete Confirmation ──────────────────────────────────────────────────────
const DeleteConfirm = ({ onConfirm, onCancel }) => (
  <div className="flex items-center gap-2">
    <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Sure?</span>
    <button
      onClick={onConfirm}
      className="px-2.5 py-1 rounded-md bg-red-500 text-white text-xs font-semibold hover:bg-red-600 transition active:scale-95"
    >
      Yes
    </button>
    <button
      onClick={onCancel}
      className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 text-xs font-semibold hover:bg-slate-200 transition active:scale-95"
    >
      No
    </button>
  </div>
);

// ─── UserTableRow ─────────────────────────────────────────────────────────────
const UserTableRow = ({ user, onView, onEdit, onDelete }) => {
  const [confirming, setConfirming] = useState(false);

  const handleDeleteClick = () => setConfirming(true);
  const handleConfirm = () => { onDelete?.(user.id); setConfirming(false); };
  const handleCancel = () => setConfirming(false);

  return (
    <tr className="group border-b border-orange-100/70 hover:bg-gradient-to-r hover:from-orange-50/60 hover:to-amber-50/30 transition-colors duration-150">

      {/* Name + Avatar */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-3">
          <Avatar name={user?.name} />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate leading-snug">
              {user?.name}
            </p>
            {/* <p className="text-xs text-slate-400 truncate mt-0.5 sm:hidden">
              {user?.email}
            </p> */}
          </div>
        </div>
      </td>

      {/* Email */}
      <td className="px-5 py-3.5 ">
        <span className="text-sm text-slate-500 truncate block max-w-[200px]">
          {user?.email}
        </span>
      </td>

      {/* Phone */}
      <td className="px-5 py-3.5">
        <span className="text-sm text-slate-500 font-mono tracking-tight">
          {user?.phone}
        </span>
      </td>

      {/* Company */}
      <td className="px-5 py-3.5 ">
        {user?.company?.name ? (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200/80 max-w-[180px]">
            <BuildingIcon />
            <span className="text-xs font-medium text-orange-700 truncate">
              {user.company.name}
            </span>
          </div>
        ) : (
          <span className="text-xs text-slate-300 italic">—</span>
        )}
      </td>

      {/* Actions */}
      <td className="px-5 py-3.5">
        <div className="flex items-center gap-2 justify-end">
          {confirming ? (
            <DeleteConfirm onConfirm={handleConfirm} onCancel={handleCancel} />
          ) : (
            <>
              <ActionButton variant="view"   icon={<EyeIcon />}    label="View"   onClick={() => onView?.(user)} />
              <ActionButton variant="edit"   icon={<PencilIcon />} label="Edit"   onClick={() => onEdit?.(user)} />
              <ActionButton variant="delete" icon={<TrashIcon />}  label="Delete" onClick={handleDeleteClick} />
            </>
          )}
        </div>
      </td>
    </tr>
  );
};

// ─── UserTable wrapper (includes thead) ───────────────────────────────────────
export const UserTable = ({ users, onView, onEdit, onDelete }) => (
  <div className="overflow-hidden rounded-2xl border border-orange-100 shadow-sm shadow-orange-100/50">
    <div className="overflow-x-auto">
      <table className="w-full text-left bg-white">
        <thead>
          <tr className="border-b border-orange-100 bg-gradient-to-r from-orange-50 to-amber-50/60">
            <th className="px-5 py-3 text-xs font-bold uppercase tracking-widest text-orange-400">User</th>
            <th className="px-5 py-3 text-xs font-bold uppercase tracking-widest text-orange-400">Email</th>
            <th className="px-5 py-3 text-xs font-bold uppercase tracking-widest text-orange-400 ">Phone</th>
            <th className="px-5 py-3 text-xs font-bold uppercase tracking-widest text-orange-400">Company</th>
            <th className="px-5 py-3 text-xs font-bold uppercase tracking-widest text-orange-400 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users?.map((user) => (
            <UserTableRow key={user.id} user={user} onView={onView} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default UserTableRow;