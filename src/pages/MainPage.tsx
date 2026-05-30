import { useState } from "react";
import Operations from "../components/Operations";
import Chart from "../components/Ui/chart";
import type { Column } from "../types/column";
import type { Task } from "../types/todo";

const MainPage = () => {
  const [textTask, settextTask] = useState("");
  const [textCol, setTextCol] = useState("");
  const [columns, setColumns] = useState<Column[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  // New Task Input
  const handleInputValue = (e: React.ChangeEvent<HTMLInputElement>) =>
    settextTask(e.target.value);

  // Column Input
  const handleInputCol = (e: React.ChangeEvent<HTMLInputElement>) =>
    setTextCol(e.target.value);

  // Operation of adding new task
  const handleNewTask = () => {
    if (!textTask.trim()) return;

    const newTask: Task = {
      id: String(Date.now()),
      title: textTask.trim(),
      status: columns[0].id,
    };

    setTasks([...tasks, newTask]);
    settextTask("");
  };

  // Operation of adding new column
  const handleAddCol = () => {
    if (!textCol.trim() || columns.length >= 3) return;

    const newCol: Column = {
      id: String(Date.now()),
      title: textCol.trim(),
    };

    setColumns([...columns, newCol]);
    setTextCol("");
  };

  // Move next column
  const handleMoveNext = (taskId: string) => {
    setTasks((prevTask) =>
      prevTask.map((task) => {
        if (task.id !== taskId) return task;

        const currentIndex = columns.findIndex((col) => col.id === task.status);
        if (currentIndex === -1) return task;

        const nextCol = columns[currentIndex + 1];
        if (!nextCol) return task;

        return {
          ...task,
          status: nextCol.id,
        };
      }),
    );
  };

  // Move prev column
  const handleMovePrev = (taskId: string) => {
    setTasks((prevTask) =>
      prevTask.map((task) => {
        if (task.id !== taskId) return task;

        const currentIndex = columns.findIndex((col) => col.id === task.status);
        if (currentIndex === -1) return task;

        const nextCol = columns[currentIndex - 1];
        if (!nextCol) return task;

        return {
          ...task,
          status: nextCol.id,
        };
      }),
    );
  };

  return (
    <div className="grid grid-cols-6 md:grid-cols-12 gap-3 items-start">
      <div className="col-span-6">
        <Chart
          columns={columns}
          tasks={tasks}
          onMoveNext={handleMoveNext}
          onMovePrev={handleMovePrev}
        />
      </div>
      <div className="col-span-6 flex flex-col justify-center gap-5">
        <Operations
          value={textTask}
          onChange={handleInputValue}
          placeholder="Enter new task..."
          btClick={handleNewTask}
          btLbl="New Task"
        />

        <Operations
          value={textCol}
          onChange={handleInputCol}
          placeholder="Enter new column..."
          btClick={handleAddCol}
          btLbl="Add Col"
        />
      </div>
    </div>
  );
};

export default MainPage;
