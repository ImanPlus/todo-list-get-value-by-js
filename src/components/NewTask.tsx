import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";

type TaskProps = {
  onAddTask: (title: string, description: string) => void;
  columnsCount: number;
};

type TaskFormData = {
  title: string;
  description: string;
};

export default function NewTask({ onAddTask, columnsCount }: TaskProps) {
  const schema = yup.object({
    title: yup.string().required(),
    description: yup.string().required(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: { title: string; description: string }) => {
    if (columnsCount === 0) {
      alert("Please add a column first!");
      return;
    }

    onAddTask(data.title, data.description);
    reset();
  };

  return (
    <form
      className="flex flex-col justify-center items-center gap-3 border border-white rounded-md p-2"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div className="flex justify-between items-center gap-3">
        <input
          {...register("title")}
          className="p-1.5 bg-white rounded-md"
          placeholder="Enter new task..."
        />
        <input
          {...register("description")}
          className="p-1.5 bg-white rounded-md"
          placeholder="Description"
        />
      </div>
      <div className="bg-blue-400 p-1.5 rounded-md font-semibold hover:shadow-md">
        <button className="cursor-pointer whitespace-nowrap">
          Create New Task
        </button>
      </div>
      {errors.title && <div className="text-red-500">{errors.title.message}</div>}
      {errors.description && <div className="text-red-500">{errors.description.message}</div>}
    </form>
  );
}
