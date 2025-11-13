import type { ReactNode } from "react";

export type ButtonPropsType = {
  type?: "submit" | "reset" | "button" | undefined;
  children: ReactNode;
  className: string;
  onClick?: () => void;
};
