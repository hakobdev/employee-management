import type { DemoRecordsType } from "../data/demoRecords";

const calculatedNextId = (records: DemoRecordsType[]) => {
  if (!records || records.length === 0) return 1;
  return Math.max(...records.map((el) => el.id)) + 1;
};

export default calculatedNextId;
