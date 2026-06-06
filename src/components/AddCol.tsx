import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";

type ColProps = {
  onAddCol: (title: string) => void;
  columnsCount: number;
};

export default function AddCol({ onAddCol, columnsCount }: ColProps) {
  const schema = yup.object({
    title: yup.string().required(),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<{ title: string }>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: { title: string }) => {
    if (columnsCount >= 3) return;

    onAddCol(data.title);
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
          placeholder="Enter new column..."
        />
      </div>
      <div className="bg-blue-400 p-1.5 rounded-md font-semibold hover:shadow-md">
        <button className="cursor-pointer whitespace-nowrap">Add Col</button>
      </div>
      {errors.title && (
        <div className="text-red-500">{errors.title.message}</div>
      )}
    </form>
  );
}
