import type { DemoRecordsType } from "../../data/demoRecords";

export type InitialStateType = {
  items: DemoRecordsType[];
  searchTerm: string;
  nextId: number;
};
