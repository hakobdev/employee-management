import type React from "react";
import { X } from "lucide-react";
import type { DemoRecordsType } from "../../data/demoRecords";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import toast from "react-hot-toast";
import { Form, Formik } from "formik";
import { recordValidationSchema } from "../../helpers/recordFormValidation";
import Input from "../../UI/Input";
import { updateRecord } from "../../store/recordsSlice";
import Button from "../../UI/Button";

const UpdateWindow: React.FC<{
  setShowUpdatewindow: (val: boolean) => void;
  getItem: DemoRecordsType;
}> = ({ setShowUpdatewindow, getItem }) => {
  const dispatch = useAppDispatch();

  const fields: (keyof typeof initialValue)[] = [
    "name",
    "email",
    "phone",
    "position",
  ];

  const initialValue = {
    id: getItem.id,
    name: getItem.name,
    email: getItem.email,
    phone: getItem.phone,
    position: getItem.position,
  };

  return (
    <div
      onClick={() => setShowUpdatewindow(false)}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white  rounded-md shadow-sm w-[320px]"
      >
        <div className="flex justify-between items-center border-b p-4 border-gray-200">
          <h2 className="font-semibold text-gray-900">Edit Record</h2>
          <X
            onClick={() => setShowUpdatewindow(false)}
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
            dispatch(updateRecord(values));
            setShowUpdatewindow(false);
            toast.success("Record updated successfully!");
          }}
        >
          <Form className="flex flex-col p-4 gap-1.5 text-gray-900 border-b border-gray-200">
            {fields.map((el, i) => {
              return (
                <Input
                  id={el}
                  key={i}
                  label={`${el}*`}
                  name={el}
                  className="placeholder-gray-400 focus:placeholder-transparent border border-gray-200 rounded-sm text-[10px] pt-2 pb-2 pl-1.5 "
                />
              );
            })}
            <div className="flex justify-between py-4 px-5 ">
              <Button
                onClick={() => {
                  setShowUpdatewindow(false);
                }}
                className="cursor-pointer bg-gray-200 opacity-[0.9] hover:opacity-[1] text-gray-700 rounded-sm text-[12px] border px-10 py-1 border-gray-200"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className=" cursor-pointer bg-blue-600 opacity-[0.9] hover:opacity-[1]   text-gray-50 rounded-sm text-[12px] border px-10 py-1 border-gray-300"
              >
                Save
              </Button>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default UpdateWindow;
