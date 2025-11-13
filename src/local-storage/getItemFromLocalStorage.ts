import demoRecords from "../data/demoRecords";

const getItemFromLocalStorage = (val: string) => {
  const savedData = localStorage.getItem(val);
  return savedData ? JSON.parse(savedData) : demoRecords;
};

export default getItemFromLocalStorage;
