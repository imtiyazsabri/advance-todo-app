import React from "react";

function TodoInput({ task, setTask, addTodo }) {
  return (
    <>
      <input
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{
          padding: "8px",
          width: "65%",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
      <button 
      onClick={addTodo}
      style={{
      padding: "8px 12px",
      marginLeft: "10px",
      borderRadius: "5px",
      border: "none",
      backgroundColor: "#007bff",
      color: "#fff",
      cursor: "pointer",
    }}
      >Add</button>
    </>
  );
}

export default TodoInput;
