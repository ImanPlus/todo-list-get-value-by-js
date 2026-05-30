type Bt = {
  children: React.ReactNode;
  onClick?: () => void;
};

const Button = ({ children, onClick }: Bt) => {
  return (
    <div className="bg-blue-400 p-1.5 rounded-md font-semibold hover:shadow-md">
      <button onClick={onClick} className=" cursor-pointer whitespace-nowrap">
        {children}
      </button>
    </div>
  );
};

export default Button;
