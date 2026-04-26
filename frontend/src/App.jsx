import React, { useState } from "react";
import Form from "./components/Form";
import Chat from "./components/Chat";
import "./App.css";

function App() {
  const [data, setData] = useState(null);

  return (
    <div className="app">
      <Form autoData={data} />
      <Chat onAutoFill={setData} />
    </div>
  );
}

export default App;