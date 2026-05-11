const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  return (
    <div className="mt-6 flex items-center justify-center gap-2">
      {Array.from(
        { length: totalPages },
        (_, i) => i + 1
      ).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`h-10 w-10 rounded-xl text-sm font-semibold transition ${
            currentPage === page
              ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white"
              : "bg-white text-slate-700 border"
          }`}
        >
          {page}
        </button>
      ))}
    </div>
  );
};

export default Pagination;