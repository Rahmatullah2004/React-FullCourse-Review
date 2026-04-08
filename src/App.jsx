import Axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  // fetch('url').then((res)=> res.json()).then((data)=>{
  //   console.log(data);
  // })
  const fetchData = () => {
    Axios.get("https://catfact.ninja/fact").then((res) => {
      setData(res.data.fact);
    });
  };
  return (
    <div className="text-center">
      <button className="border px-2 py-1" onClick={fetchData}>
        Fetch API
      </button>
      <h1 className="text-2xl text-blue-600">{data}</h1>
    </div>
  );
}

export default App;
