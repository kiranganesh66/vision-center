import React from "react";
import { Field, ErrorMessage, Formik, Form as FORM } from "formik";
import * as Yup from "yup";
import { usePatients } from "../store/patientStore";

export default function PatientForm() {
  const { state, dispatch } = usePatients();

  const initialValues = {
    name: "",
    age: "",
    details: "",
    priority: "Medium",
    doctorId: state.doctors[0].id,
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    age: Yup.number()
      .positive("Age must be positive")
      .required("Valid age required")
      .min(1, "Age must be at least 1")
      .max(100, "Age cannot be more than 100"),

    doctorId: Yup.string().required("Select doctor"),
    details: Yup.string().required("Details required"),
  });

  const handleSubmit = (values, { resetForm }) => {
    dispatch({ type: "ADD_PATIENT", payload: values });
    alert("Patient registered and assigned");
    resetForm();
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {({ values, handleChange }) => (
        <FORM className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <Field
                name="name"
                value={values.name}
                onChange={handleChange}
                className="mt-1 input"
                placeholder="Enter the Name"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="errorMsg text-sm text-red-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Age</label>
              <Field
                type="number"
                min="1"
                max="100"
                name="age"
                value={values.age}
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (e.key === "-" || e.key === "+") e.preventDefault(); // stops - and +
                }}
                className="mt-1 input"
                placeholder="Enter the Age"
              />
              <ErrorMessage
                name="age"
                component="div"
                className="errorMsg text-sm text-red-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Details</label>
            <Field
              name="details"
              value={values.details}
              onChange={handleChange}
              className="mt-1 input"
              as="textarea"
              placeholder="Enter the Details"
            />
            <ErrorMessage
              name="details"
              component="div"
              className="errorMsg text-sm text-red-600"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium">Priority</label>
              <select
                name="priority"
                value={values.priority}
                onChange={handleChange}
                className="mt-1 input"
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium">
                Assign to Doctor
              </label>
              <select
                name="doctorId"
                value={values.doctorId}
                onChange={handleChange}
                className="mt-1 input"
              >
                {state.doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>

              <ErrorMessage
                name="doctorId"
                component="div"
                className="errorMsg text-sm text-red-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Register & Assign
          </button>
        </FORM>
      )}
    </Formik>
  );
}
