import { useState, useEffect } from "react";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { Moon, PencilIcon, PlusIcon, Sun, X } from "lucide-react";
import { useTheme } from "./components/ThemeContext";

interface Task {
  id: number;
  taskTitle: string;
  isDone: boolean;
  isEditing: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState<string>("");
  const [editText, setEditText] = useState<string>("");
  const [searchText, setSearchText] = useState<string>("");
  const [filter, setFilter] = useState<"all" | "done" | "notDone">("all");

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      setTasks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const filteredByStatus = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  const finalTasks = filteredByStatus.filter((task) =>
    task.taskTitle.toLowerCase().includes(searchText.toLowerCase())
  );

  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen p-10">
      <Button onClick={toggleTheme}>
        {theme === "light" ? <Moon /> : <Sun />}
      </Button>

      <header>
        <h1 className="text-5xl font-extrabold text-center">Task Manager</h1>
      </header>

      <div className="flex gap-2 max-w-2xl mx-auto mt-10">
        <Input
          className="bg-white"
          placeholder="Enter task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <Button
          onClick={() => {
            if (text.trim() === "") return;
            setTasks([
              ...tasks,
              {
                id: Date.now(),
                taskTitle: text,
                isDone: false,
                isEditing: false,
              },
            ]);
            setText("");
          }}
        >
          <PlusIcon /> Add
        </Button>
      </div>

      <div className="mt-10 p-10 border-2 rounded-lg max-w-2xl mx-auto">
        <div className="my-5 space-x-2">
          <Button
            onClick={() => setFilter("all")}
            className={`${
              filter === "all" ? "bg-gray-400 hover:bg-gray-400" : ""
            }`}
          >
            All
          </Button>
          <Button
            onClick={() => setFilter("done")}
            className={`${
              filter === "done" ? "bg-gray-400 hover:bg-gray-400" : ""
            }`}
          >
            Done
          </Button>
          <Button
            onClick={() => setFilter("notDone")}
            className={`${
              filter === "notDone" ? "bg-gray-400 hover:bg-gray-400" : ""
            }`}
          >
            Not Done
          </Button>
        </div>

        <Input
          placeholder="Search..."
          className="mb-5 bg-white"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <h2 className="text-xl font-bold border-b mb-3">Tasks</h2>

        {finalTasks.length > 0 ? (
          finalTasks.map((task) => (
            <div
              className="text-sm font-semibold border border-b-2 rounded-lg p-2 mb-2 flex items-center justify-between gap-2"
              key={task.id}
            >
              <div className="flex items-center gap-2">
                <Input
                  type="checkbox"
                  className="size-4"
                  checked={task.isDone}
                  onChange={() => {
                    setTasks((previousTasks) =>
                      previousTasks.map((previousTask) =>
                        previousTask.id === task.id
                          ? { ...previousTask, isDone: !task.isDone }
                          : previousTask
                      )
                    );
                  }}
                />

                {!task.isEditing ? (
                  <p
                    className={task.isDone ? "text-gray-500 line-through" : ""}
                  >
                    {task.taskTitle}
                  </p>
                ) : (
                  <Input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                )}
              </div>

              <div className="flex gap-2">
                {!task.isEditing ? (
                  <Button
                    onClick={() => {
                      setEditText(task.taskTitle);
                      setTasks((previousTasks) =>
                        previousTasks.map((prev) =>
                          prev.id === task.id
                            ? { ...prev, isEditing: true }
                            : prev
                        )
                      );
                    }}
                  >
                    <PencilIcon />
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      if (editText.trim() === "") return;
                      setTasks((previousTasks) =>
                        previousTasks.map((prev) =>
                          prev.id === task.id
                            ? {
                                ...prev,
                                isEditing: false,
                                taskTitle: editText,
                              }
                            : prev
                        )
                      );
                      setEditText("");
                    }}
                  >
                    Save
                  </Button>
                )}

                <Button
                  variant="destructive"
                  onClick={() =>
                    setTasks((prev) => prev.filter((pt) => pt.id !== task.id))
                  }
                >
                  <X />
                </Button>
              </div>
            </div>
          ))
        ) : (
          <p>no tasks found</p>
        )}
      </div>
    </div>
  );
}

export default App;
