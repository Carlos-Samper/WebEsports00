import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { AppRouter } from "./components/layout/AppRouter";
import { TerminalLoader } from "./components/ui/TerminalLoader";
import "./styles/globals.css";

function AppRoot() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <TerminalLoader onComplete={() => setLoading(false)} />}
      <div style={{ visibility: loading ? 'hidden' : 'visible' }}>
        <AppRouter />
      </div>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppRoot />
  </React.StrictMode>
);
