import Button from "./Ui/Button";
import Input from "./Ui/Input";

type OperationsProps = {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  btClick: () => void;
  btLbl: string;
};

const Operations = ({
  value,
  onChange,
  placeholder = "Enter Something...",
  btClick,
  btLbl,
}: OperationsProps) => {
  return (
    <div className="flex justify-center items-center gap-3 border border-white rounded-md p-2">
      <Input value={value} onChange={onChange} placeholder={placeholder} />
      <Button onClick={btClick}>{btLbl}</Button>
    </div>
  );
};

export default Operations;
