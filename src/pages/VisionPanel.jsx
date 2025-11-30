import React from "react";
import PatientForm from "../views/PatientForm";
import { usePatients } from "../store/patientStore";

export default function VisionPanel() {
  const { state, dispatch } = usePatients();
  const PRIORITY_STYLES = {
    High: "bg-red-100 text-red-600",
    Medium: "bg-blue-200 text-blue-800",
    Low: "bg-green-100 text-green-600",
  };
  return (
    <div className="max-w-4xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-2xl font-bold mb-4">
        Vision Center — Register Patient
      </h2>
      <PatientForm />

      <section className="mt-8">
        <h3 className="font-semibold mb-2">All Patients (All Doctors)</h3>
        <div className="max-h-80 overflow-y-auto space-y-1.5 pr-2">
          {state.patients.length === 0 && (
            <div className="text-sm text-gray-500">No patients yet</div>
          )}
          {state.patients.map((pt) => (
            <div
              key={pt.id}
              className="p-3 border border-gray-200 rounded-lg bg-white shadow-sm hover:shadow-md transition-shadow flex justify-between items-center"
            >
              <div>
                <div className="font-semibold text-gray-800">
                  {pt.name}
                  <span className="text-xs text-gray-500 ml-1">
                    {" "}
                    ({pt.age})yr
                  </span>
                </div>
                <div className="text-sm mt-1 flex gap-3 flex-wrap">
                  <span className="px-3 py-2 bg-blue-100 text-blue-600 rounded-full text-xs font-semibold">
                    Doctor:{" "}
                    {state.doctors.find((d) => d.id === pt.doctorId)?.name ||
                      "-"}
                  </span>
                  <span
                    className={`px-3 py-2  ${
                      PRIORITY_STYLES[pt.priority] ||
                      "bg-gray-100 text-gray-600"
                    } rounded-full text-xs font-semibold`}
                  >
                    Priority: {pt.priority}
                  </span>
                  <span className="px-3 py-2 bg-orange-100 text-orange-600 rounded-full text-xs font-semibold">
                    Status: {pt.status}
                  </span>
                </div>
              </div>
              {/* DELETE BUTTON */}
              <button
                onClick={() =>
                  dispatch({
                    type: "REMOVE_PATIENT",
                    payload: { id: pt.id },
                  })
                }
                className="flex items-center justify-center gap-2 h-[30px] w-[100px] px-2 py-0.5 bg-red-100 text-red-600 rounded-full text-xs font-semibold hover:bg-red-200"
              >
                <img src="/remove_icon.svg" className="h-4 w-4" alt="remove" />
                <span> Remove</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
