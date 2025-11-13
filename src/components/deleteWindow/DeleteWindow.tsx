import type React from "react";
import { X } from "lucide-react";
import type { DemoRecordsType } from "../../data/demoRecords";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { removeRecord } from "../../store/recordsSlice";
import toast from "react-hot-toast";
import Button from "../../UI/Button";

const DeleteWindow: React.FC<{
  setShowDeleteWindow: (val: boolean) => void;
  getItem: DemoRecordsType;
}> = ({ setShowDeleteWindow, getItem }) => {
  const dispatch = useAppDispatch();

  return (
    <div
      onClick={() => setShowDeleteWindow(false)}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className=" flex flex-col gap-7.5 w-[400px] h-[150px] bg-gray-50 p-6 relative"
      >
        <X
          onClick={() => setShowDeleteWindow(false)}
          size={20}
          className="absolute  right-2 top-2  text-gray-800 cursor-pointer hover:text-red-800"
        />
        <h2 className="text-sm text-gray-800">
          Are you sure you want to delete this item? <br /> If yes, please
          continue.
        </h2>
        <div className="flex justify-center items-center gap-3 ">
          <Button
            onClick={() => setShowDeleteWindow(false)}
            className="px-3 py-0.5 bg-gray-300 text-sm cursor-pointer text-gray-600 hover:opacity-[0.8] rounded-sm"
          >
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (getItem.id) {
                dispatch(removeRecord(getItem));
                setShowDeleteWindow(false);
                toast.success("Record deleted successfully!");
              }
            }}
            className="px-3 py-0.5 bg-red-700 text-sm cursor-pointer text-gray-50 hover:opacity-[0.8] rounded-sm"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteWindow;
