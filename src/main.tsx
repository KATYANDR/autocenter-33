import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import { CallbackModalProvider } from "./context/CallbackModalContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <CallbackModalProvider>
        <App />
      </CallbackModalProvider>
    </BrowserRouter>
  </StrictMode>,
);
