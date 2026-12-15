type ButtonProps = {
  text: string;
  varient?: "primary" | "outline";
};

const ButtonK = ({ text, varient = "primary" }: ButtonProps) => {
  return (
    <button
      className={
        varient == "primary"
          ? "bg-blue-600 px-4 py-1 rounded-md hover:bg-gray-500 cursor-pointer"
          : "border px-4 py-1 rounded-lg cursor-pointer"
      }
    >
      {text}
    </button>
  );
};

export default ButtonK;
