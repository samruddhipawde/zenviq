import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Memory from "./components/Memory/Memory";
import Conversations from "./pages/Conversations/Conversations";
import Actions from "./pages/Actions/Actions";
import Tasks from "./pages/Tasks/Tasks";
import Search from "./pages/Search/Search";
import Settings from "./pages/Settings/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/memory" element={<Memory />} />

        <Route
          path="/conversations"
          element={<Conversations />}
        />

        <Route
          path="/actions"
          element={<Actions />}
        />

        <Route
          path="/tasks"
          element={<Tasks />}
        />

        <Route
          path="/search"
          element={<Search />}
        />

        <Route
          path="/settings"
          element={<Settings />}
        />

        <Route
          path="*"
          element={<Home />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;