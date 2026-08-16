import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Memory from "./components/Memory/Memory";

function PlaceholderPage({ title }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "#080b12",
        color: "white",
      }}
    >
      <h1>{title}</h1>

      <p style={{ opacity: 0.6 }}>
        This Zenviq feature is coming next.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/memory"
          element={<Memory />}
        />

        <Route
          path="/conversations"
          element={
            <PlaceholderPage title="Conversations" />
          }
        />

        <Route
          path="/actions"
          element={
            <PlaceholderPage title="Actions" />
          }
        />

        <Route
          path="/tasks"
          element={
            <PlaceholderPage title="Tasks" />
          }
        />

        <Route
          path="/search"
          element={
            <PlaceholderPage title="Search" />
          }
        />

        <Route
          path="/settings"
          element={
            <PlaceholderPage title="Settings" />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;