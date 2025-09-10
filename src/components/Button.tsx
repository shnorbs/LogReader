import { type ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClick: () => void;
}

const Button = ({ children, onClick }: Props) => {
  return (
    <button
      type="button"
      className="btn btn-danger bg-gradient top-left-button"
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;
