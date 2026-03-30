import React from "react";

function Filter({ filter, setFilter, total, completed, pending }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <button
        style={{
          margin: "5px",
          padding: "6px 10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          cursor: "pointer",
        }}
        onClick={() => setFilter("all")}>
        All: {total}
      </button>
      <button
        style={{
          margin: "5px",
          padding: "6px 10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          cursor: "pointer",
        }}
        onClick={() => setFilter("completed")}>
        Completed: {completed}
      </button>
      <button
        style={{
          margin: "5px",
          padding: "6px 10px",
          borderRadius: "5px",
          border: "1px solid #ccc",
          cursor: "pointer",
        }}
        onClick={() => setFilter("pending")}>
        Pending: {pending}
      </button>
    </div>
  );
}

export default Filter;
