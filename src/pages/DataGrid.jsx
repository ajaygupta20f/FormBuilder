import { useEffect, useMemo, useState } from 'react'
import DataTable from '../components/DataTable.jsx'
import useDebounce from '../hooks/useDebounce.js'

export default function DataGrid() {
  const [raw, setRaw] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const debounced = useDebounce(search, 400)
  const [pageIndex, setPageIndex] = useState(0)

  useEffect(() => {
    const run = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/comments')
        const json = await res.json()
        setRaw(json)
      } catch (e) {
        setError('Failed to fetch data.')
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])

  // client-side global search
  const filtered = useMemo(() => {
    const q = debounced.trim().toLowerCase()
    if (!q) return raw
    return raw.filter(r =>
      String(r.id).includes(q) ||
      String(r.postId).includes(q) ||
      r.name.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      r.body.toLowerCase().includes(q)
    )
  }, [raw, debounced])

  useEffect(() => { setPageIndex(0) }, [debounced])

  if (loading) return <div className="p-6 text-center text-lg font-semibold text-gray-600">Loading…</div>
  if (error) return <div className="p-6 text-center text-red-600 font-medium">{error}</div>

  return (
    <div className="w-full px-4 sm:px-6 lg:px-10 py-6 space-y-6">
      {/* Header Card */}
      <div className="bg-white shadow-md rounded-lg p-6 border border-gray-200">
        <h3 className="text-2xl font-bold text-gray-800 mb-2">Comments Data Grid</h3>
        <p className="text-sm text-gray-600">
          Source:{' '}
          <a
            href="https://jsonplaceholder.typicode.com/comments"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 hover:underline"
          >
            jsonplaceholder.typicode.com/comments
          </a>
        </p>
      </div>

      {/* Table Wrapper */}
      <div className="bg-white shadow-lg rounded-lg p-4 sm:p-6 border border-gray-200 overflow-x-auto">
        <DataTable
          data={filtered}
          search={search}
          setSearch={setSearch}
          pageIndex={pageIndex}
          setPageIndex={setPageIndex}
          pageSize={20}
        />
      </div>
    </div>
  )
}
