import React, { useState, useEffect } from "react";
import axios from "axios";

function Todo() {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);
    const [editId, setEditId] = useState(null);

    // ✅ Load data from backend
    useEffect(() => {
        fetchTodos();
    }, []);


    const fetchTodos = async () => {
        try {
            const res = await axios.get("http://localhost:5000/todos");
            setTodos(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    // ✅ Add or Update Task
    const addTask = async () => {
        if (task.trim() === "") return;

        try {
            if (editId !== null) {
                // UPDATE API
                await axios.put(`http://localhost:5000/todos/${editId}`, {
                    text: task,
                });
                setEditId(null);
            } else {
                // ADD API
                await axios.post("http://localhost:5000/todos", {
                    text: task,
                });
            }

            setTask("");
            fetchTodos(); // refresh list
        } catch (err) {
            console.log(err);
        }
    };

    // ✅ Delete Task
    const deleteTask = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/todos/${id}`);
            fetchTodos();
        } catch (err) {
            console.log(err);
        }
    };

  n
    const toggleComplete = async (todo) => {
        try {
            await axios.put(`http://localhost:5000/todos/${todo._id}`, {
                completed: !todo.completed,
            });
            fetchTodos();
        } catch (err) {
            console.log(err);
        }
    };

    // ✅ Edit Task
    const editTask = (todo) => {
        setTask(todo.text);
        setEditId(todo._id);
    };

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Todo List</h2>

            <input
                type="text"
                value={task}
                placeholder="Enter task..."
                onChange={(e) => setTask(e.target.value)}
                style={{
                    width: "300px",
                    height: "40px",
                    fontSize: "16px",
                    padding: "5px",
                }}
            />

            <button
                onClick={addTask}
                style={{
                    width: "120px",
                    height: "40px",
                    fontSize: "16px",
                    marginLeft: "10px",
                }}
            >
                {editId !== null ? "Update" : "Add"}
            </button>

            <ul style={{ listStyle: "none", padding: 0 }}>
                {todos.map((todo) => (
                    <li
                        key={todo._id}
                        style={{
                            margin: "10px auto",
                            padding: "10px",
                            width: "400px",
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                        }}
                    >
                        <span
                            onClick={() => toggleComplete(todo)}
                            style={{
                                cursor: "pointer",
                                textDecoration: todo.completed
                                    ? "line-through"
                                    : "none",
                            }}
                        >
                            {todo.text}
                        </span>

                        <div>
                            <button onClick={() => editTask(todo)}>
                                Update
                            </button>

                            <button
                                onClick={() => deleteTask(todo._id)}
                                style={{ marginLeft: "10px" }}
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Todo;