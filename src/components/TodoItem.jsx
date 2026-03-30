import React from "react";

function TodoItem({ t, todos, setTodos }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        margin: "10px 0",
        padding: "10px",
        borderRadius: "8px",
        backgroundColor: "#f9f9f9",
      }}>
      <span
        onClick={() => {
          const newTodos = todos.map((item) =>
            item.id === t.id ? { ...item, completed: !item.completed } : item,
          );
          setTodos(newTodos);
        }}
        style={{
          textDecoration: t.completed ? "line-through" : "none",
          cursor: "pointer",
        }}>
        {t.text}
      </span>

      <div>
        <button
          onClick={() => {
            const newTodos = todos.filter((item) => item.id !== t.id);
            setTodos(newTodos);
          }}
          style={{
            marginLeft: "8px",
            border: "none",
            backgroundColor: "transparent",
            cursor: "pointer",
            fontSize: "16px",
          }}>
          ❌
        </button>

        <button
          onClick={() => {
            const newText = prompt("Edit your Task:", t.text);
            if (!newText) return;

            const newTodos = todos.map((item) =>
              item.id === t.id ? { ...item, text: newText } : item,
            );
            setTodos(newTodos);
          }}
          style={{ marginLeft: "10px" }}>
          ✏️
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
