import type { Column } from "../../types/column";
import type { Task } from "../../types/todo";

type ChartProps = {
  columns: Column[];
  tasks: Task[];
  onMoveNext: (taskId: string) => void;
  onMovePrev: (taskId: string) => void;
};

const Chart = ({ columns, tasks, onMoveNext, onMovePrev }: ChartProps) => {
  const gridClass =
    columns.length === 1
      ? "grid-cols-1"
      : columns.length === 2
        ? "grid-cols-2"
        : "grid-cols-3";

  const foo = (index: number) => {
    return index !== 0;
  };

  return (
    <div className={`grid ${gridClass} gap-3 items-start`}>
      {columns.map((col, index) => (
        // <Column items={tasks} id={col.id} index={index}  />
        <div
          key={col.id}
          className="bg-blue-100 rounded-md p-3 border border-blue-300"
        >
          <h3 className="font-bold text-lg text-center mb-3 border-b-2 border-amber-900">
            {col.title}
          </h3>

          <div className="space-y-2">
            {tasks
              .filter((task) => task.status === col.id)
              .map((task) => (
                <div key={task.id} className="flex items-center gap-2">
                  <div className="flex flex-col font-serif text-base text-center bg-white p-2 rounded shadow-sm flex-1">
                    <div>
                      <strong>Title: </strong> <span>{task.title}</span>
                    </div>
                    <div>
                      <strong>Description: </strong>{" "}
                      <span>{task.description}</span>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    {foo(index) && (
                      <button
                        className="bg-amber-700 p-1 rounded-md"
                        onClick={() => onMovePrev(task.id)}
                      >{`<`}</button>
                    )}
                    {index !== columns.length - 1 && (
                      <button
                        className="bg-amber-700 p-1 rounded-md"
                        onClick={() => onMoveNext(task.id)}
                      >{`>`}</button>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Chart;
