import type React from "react";
import type { ContainerPropsType } from "./ui-types/ContainerPropsType";

const Container: React.FC<ContainerPropsType> = ({ children, className }) => {
  return <div className={`${className} m-auto max-w-[1200px]`}>{children}</div>;
};

export default Container;
