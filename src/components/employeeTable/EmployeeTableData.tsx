import React from "react";
import { useAppSelector } from "../../hooks/useAppSelector";
import type { DemoRecordsType } from "../../data/demoRecords";
import Button from "../../UI/Button";

const EmployeTableData: React.FC<{
  setShowDeleteWindow: (val: boolean) => void;
  setGetItem: (val: DemoRecordsType) => void;
  setShowUpdatewindow: (val: boolean) => void;
}> = ({ setShowDeleteWindow, setGetItem, setShowUpdatewindow }) => {
  //for search filtering
  const filteredItems = useAppSelector((state) => {
    const { items, searchTerm } = state.records;
    if (!searchTerm) return items;
    return items.filter((item) => {
      return (
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.position.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  });

  return (
    <>
      {filteredItems.map((item: DemoRecordsType) => (
        <tr key={item.id} className="hover:bg-gray-50 transition-colors">
          <td className=" text-gray-900 px-6 py-2 whitespace-nowrap text-sm">
            {item.id}
          </td>
          <td className=" text-gray-900 px-6 py-2 whitespace-nowrap text-sm">
            {item.name}
          </td>
          <td className="hidden md:table-cell  text-gray-900 px-6 py-2 whitespace-nowrap text-sm">
            {item.email}
          </td>
          <td className="hidden lg:table-cell text-gray-900 px-6 py-2 whitespace-nowrap text-sm">
            {item.phone}
          </td>
          <td className="hidden sm:table-cell text-gray-900 px-6 py-2 whitespace-nowrap text-sm">
            {item.position}
          </td>
          <td className="flex gap-1.5 text-gray-900 px-6 py-2 whitespace-nowrap text-sm">
            <Button
              onClick={() => {
                setShowUpdatewindow(true);
                setGetItem(item);
              }}
              className="px-5 py-1.5 rounded-sm text-gray-100 cursor-pointer bg-blue-600 opacity-[0.9] hover:opacity-[1]"
            >
              Edit
            </Button>
            <Button
              onClick={() => {
                setShowDeleteWindow(true);
                setGetItem(item);
              }}
              className="px-5 py-1.5 rounded-sm text-gray-100 cursor-pointer bg-red-600 opacity-[0.8] hover:opacity-[1]"
            >
              Delete
            </Button>
          </td>
        </tr>
      ))}
    </>
  );
};

export default EmployeTableData;
