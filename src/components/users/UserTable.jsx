import UserTableRow from "./UserTableRow";

const UserTable = ({
  users,
  onView,
  onEdit,
  onDelete,
}) => {
  return (
    <div className="overflow-x-auto rounded-2xl border border-orange-100 bg-white shadow-sm">
      <table className="min-w-full">
        <thead className="bg-orange-50">
          <tr>
            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
              Name
            </th>

            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
              Email
            </th>

            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
              Phone
            </th>

            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
              Company
            </th>

            <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <UserTableRow
              key={user.id}
              user={user}
              onView={onView}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;