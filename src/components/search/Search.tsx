import type React from "react";
import { Search as SearchIcon } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setSearchTerm } from "../../store/recordsSlice";
import Button from "../../UI/Button";

type SearchPropsType = {
  setShowModel: (val: boolean) => void;
};

const Search: React.FC<SearchPropsType> = ({ setShowModel }) => {
  const [inputData, setInputData] = useState("");
  const [focus, setFocus] = useState(true);

  const dispatch = useDispatch();

  const onChangeInputHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputData(e.target.value);
    dispatch(setSearchTerm(e.target.value));
  };

  return (
    <div className="w-full flex flex-row justify-between gap-2.5 items-center bg-white p-4 rounded-md shadow-sm">
      {focus && (
        <SearchIcon className="absolute pl-1.5" size={21} color="grey" />
      )}
      <input
        type="text"
        value={inputData}
        onFocus={() => setFocus(false)}
        onBlur={() => setFocus(true)}
        onChange={onChangeInputHandler}
        className={`hover:bg-gray-50 w-full h-8.5 border border-gray-300  rounded-sm text-[14px] text-gray-600  hover:bg-gray-100" placeholder-gray-400 focus:placeholder-transparent ${
          focus ? "pl-5.5" : "pl-1.5"
        }`}
        placeholder={"Search by name, email or position"}
      />
      <Button
        onClick={() => setShowModel(true)}
        className="flex justify-center items-center gap-3.5 w-[300px] h-8.5  rounded-sm text-sm text-gray-100 p-1 cursor-pointer bg-blue-600 opacity-[0.9] hover:opacity-[1]"
      >
        <span className="text-2xl font-extralight">+</span> Add New Record
      </Button>
    </div>
  );
};

export default Search;
