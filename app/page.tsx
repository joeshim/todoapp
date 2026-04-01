"use client";

import { useState } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Next.jsを学ぶ", done: false },
    { id: 2, text: "Tailwindでデザインを整える", done: true },
  ]);
  const [trash, setTrash] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [trashOpen, setTrashOpen] = useState(false);

  const addTodo = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text: trimmed, done: false },
    ]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id: number) => {
    const target = todos.find((t) => t.id === id);
    if (!target) return;
    setTodos((prev) => prev.filter((t) => t.id !== id));
    setTrash((prev) => [target, ...prev]);
  };

  const restoreTodo = (id: number) => {
    const target = trash.find((t) => t.id === id);
    if (!target) return;
    setTrash((prev) => prev.filter((t) => t.id !== id));
    setTodos((prev) => [...prev, target]);
  };

  const clearCompleted = () => {
    const completed = todos.filter((t) => t.done);
    setTodos((prev) => prev.filter((t) => !t.done));
    setTrash((prev) => [...completed, ...prev]);
  };

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <main className="min-h-screen flex items-start justify-center pt-16 px-4 pb-16">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">
            ToDoリスト
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            {todos.length === 0
              ? "タスクはありません"
              : `${remaining} 件未完了 / ${todos.length} 件`}
          </p>
        </div>

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="新しいタスクを入力..."
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-800 placeholder-slate-300 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
          />
          <button
            onClick={addTodo}
            className="px-5 py-3 bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-700 text-white text-sm font-medium rounded-xl shadow-sm transition"
          >
            追加
          </button>
        </div>

        {/* Todo List */}
        <div className="space-y-2">
          {todos.length === 0 && (
            <div className="text-center py-12 text-slate-300 text-sm select-none">
              タスクを追加してみましょう
            </div>
          )}
          {todos.map((todo) => (
            <div
              key={todo.id}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-white border shadow-sm transition group ${
                todo.done ? "border-slate-100 opacity-60" : "border-slate-200"
              }`}
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                aria-label={todo.done ? "未完了に戻す" : "完了にする"}
                className="w-4 h-4 flex-shrink-0 rounded accent-indigo-500 cursor-pointer"
              />
              <span
                className={`flex-1 text-sm ${
                  todo.done ? "line-through text-slate-400" : "text-slate-700"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="opacity-0 group-hover:opacity-100 text-xs text-slate-300 hover:text-rose-400 transition"
              >
                削除
              </button>
            </div>
          ))}
        </div>

        {/* Clear completed */}
        {todos.some((t) => t.done) && (
          <div className="mt-4 text-right">
            <button
              onClick={clearCompleted}
              className="text-xs text-slate-400 hover:text-rose-400 transition"
            >
              完了済みをすべて削除
            </button>
          </div>
        )}

        {/* Deleted tasks */}
        {trash.length > 0 && (
          <div className="mt-8">
            <button
              onClick={() => setTrashOpen((v) => !v)}
              className="px-5 py-3 text-sm font-medium rounded-xl shadow-sm transition"
              style={{ backgroundColor: "#bbf7d0", color: "#166534" }}
            >
              完了済みタスク（{trash.length} 件）
            </button>

            {trashOpen && (
              <div className="mt-2 space-y-1.5">
                {trash.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-100"
                  >
                    <span className="flex-1 text-sm text-slate-400 line-through">
                      {todo.text}
                    </span>
                    <button
                      onClick={() => restoreTodo(todo.id)}
                      className="text-xs text-indigo-400 hover:text-indigo-600 transition"
                    >
                      復元
                    </button>
                  </div>
                ))}
                <div className="text-right pt-1">
                  <button
                    onClick={() => setTrash([])}
                    className="text-xs text-slate-300 hover:text-rose-400 transition"
                  >
                    完了済みタスクをすべて削除
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
