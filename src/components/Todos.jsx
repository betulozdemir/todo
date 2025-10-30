import { useEffect, useState } from "react";
import { auth, db } from "../firebase.js";
import {
  collection,
  addDoc,
  query,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const user = auth.currentUser;
  const navigate = useNavigate();

  if (!user) {
    navigate("/");
    return null;
  }

  const todosRef = user ? collection(db, "todos", user.uid, "userTodos") : null;

  useEffect(() => {
    if (!todosRef) return;

    const q = query(todosRef, orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTodos(data);
    });

    return () => unsubscribe();
  }, [user]);

  const handleAdd = async () => {
    if (!newTodo.trim() || !todosRef) return;
    await addDoc(todosRef, { title: newTodo, completed: false, createdAt: serverTimestamp() });
    setNewTodo("");
  };

  const toggleComplete = async (id, completed) => {
    if (!todosRef) return;
    await updateDoc(doc(todosRef, id), { completed: !completed });
  };

  const handleDelete = async (id) => {
    if (!todosRef) return;
    await deleteDoc(doc(todosRef, id));
  };

  const handleLogout = async () => {
    await auth.signOut();
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Todo Listem</h2>
        <button onClick={handleLogout} className="bg-red-500 text-white p-1 rounded">
          Çıkış Yap
        </button>
      </div>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Yeni todo"
          className="flex-1 p-2 border rounded"
        />
        <button onClick={handleAdd} className="bg-green-500 text-white p-2 rounded">
          Ekle
        </button>
      </div>
      <ul className="space-y-2">
        {todos.map((todo) => (
          <li key={todo.id} className="flex justify-between items-center p-2 border rounded">
            <span
              className={`flex-1 ${todo.completed ? "line-through text-gray-400" : ""}`}
              onClick={() => toggleComplete(todo.id, todo.completed)}
            >
              {todo.title}
            </span>
            <button onClick={() => handleDelete(todo.id)} className="text-red-500">
              Sil
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
