import type React from "react";
import Header from "../layouts/header/Header";
import Wrapper from "../UI/Wrapper";
import Container from "../UI/Container";
import Search from "../components/search/Search";
import EmployeeTable from "../components/employeeTable/EmployeeTable";
import RecordModel from "../components/recordModel/RecordModel";
import { useState } from "react";
import Footer from "../layouts/footer/Footer";
import DeleteWindow from "../components/deleteWindow/DeleteWindow";
import type { DemoRecordsType } from "../data/demoRecords";
import UpdateWindow from "../components/updateWindow/UpdateWindow";
import { Toaster } from "react-hot-toast";

const App: React.FC = () => {
  const [showModel, setShowModel] = useState(false);
  const [showDeletWindow, setShowDeleteWindow] = useState(false);
  const [showUpdatewindow, setShowUpdatewindow] = useState(false);

  const [getItem, setGetItem] = useState<DemoRecordsType>({
    id: 0,
    name: "",
    email: "",
    phone: "",
    position: "",
  });

  return (
    <Wrapper className="w-full">
      <Container className="p-2.5 flex flex-col gap-3">
        <Toaster position="top-right" reverseOrder={false} />
        <Header />
        <Search setShowModel={setShowModel} />
        <EmployeeTable
          setShowDeleteWindow={setShowDeleteWindow}
          setGetItem={setGetItem}
          setShowUpdatewindow={setShowUpdatewindow}
        />
        <Footer />
        {showModel && <RecordModel setShowModel={setShowModel} />}
        {showDeletWindow && (
          <DeleteWindow
            setShowDeleteWindow={setShowDeleteWindow}
            getItem={getItem}
          />
        )}
        {showUpdatewindow && (
          <UpdateWindow
            setShowUpdatewindow={setShowUpdatewindow}
            getItem={getItem}
          />
        )}
      </Container>
    </Wrapper>
  );
};

export default App;
