import { useCallback } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";
import FormDesigner from "../components/FormDesigner.jsx";
import DynamicForm from "../components/DynamicForm.jsx";
import {
  saveSchemaToFirebase,
  loadSchemaFromFirebase,
} from "../services/firebase.js";

export default function FormBuilder() {
  const [schema, setSchema] = useLocalStorage("form-schema", []);


  const onSaveFirebase = useCallback(async () => {
    try {
      await saveSchemaToFirebase(schema);
      alert(" Saved schema to Firebase.");
    } catch (e) {
      console.error(e);
      alert(" Firebase not configured. See src/services/firebase.js");
    }
  }, [schema]);

  const onLoadFirebase = useCallback(async () => {
    try {
      const remote = await loadSchemaFromFirebase();
      setSchema(remote || []);
      alert(" Loaded schema from Firebase.");
    } catch (e) {
      console.error(e);
      alert(" Firebase not configured. See src/services/firebase.js");
    }
  }, [setSchema]);

  return (
    <div className="min-h-screen w-full bg-gray-100 p-6">
  

      {/* Two-column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Designer Section */}
        <div className="bg-white p-5 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Form Designer
          </h2>
          <FormDesigner
            schema={schema}
            setSchema={setSchema}
           
            onSaveFirebase={onSaveFirebase}
            onLoadFirebase={onLoadFirebase}
          />
        </div>

        {/* Preview Section */}
        <div className="bg-white p-5 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-lg font-semibold mb-4 text-gray-700">
            Form Preview
          </h2>
          <DynamicForm schema={schema} />
        </div>
      </div>
    </div>
  );
}
