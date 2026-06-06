import { useState } from "react";
import Chart from "../components/Ui/chart";
import type { Column } from "../types/column";
import type { Task } from "../types/todo";
import NewTask from "../components/NewTask";
import AddCol from "../components/AddCol";

const MainPage = () => {
  const [columns, setColumns] = useState<Column[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);

  // Adding new task
  const handleNewTask = (title: string, description: string) => {
    const newTask: Task = {
      id: String(Date.now()),
      title: title.trim(),
      description: description.trim(),
      status: columns[0].id,
    };

    setTasks([...tasks, newTask]);
  };

  // Adding new column
  const handleAddCol = (title: string) => {
    const newCol: Column = {
      id: String(Date.now()),
      title: title.trim(),
    };

    setColumns([...columns, newCol]);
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
        <NewTask onAddTask={handleNewTask} columnsCount={columns.length} />

        <AddCol onAddCol={handleAddCol} columnsCount={columns.length} />
      </div>
    </div>
  );
};

export default MainPage;
