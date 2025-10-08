import React, { useEffect, useState } from "react";

const InterviewDivExchange = () => {
  const [data, setData] = useState([]);
  const [record, setRecord] = useState([]);

  const HandleAddFunction = (user) => {
    if (user) {
      setRecord([...record, user]);
      setData(data.filter((item) => item.id !== user.id));
    }
  };

  const HandleRemoveFunction = (user) => {
    if (user) {
      setData([...data, user]);
      setRecord(record.filter((item) => item.id !== user.id));
    }
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!response.ok) {
          throw new Error("HTTP Error", response.status);
        }
        const results = await response.json();
        setData(results);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <h1>User Lists</h1>
      <div style={{ display: "flex", justifyContent: "space-around" }}>
        <div>
          {data.map((item) => (
            <div
              key={item.id}
              style={{ display: "flex", justifyContent: "space-start" }}
            >
              <div style={{ marginRight: "10px" }}>{item.name}</div>
              <button onClick={() => HandleAddFunction(item)}>add</button>
            </div>
          ))}
        </div>
        <div>
          {record.map((item) => (
            <>
              <div style={{ display: "flex", justifyContent: "space-start" }}>
                <div style={{ marginRight: "10px" }}>{item.name}</div>
                <button onClick={() => HandleRemoveFunction(item)}>
                  Remove
                </button>
              </div>
            </>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InterviewDivExchange;
