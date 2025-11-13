import React from "react";
import EmployeTableData from "./EmployeeTableData";
import type { DemoRecordsType } from "../../data/demoRecords";
import { useAppSelector } from "../../hooks/useAppSelector";

const EmployeeTable: React.FC<{
  setShowDeleteWindow: (val: boolean) => void;
  setGetItem: (val: DemoRecordsType) => void;
  setShowUpdatewindow: (val: boolean) => void;
}> = ({ setShowDeleteWindow, setGetItem, setShowUpdatewindow }) => {
  const items = useAppSelector((state) => state.records.items);

  return (
    <table className="w-full overflow-hidden rounded-md shadow-sm">
      {/* HEAD OF TABLE */}
      <thead className="bg-gray-50 border-b border-gray-200 shadow-sm">
        <tr>
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase ">
            id
          </th>
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
            name
          </th>
          <th className="hidden md:table-cell  px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
            email
          </th>
          <th className="hidden lg:table-cell px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
            phone
          </th>
          <th className="hidden sm:table-cell px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
            position
          </th>
          <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
            action
          </th>
        </tr>
      </thead>

      {/* BODY OF TABLE */}
      <tbody className="bg-gray-100">
        <tr className="px-6 py-12 text-center text-gray-500">
          {items.length === 0 && (
            <td colSpan={6} className="p-0.5 text-sm border-b border-gray-200">
              No Record Found!
            </td>
          )}
        </tr>
        <EmployeTableData
          setShowDeleteWindow={setShowDeleteWindow}
          setGetItem={setGetItem}
          setShowUpdatewindow={setShowUpdatewindow}
        />
      </tbody>
    </table>
  );
};

export default EmployeeTable;
