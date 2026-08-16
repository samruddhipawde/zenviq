import { useState } from "react";
import {
  Search as SearchIcon,
  Globe,
  ExternalLink,
  Clock3,
} from "lucide-react";

import "./Search.css";

function Search() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();

    if (!query.trim()) return;

    setSearched(true);
  };

  return (
    <div className="search-page">

      {/* HEADER */}

      <div className="search-header">
        <div>
          <span className="search-eyebrow">
            WEB SEARCH
          </span>

          <h1>Search</h1>

          <p>
            Search the web and find information with Zenviq.
          </p>
        </div>
      </div>


      {/* SEARCH BOX */}

      <form
        className="search-box"
        onSubmit={handleSearch}
      >
        <SearchIcon size={19} />

        <input
          type="text"
          placeholder="Search anything..."
          value={query}
          onChange={(event) =>
            setQuery(event.target.value)
          }
        />

        <button type="submit">
          Search
        </button>
      </form>


      {/* INITIAL STATE */}

      {!searched && (
        <div className="search-empty">

          <div className="search-empty-icon">
            <Globe size={25} />
          </div>

          <h2>Search with Zenviq</h2>

          <p>
            Ask about the latest news, technology,
            products, websites, or anything else.
          </p>

        </div>
      )}


      {/* SEARCH RESULTS */}

      {searched && (
        <div className="search-results">

          <div className="results-heading">

            <div>
              <h2>
                Search results
              </h2>

              <span>
                Results for "{query}"
              </span>
            </div>

            <span className="result-count">
              Web search
            </span>

          </div>


          {/* RESULT 1 */}

          <div className="result-card">

            <div className="result-icon">
              <Globe size={18} />
            </div>

            <div className="result-content">

              <h3>
                Search through Zenviq
              </h3>

              <p>
                Your search request will be processed
                through Zenviq's web search service.
              </p>

              <div className="result-meta">
                <span>
                  <Clock3 size={12} />
                  Just now
                </span>
              </div>

            </div>

            <ExternalLink size={16} />

          </div>


          {/* RESULT 2 */}

          <div className="result-card">

            <div className="result-icon">
              <SearchIcon size={18} />
            </div>

            <div className="result-content">

              <h3>
                Current information
              </h3>

              <p>
                Current search results will appear here
                when Zenviq's search service returns them.
              </p>

            </div>

            <ExternalLink size={16} />

          </div>

        </div>
      )}

    </div>
  );
}

export default Search;