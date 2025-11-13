import type React from "react";
import { Field, ErrorMessage as Error } from "formik";
import type { InputPropsType } from "./ui-types/InputPropsType";

const Input: React.FC<InputPropsType> = ({
  id,
  label,
  name,
  placeholder,
  type,
  className,
}) => {
  return (
    <div className="flex flex-col">
      <label className="text-[10px]" htmlFor={id}>
        {label}
      </label>
      <Field
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        className={className}
      />
      <Error className="block absolute top-full pl-1.5 " name={name}>
        {(error) => <span className="text-[10px] text-red-700">{error}</span>}
      </Error>
    </div>
  );
};

export default Input;
