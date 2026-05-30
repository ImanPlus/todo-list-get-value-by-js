type InputProps = {
  value: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
  type?: string;
};

const Input = ({ value, onChange, placeholder, type = "text" }: InputProps) => {
  return (
    <div>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="p-1.5 bg-white rounded-md" 
      />
    </div>
  );
};

export default Input;
