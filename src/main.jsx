// src/main.jsx (Vite / CRA / typical)
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from 'react-hot-toast';

import App from "./App";

const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
   
     <Toaster position="top-right" />
      <App />
    
  </React.StrictMode>
);
