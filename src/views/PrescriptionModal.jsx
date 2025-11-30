import { useEffect, useState } from "react";

export default function PrescriptionModal({
  selectedPatient,
  onClose,
  onSelectMedicines,
  onPrint,
  printed,
}) {
  const [selectedMeds, setSelectedMeds] = useState([]);
  
  useEffect(() => {
    if (selectedPatient?.medicines && selectedPatient.medicines.length > 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedMeds(selectedPatient.medicines);
    } else {
      setSelectedMeds([]);
    }
  }, [selectedPatient]);

  // Mock medicines list
  const medicines = [
    "Paracetamol",
    "Aspirin",
    "Amoxicillin",
    "Cough Syrup",
    "Vitamin D",
    "Cetirizine",
  ];

  const toggleMedicine = (med) => {
    setSelectedMeds((prev) =>
      prev.includes(med)
        ? prev.filter((x) => x !== med)
        : [...prev, med]
    );
  };

  const handleSave = () => {
    if (selectedMeds.length === 0) {
      alert("Please select at least one medicine.");
      return;
    }
    onSelectMedicines(selectedMeds)
    // onClose()
    // if(selectedMeds.length > 1){
    // };
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-5 rounded shadow-lg w-96">
        <h2 className="text-xl font-bold mb-3">
          Prescription for {selectedPatient?.name}
        </h2>

        <div className="max-h-60 overflow-y-auto mb-3 border p-3 rounded">
          {medicines.map((med) => (
            <label key={med} className="flex items-center gap-2 mb-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedMeds.includes(med)}
                onChange={() => toggleMedicine(med)}
              />
              <span>{med}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-between mt-4">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Save
          </button>

          <button
            onClick={() => onPrint(selectedMeds)}
            disabled={selectedMeds.length === 0}
            className={`px-4 py-2 rounded ${
              selectedMeds.length === 0
                ? "bg-gray-400"
                : "bg-blue-600 text-white"
            }`}
          >
            {printed ? "Printed ✓" : "Print"}
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
