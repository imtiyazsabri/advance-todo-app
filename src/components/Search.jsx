import React from "react";

function Search({ search, setSearch }) {
  return (
    <div style={{ margin: "20px" }}>
      <h2 style={{ color: "#333" }}>Search Task</h2>
      <input
        placeholder="Search Task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "8px",
          width: "80%",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}

export default Search;
