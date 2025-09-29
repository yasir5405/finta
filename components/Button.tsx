import { cn } from "@/lib/utils";

const Button = ({
  children,
  className,
}: {
  children: string | React.ReactNode;
  className?: string;
}) => {
  return (
    <button
      className={cn(
        "bg-[#2679f3] text-white px-4 py-2 rounded-lg cursor-pointer shadow-lg text-shadow-lg tracking-wide",
        className
      )}
    >
      {children}
    </button>
  );
};

export default Button;
