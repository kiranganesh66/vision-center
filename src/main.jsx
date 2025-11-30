import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";
import { PatientsProvider } from "./store/patientStore";

createRoot(document.getElementById("root")).render(
  <PatientsProvider >
  <BrowserRouter>
    <App />
  </BrowserRouter>
  </PatientsProvider>
);
