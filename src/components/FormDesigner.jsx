import { useState } from "react";

const defaultField = {
  label: "",
  name: "",
  type: "text",
  required: false,
  options: "",
};

export default function FormDesigner({
  schema,
  setSchema,
 
  onSaveFirebase,
  onLoadFirebase,
}) {
  const [draft, setDraft] = useState(defaultField);

  const addField = () => {
    if (!draft.label.trim() || !draft.name.trim()) return;

    const field = {
      label: draft.label.trim(),
      name: draft.name.trim(),
      type: draft.type,
      required: draft.required,
      options:
        draft.type === "dropdown"
          ? draft.options
              .split(",")
              .map((o) => o.trim())
              .filter(Boolean)
          : undefined,
    };

    setSchema((prev) => [...prev, field]);
    setDraft(defaultField);
  };

  const removeField = (idx) =>
    setSchema((prev) => prev.filter((_, i) => i !== idx));

  const move = (from, to) => {
    setSchema((prev) => {
      const arr = [...prev];
      const [it] = arr.splice(from, 1);
      arr.splice(to, 0, it);
      return arr;
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-lg p-6 mt-6 border border-gray-200">
      {/* Title */}
      <h3 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Form Designer
      </h3>

      {/* Input Fields */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Label */}
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            Label
          </label>
          <input
            className="mt-2 block w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            value={draft.label}
            onChange={(e) => setDraft((d) => ({ ...d, label: e.target.value }))}
            placeholder="Full Name"
          />
        </div>

        {/* Field Name */}
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            Field Name (unique)
          </label>
          <input
            className="mt-2 block w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            value={draft.name}
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
            placeholder="fullName"
          />
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-semibold text-gray-700">
            Type
          </label>
          <select
            className="mt-2 block w-full border border-gray-300 rounded-lg p-3 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            value={draft.type}
            onChange={(e) => setDraft((d) => ({ ...d, type: e.target.value }))}
          >
            <option value="text">Text</option>
            <option value="number">Number</option>
            <option value="date">Date</option>
            <option value="dropdown">Dropdown</option>
          </select>
        </div>

        {/* Dropdown Options */}
        {draft.type === "dropdown" && (
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Dropdown Options (comma separated)
            </label>
            <input
              className="mt-2 block w-full border border-gray-300 rounded-lg p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              value={draft.options}
              onChange={(e) =>
                setDraft((d) => ({ ...d, options: e.target.value }))
              }
              placeholder="Option A, Option B, Option C"
            />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-6 mt-6">
        <label className="flex items-center gap-2 text-gray-700">
          <input
            type="checkbox"
            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            checked={draft.required}
            onChange={(e) =>
              setDraft((d) => ({ ...d, required: e.target.checked }))
            }
          />
          Required
        </label>
        <button
          className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition"
          onClick={addField}
        >
           Add Field
        </button>
      </div>

      {/* List of Fields */}
      <div className="mt-8">
        <h4 className="text-xl font-semibold mb-4 text-gray-800">Fields</h4>
        {schema.length === 0 && (
          <p className="text-gray-500 italic">No fields yet. Add one above.</p>
        )}
        <ul className="space-y-3">
          {schema.map((f, idx) => (
            <li
              key={idx}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 border rounded-lg bg-gray-50 hover:shadow-md transition"
            >
              <div>
                <span className="font-medium text-gray-800">{f.label}</span>
                <span className="text-gray-500 text-sm ml-2">({f.name})</span>
                {f.type === "dropdown" && (
                  <span className="ml-2 text-sm text-gray-400">
                    [{f.options.join(", ")}]
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                  onClick={() => move(idx, Math.max(0, idx - 1))}
                >
                  ↑
                </button>
                <button
                  className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                  onClick={() => move(idx, Math.min(schema.length - 1, idx + 1))}
                >
                  ↓
                </button>
                <button
                  className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                  onClick={() => removeField(idx)}
                >
                  🗑 Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer Buttons */}
      <div className="flex flex-wrap gap-3 mt-8 justify-center md:justify-start">
        <button
          className="px-5 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
          onClick={() => setSchema([])}
        >
           Clear
         </button>
      
        <button
          className="px-5 py-2 bg-purple-500 text-white rounded-lg shadow hover:bg-purple-600 transition"
          onClick={onSaveFirebase}
        >
           Save to Firebase
        </button>
        <button
          className="px-5 py-2 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition"
          onClick={onLoadFirebase}
        >
           Load from Firebase
        </button>
      </div>
    </div>
  );
}
