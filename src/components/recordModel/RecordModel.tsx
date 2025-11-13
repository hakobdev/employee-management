import type React from "react";
import { X } from "lucide-react";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { addNewRecord } from "../../store/recordsSlice";
import toast from "react-hot-toast";
import { Formik, Form } from "formik";
import { recordValidationSchema } from "../../helpers/recordFormValidation";
import Input from "../../UI/Input";
import Button from "../../UI/Button";

type RecordModelPropsType = {
  setShowModel: (val: boolean) => void;
};

const RecordModel: React.FC<RecordModelPropsType> = ({ setShowModel }) => {
  const dispatch = useAppDispatch();

  const initialValue = {
    name: "",
    email: "",
    phone: "",
    position: "",
  };

  return (
    <div
      onClick={() => setShowModel(false)}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white  rounded-md shadow-sm w-[320px]"
      >
        <div className="flex justify-between items-center border-b p-4 border-gray-200">
          <h2 className="font-semibold text-gray-900">Register New Record</h2>
          <X
            onClick={() => setShowModel(false)}
            size={21}
            className="cursor-pointer text-gray-900 hover:opacity-40"
          />
        </div>

        <Formik
          initialValues={initialValue}
          validationSchema={recordValidationSchema}
          validateOnBlur={true}
          validateOnChange={true}
          onSubmit={(values) => {
            dispatch(addNewRecord(values));
            setShowModel(false);
            toast.success("Record added successfully!");
          }}
        >
          <Form className="flex flex-col p-4 gap-1.5 text-gray-900 border-b border-gray-200">
            {["name", "email", "phone", "position"].map((el, i) => {
              return (
                <Input
                  id={el}
                  label={`${el}*`}
                  name={el}
                  key={i}
                  className="placeholder-gray-400 focus:placeholder-transparent border border-gray-200 rounded-sm text-[12px] pt-2 pb-2 pl-1.5 "
                  type="text"
                  placeholder={`Enter ${el}`}
                />
              );
            })}

            <div className="flex justify-between py-4 px-3 ">
              <Button
                onClick={() => {
                  setShowModel(false);
                }}
                className="cursor-pointer bg-gray-200 opacity-[0.9] hover:opacity-[1] text-gray-700 rounded-sm text-[12px] border px-10 py-1 border-gray-200"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className=" cursor-pointer bg-blue-600 opacity-[0.9] hover:opacity-[1]   text-gray-50 rounded-sm text-[12px] border px-10 py-1 border-gray-300"
              >
                Register
              </Button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default RecordModel;
