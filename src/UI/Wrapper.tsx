import React from "react";
import type { WrapperPropsType } from "./ui-types/WrapperPropsType";

const Wrapper: React.FC<WrapperPropsType> = ({ children, className }) => {
  return <div className={`${className}`}>{children}</div>;
};

export default Wrapper;
