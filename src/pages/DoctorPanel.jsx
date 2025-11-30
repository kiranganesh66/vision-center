import React, { useEffect, useMemo, useState } from "react";
import { usePatients } from "../store/patientStore";
import useDebounce from "../utils/useDebounce";
import PrescriptionModal from "../views/PrescriptionModal";

export default function DoctorPanel() {
  const { state, dispatch } = usePatients();
  const [doctorId, setDoctorId] = useState(state.doctors[0].id);
  const [query, setQuery] = useState("");
  const deb = useDebounce(query, 300);
  const [selected, setSelected] = useState(null);
  const [showPrescription, setShowPrescription] = useState(false);

  const patientsForDoctor = useMemo(() => {
    return state.patients
      .filter((p) => p.doctorId === doctorId && p.status === "pending")
      .filter((p) => p.name.toLowerCase().includes(deb.toLowerCase()))
      .sort((a, b) => {
        const order = { High: 0, Medium: 1, Low: 2 };
        return order[a.priority] - order[b.priority];
      });
  }, [state.patients, doctorId, deb]);

  function openAction(pt) {
    setSelected(pt);
  }

   useEffect(() => {
    if (!selected) return;
    const refreshed = state.patients.find((p) => p.id === selected.id);
    if (!refreshed) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelected(null);
    } else {
      setSelected(refreshed);
    }
  }, [state.patients]);

  function onPrintPrescription(meds) {
    if (!selected) return;
    dispatch({
      type: "UPDATE_PATIENT",
      payload: { id: selected.id, medicines: meds, printed: true },
    });
    alert("Prescription printed (simulated)");
    setShowPrescription(false);
  }

  const markDone = (pt) => {
    if (!(pt.printed && pt.medicines && pt.medicines.length > 0)) {
      alert("You must select medicines and print prescription first");
      return;
    }
    dispatch({ type: "REMOVE_PATIENT", payload: { id: pt.id } });
    setSelected(null);
  };

  return (
    <div className="max-w-5xl mx-auto bg-white rounded shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Doctor Panel</h2>
        <div>
          <label className="text-sm">Doctor</label>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="ml-2 input"
          >
            {state.doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-4 flex gap-4">
        <input
          placeholder="Search by name"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="input flex-1"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <h3 className="font-semibold mb-2">
            Queue ({patientsForDoctor.length})
          </h3>
          <ul className="h-96 border rounded overflow-auto">
            {patientsForDoctor.length === 0 && (
              <div className="p-4 text-sm text-gray-500">No patients</div>
            )}

            {patientsForDoctor.map((p) => (
              <li
                key={p.id}
                className="p-3 border-b flex justify-between items-start"
              >
                <div>
                  <div className="font-medium">
                    {p.name}{" "}
                    <span className="text-xs text-gray-500">({p.age})</span>
                  </div>
                  <div className="text-sm text-gray-600">{p.details}</div>
                  <div className="text-xs text-gray-500">
                    Priority: {p.priority}
                  </div>
                </div>
                <ul>
                  <h5> {p.medicines.length > 0 ? "Medicines" : ""} </h5>

                  {p.medicines.map((md) => (
                    <li className="text-sm">{md}</li>
                  ))}
                </ul>

                <button
                  onClick={() => openAction(p)}
                  className="px-3 py-1 border rounded"
                >
                  Select Action
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Selected Patient</h3>
          {!selected && (
            <div className="text-sm text-gray-500">No patient selected</div>
          )}
          {selected && (
            <div className="space-y-2">
              <div className="p-3 border rounded">
                <div className="font-medium">
                  {selected.name}{" "}
                  <span className="text-xs text-gray-500">
                    ({selected.age})
                  </span>
                </div>
                <div className="text-sm text-gray-600">{selected.details}</div>
                <div className="text-xs text-gray-500">
                  Priority: {selected.priority}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium">Action</label>
                <select
                  className="mt-1 input"
                  value=""
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "Medicine Prescription"){
                      setShowPrescription(true)}
                    else if  (v === "Video Call") {alert("Video call simulated")}
                    else if (v === "Refer to Hospital")
                     { alert("Refer to Hospital simulated")}
                        e.target.value = "";

                  }}
                >
                  <option>Select Action</option>
                  <option>Video Call</option>
                  <option>Refer to Hospital</option>
                  <option>Medicine Prescription</option>
                </select>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => markDone(selected)}
                  className={`px-4 py-2  ${
                    selected.medicines.length > 0
                      ? "bg-green-400"
                      : "bg-green-600"
                  }  text-white rounded`}
                  // disabled={
                  //   !(
                  //     selected.printed &&
                  //     selected.medicines &&
                  //     selected.medicines.length > 0
                  //   )
                  // }  
                >
                  Mark as Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showPrescription && selected && (
        <PrescriptionModal
          selectedPatient={selected}
          onClose={() => setShowPrescription(false)}
          onSelectMedicines={(meds) => {
            dispatch({
              type: "UPDATE_PATIENT",
              payload: { id: selected.id, medicines: meds, printed: false  },
            });
            alert("Medicines saved");
          }}
          onPrint={(meds) => onPrintPrescription(meds)}
          printed={selected.printed}
        />
      )}
    </div>
  );
}
