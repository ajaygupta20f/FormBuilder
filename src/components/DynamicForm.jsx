import { useState } from 'react'

export default function DynamicForm({ schema = [] }) {
  const [values, setValues] = useState({})
  const [submitted, setSubmitted] = useState(null)

  const handleChange = (name, value) => setValues(v => ({ ...v, [name]: value }))

  const submit = (e) => {
    e.preventDefault()
    for (const f of schema) {
      if (f.required && !values[f.name]) {
        alert(`“${f.label}” is required`)
        return
      }
    }
    setSubmitted(values)
  }

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white shadow-lg rounded-lg">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Form Preview</h3>

      {schema.length === 0 ? (
        <div className="text-gray-500 italic text-center p-6 border border-dashed border-gray-300 rounded-md">
          Nothing to render. Add fields in the designer.
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-6">
          {schema.map((f, idx) => (
            <div key={idx} className="flex flex-col">
              <label className="mb-1 font-medium text-gray-700">
                {f.label} {f.required && <span className="text-red-500">*</span>}
              </label>

              {f.type === 'text' && (
                <input
                  className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  type="text"
                  onChange={e => handleChange(f.name, e.target.value)}
                />
              )}

              {f.type === 'number' && (
                <input
                  className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  type="number"
                  onChange={e => handleChange(f.name, e.target.value)}
                />
              )}

              {f.type === 'date' && (
                <input
                  className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
                  type="date"
                  onChange={e => handleChange(f.name, e.target.value)}
                />
              )}

              {f.type === 'dropdown' && (
                <select
                  className="border border-gray-300 rounded-lg p-2 bg-white focus:ring-2 focus:ring-blue-400 outline-none"
                  onChange={e => handleChange(f.name, e.target.value)}
                  defaultValue=""
                >
                  <option value="" disabled>Select...</option>
                  {f.options?.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                  ))}
                </select>
              )}
            </div>
          ))}

          <div className="flex justify-center">
            <button
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow-md transition"
              type="submit"
            >
              Submit
            </button>
          </div>
        </form>
      )}

      {submitted && (
        <div className="mt-6 bg-gray-100 p-4 rounded-lg shadow-inner overflow-x-auto">
          <div className="font-semibold text-gray-700 mb-2">Submitted JSON</div>
          <pre className="text-sm bg-white p-3 rounded-md border border-gray-200">{JSON.stringify(submitted, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}
