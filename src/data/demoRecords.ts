export type DemoRecordsType = {
  id: number;
  name: string;
  email: string;
  phone: string;
  position: string;
};

const demoRecords: DemoRecordsType[] = [
  {
    id: 1,
    name: "Jhon doe",
    email: "jhon-doe@gmail.com",
    phone: "12345678911",
    position: "Developer",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane-smith@gmail.com",
    phone: "02123412913",
    position: "Designer",
  },
  {
    id: 3,
    name: "Bob Jhonson",
    email: "bob-jhonson@gmail.com",
    phone: "54219122111",
    position: "Driver",
  },
  {
    id: 4,
    name: "Alice Williams",
    email: "alice-williams@gmail.com",
    phone: "4223542422",
    position: "Manager",
  },
  {
    id: 5,
    name: "Bill Shon",
    email: "bill-shon@gmail.com",
    phone: "552-124-444",
    position: "Director",
  },
];

export default demoRecords;
