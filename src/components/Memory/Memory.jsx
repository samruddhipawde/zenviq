import { useEffect, useState } from "react";
import {
  Brain,
  Trash2,
  Plus,
  Search,
  X,
} from "lucide-react";

import {
  getMemories,
  saveMemory,
  searchMemories,
  deleteMemory,
} from "../../services/memoryService";

import "./Memory.css";

function Memory() {
  const [memories, setMemories] = useState([]);
  const [search, setSearch] = useState("");
  const [newMemory, setNewMemory] = useState("");
  const [showAdd, setShowAdd] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // =======================================================
  // LOAD MEMORIES
  // =======================================================

  const loadMemories = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMemories();

      setMemories(data);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // =======================================================
  // INITIAL LOAD
  // =======================================================

  useEffect(() => {
    loadMemories();
  }, []);

  // =======================================================
  // SEARCH
  // =======================================================

  const handleSearch = async (value) => {
    setSearch(value);

    if (!value.trim()) {
      loadMemories();
      return;
    }

    try {
      setError("");

      const results = await searchMemories(
        value.trim()
      );

      setMemories(results);
    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  // =======================================================
  // ADD MEMORY
  // =======================================================

  const handleSave = async (event) => {
    event.preventDefault();

    const content = newMemory.trim();

    if (!content) return;

    try {
      setSaving(true);
      setError("");

      const memory = await saveMemory(content);

      setMemories((previous) => [
        memory,
        ...previous,
      ]);

      setNewMemory("");
      setShowAdd(false);

    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  // =======================================================
  // DELETE MEMORY
  // =======================================================

  const handleDelete = async (id) => {
    try {
      setError("");

      await deleteMemory(id);

      setMemories((previous) =>
        previous.filter(
          (memory) => memory.id !== id
        )
      );

    } catch (err) {
      console.error(err);
      setError(err.message);
    }
  };

  return (
    <div className="memory-page">

      {/* =================================================
          HEADER
          ================================================= */}

      <div className="memory-header">

        <div>
          <div className="memory-title-row">

            <div className="memory-icon">
              <Brain size={22} />
            </div>

            <div>
              <h1>Memory</h1>

              <p>
                Things Zenviq remembers about you.
              </p>
            </div>

          </div>
        </div>

        <button
          className="memory-add-btn"
          onClick={() => setShowAdd(true)}
        >
          <Plus size={17} />
          Add memory
        </button>

      </div>


      {/* =================================================
          SEARCH
          ================================================= */}

      <div className="memory-search">

        <Search size={18} />

        <input
          type="text"
          value={search}
          onChange={(event) =>
            handleSearch(event.target.value)
          }
          placeholder="Search your memories..."
        />

      </div>


      {/* =================================================
          ERROR
          ================================================= */}

      {error && (
        <div className="memory-error">
          {error}
        </div>
      )}


      {/* =================================================
          ADD MEMORY FORM
          ================================================= */}

      {showAdd && (
        <div className="memory-form-card">

          <div className="memory-form-header">

            <h3>Add a memory</h3>

            <button
              onClick={() => {
                setShowAdd(false);
                setNewMemory("");
              }}
            >
              <X size={18} />
            </button>

          </div>

          <form onSubmit={handleSave}>

            <textarea
              value={newMemory}
              onChange={(event) =>
                setNewMemory(event.target.value)
              }
              placeholder="What should Zenviq remember?"
              rows={4}
              autoFocus
            />

            <button
              type="submit"
              disabled={
                saving ||
                !newMemory.trim()
              }
            >
              {saving
                ? "Saving..."
                : "Save memory"}
            </button>

          </form>

        </div>
      )}


      {/* =================================================
          MEMORY LIST
          ================================================= */}

      <div className="memory-content">

        {loading ? (
          <div className="memory-empty">
            <p>Loading memories...</p>
          </div>

        ) : memories.length === 0 ? (

          <div className="memory-empty">

            <Brain size={38} />

            <h3>
              No memories yet
            </h3>

            <p>
              Tell Zenviq to remember something,
              or add a memory manually.
            </p>

          </div>

        ) : (

          <div className="memory-list">

            {memories.map((memory) => (

              <div
                className="memory-card"
                key={memory.id}
              >

                <div className="memory-card-main">

                  <div className="memory-card-icon">
                    <Brain size={17} />
                  </div>

                  <div className="memory-card-content">

                    <p>
                      {memory.content}
                    </p>

                    <span>
                      {memory.created_at
                        ? new Date(
                            memory.created_at
                          ).toLocaleString()
                        : ""}
                    </span>

                  </div>

                </div>

                <button
                  className="memory-delete-btn"
                  onClick={() =>
                    handleDelete(memory.id)
                  }
                  title="Delete memory"
                >
                  <Trash2 size={17} />
                </button>

              </div>

            ))}

          </div>
        )}

      </div>

    </div>
  );
}

export default Memory;