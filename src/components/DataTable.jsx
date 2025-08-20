import { useMemo } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  createColumnHelper
} from '@tanstack/react-table'
import Pagination from './Pagination.jsx'

const columnHelper = createColumnHelper()

export default function DataTable({ data, search, pageIndex, setPageIndex, pageSize = 20, setSearch }) {
  const columns = useMemo(() => [
    columnHelper.accessor('id', { header: 'ID', size: 60 }),
    columnHelper.accessor('postId', { header: 'Post', size: 60 }),
    columnHelper.accessor('name', { header: 'Name' }),
    columnHelper.accessor('email', { header: 'Email' }),
    columnHelper.accessor('body', { header: 'Comment' }),
  ], [])

  const table = useReactTable({
    data, columns,
    state: { globalFilter: search, pagination: { pageIndex, pageSize } },
    onGlobalFilterChange: setSearch,
    onPaginationChange: updater => {
      if (typeof updater === 'function') setPageIndex(p => updater({ pageIndex: p, pageSize }).pageIndex)
      else setPageIndex(updater.pageIndex)
    },
    globalFilterFn: 'auto',
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  const pageCount = table.getPageCount()

  return (
    <div className="bg-white shadow-lg rounded-lg p-4 w-full overflow-x-auto">
      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
        <input
          type="text"
          className="border border-gray-300 rounded-md px-3 py-2 text-sm w-full md:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Search all columns..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <span className="text-sm text-gray-600 font-medium">
          {data.length} rows
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-gray-200 text-sm text-left">
          <thead className="bg-gray-100">
            {table.getHeaderGroups().map(hg => (
              <tr key={hg.id}>
                {hg.headers.map(h => (
                  <th
                    key={h.id}
                    style={{ width: h.getSize?.() }}
                    className="px-4 py-2 font-semibold text-gray-700 border-b"
                  >
                    {h.isPlaceholder ? null : (
                      <button
                        onClick={h.column.getToggleSortingHandler()}
                        className="flex items-center gap-1"
                      >
                        {flexRender(h.column.columnDef.header, h.getContext())}
                        {{
                          asc: '▲',
                          desc: '▼'
                        }[h.column.getIsSorted()] ?? '↕'}
                      </button>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map(r => (
              <tr
                key={r.id}
                className="odd:bg-white even:bg-gray-50 hover:bg-blue-50 transition"
              >
                {r.getVisibleCells().map(c => (
                  <td key={c.id} className="px-4 py-2 border-b text-gray-700">
                    {flexRender(c.column.columnDef.cell, c.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4">
        <Pagination
          pageIndex={table.getState().pagination.pageIndex}
          pageCount={pageCount}
          setPageIndex={idx => table.setPageIndex(idx)}
        />
      </div>
    </div>
  )
}
