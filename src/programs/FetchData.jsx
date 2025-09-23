import React, { Suspense, useEffect, useState } from "react";

const FetchData = () => {
  const [datas, setdatas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState("");
  useEffect(() => {
    //
    //
    //          useEffect: Runs after paint → for non-blocking side effects (API, logging).
    //    useLayoutEffect: Runs before paint → for DOM measurements or avoiding flickers.

    const controller = new AbortController(); // componentWillUnmount in functional component
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        const data = await response.json();
        setdatas(data);
      } catch (error) {
        setErrors(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    return () => controller.abort();
  }, []);
  console.log("🚀 ~ FetchData ~ datas:", datas);

  //   Promise.allSettled([
  //   Promise.resolve("✅ Success"),
  //   Promise.reject("❌ Failed")
  // ]).then(results => console.log(results));

  const CounterIncreamnet = React.lazy(() => import("./counter-increament"));

  return (
    <>
      <div className="text-red">FetchData</div>
      {loading === true ? <p>Loading</p> : ""}
      {errors ? <p>{errors}</p> : ""}
      <div className="p-4 flex flex-wrap mx-auto bg-white shadow-lg rounded-lg">
        <div className="w-[250px] bg-[red]">1</div>
        <div className="w-[250px] bg-[black]">2</div>
        <div className="w-[250px] bg-[blue]">3</div>
        <div className="w-[250px] bg-[green]">4</div>
      </div>
      <Suspense fallback={<div>Loading...</div>}>
        <CounterIncreamnet />
      </Suspense>
    </>
  );
};

export default FetchData;
