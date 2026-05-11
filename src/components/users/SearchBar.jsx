const SearchBar = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search users..."
      value={value}
      onChange={onChange}
      className="w-full rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-orange-300"
    />
  );
};

export default SearchBar;