import { createSlice } from "@reduxjs/toolkit";
import calculatedNextId from "../helpers/calculatedNextId";
import setItemToLocalStorage from "../local-storage/setItemToLocalStorage";
import getItemFromLocalStorage from "../local-storage/getItemFromLocalStorage";
import type { DemoRecordsType } from "../data/demoRecords";
import type { InitialStateType } from "./types/initialStateType";

const initialState: InitialStateType = {
  items: getItemFromLocalStorage("employeeRecords"),
  searchTerm: "",
  nextId: calculatedNextId(getItemFromLocalStorage("employeeRecords")),
};

const recordsSlice = createSlice({
  name: "records",
  initialState,
  reducers: {
    //add new record
    addNewRecord: (state, action) => {
      state.items.push({
        id: state.nextId,
        ...action.payload,
      });
      setItemToLocalStorage("employeeRecords", state.items);
      state.nextId = calculatedNextId(
        getItemFromLocalStorage("employeeRecords")
      );
    },

    //remove record
    removeRecord: (state, action) => {
      const removedItemIndex = state.items.findIndex(
        (item: DemoRecordsType) => item.id === action.payload.id
      );
      if (removedItemIndex !== -1) {
        state.items.splice(removedItemIndex, 1);
        setItemToLocalStorage("employeeRecords", state.items);
        state.nextId = calculatedNextId(
          getItemFromLocalStorage("employeeRecords")
        );
      }
    },

    //Update existed record
    updateRecord: (state, action) => {
      const existedRecordIndex = state.items.findIndex(
        (item) => item.id === action.payload.id
      );
      if (existedRecordIndex !== -1) {
        state.items[existedRecordIndex] = {
          ...state.items[existedRecordIndex],
          ...action.payload,
        };
        setItemToLocalStorage("employeeRecords", state.items);
      }
    },

    //search record
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
  },
});

export const { addNewRecord, removeRecord, updateRecord, setSearchTerm } =
  recordsSlice.actions;
export default recordsSlice.reducer;
