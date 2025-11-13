import type React from "react";
import type { ButtonPropsType } from "./ui-types/ButtonPropsType";

const Button: React.FC<ButtonPropsType> = ({
  onClick,
  type,
  className,
  children,
}) => {
  return (
    <button type={type} onClick={onClick} className={className}>
      {children}
    </button>
  );
};

export default Button;
