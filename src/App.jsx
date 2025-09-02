import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const guardados = localStorage.getItem("todos");
    return guardados ? JSON.parse(guardados) : [];
  });
  const [value, setValue] = useState("");
  const [editando, setEditando] = useState(null); 
  const [textoEditado, setTextoEditado] = useState(""); 

  const addTodo = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    setTodos((prev) => {
      const nuevos = [...prev, { id: Date.now(), text: value, completed: false }];
      localStorage.setItem("todos", JSON.stringify(nuevos));
      return nuevos;
    });
    setValue("");
  };

  const toggleTodo = (id) => {
    setTodos((prev) => {
      const actualizados = prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      );
      localStorage.setItem("todos", JSON.stringify(actualizados));
      return actualizados;
    });
  };

  const deleteTodo = (id) => {
    setTodos((prev) => {
      const filtrados = prev.filter((todo) => todo.id !== id);
      localStorage.setItem("todos", JSON.stringify(filtrados));
      return filtrados;
    });
  };

  const iniciarEdicion = (index) => {
    setEditando(index);
    setTextoEditado(todos[index].text);
  };

  const guardarEdicion = (index) => {
    if (textoEditado.trim() === "") return;
    setTodos((prev) => {
      const nuevaLista = [...prev];
      nuevaLista[index].text = textoEditado;
      localStorage.setItem("todos", JSON.stringify(nuevaLista));
      return nuevaLista;
    });
    setEditando(null);
    setTextoEditado("");
  };
  // Sincroniza localStorage si cambia el estado todos (por si hay otros cambios)
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const cancelarEdicion = () => {
    setEditando(null);
    setTextoEditado("");
  };

  return (
    <div className="app">
      <h1> TodoListApp ✅ </h1>

      <form onSubmit={addTodo}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Escribe una tarea..."
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {todos.map((todo, index) => (
          <li key={todo.id}>
            <button
              onClick={() => toggleTodo(todo.id)}
              className={`check-btn ${todo.completed ? "checked" : ""}`}
            >
              {todo.completed ? "✔" : "O"}
            </button>

            {editando === index ? (
              <>
                <input
                  type="text"
                  value={textoEditado}
                  onChange={e => setTextoEditado(e.target.value)}
                />
                <button onClick={() => guardarEdicion(index)}>Guardar</button>
                <button onClick={cancelarEdicion}>Cancelar</button>
              </>
            ) : (
              <span className={todo.completed ? "completed" : ""}>
                {todo.text}
                <button onClick={() => iniciarEdicion(index)}>Editar</button>
              </span>
            )}

            <button onClick={() => deleteTodo(todo.id)} className="delete-btn">
              ❌
            </button>
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;