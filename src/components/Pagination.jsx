export default function Pagination({ pageIndex, pageCount, setPageIndex }) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-3">
      
      {/* Page Info */}
      <div className="text-gray-600 text-sm font-medium">
        Page <span className="font-semibold">{pageIndex + 1}</span> of{" "}
        <span className="font-semibold">{pageCount}</span>
      </div>

      {/* Pagination Buttons */}
      <div className="flex flex-wrap gap-2">
        <button
          className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => setPageIndex(0)}
          disabled={pageIndex === 0}
        >
          ⏮ First
        </button>

        <button
          className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => setPageIndex(p => Math.max(0, p - 1))}
          disabled={pageIndex === 0}
        >
          ◀ Prev
        </button>

        <button
          className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => setPageIndex(p => p + 1)}
          disabled={pageIndex + 1 >= pageCount}
        >
          Next ▶
        </button>

        <button
          className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => setPageIndex(pageCount - 1)}
          disabled={pageIndex + 1 >= pageCount}
        >
          Last ⏭
        </button>
      </div>
    </div>
  )
}
