import Axios from "axios";
import React, { useReducer } from "react";
import { factReducer, initialValue } from "./factReducer";

const FetchByReducer = () => {
  const [state, dispatch] = useReducer(factReducer, initialValue);
  const fetchFact = () => {
    try {
      dispatch({ type: "start_fetching" });
      Axios.get("https://catfact.ninja/fact").then((res) => {
        dispatch({ type: "fetched", data: res.data.fact });
      });
    } catch (error) {
      dispatch({ type: "error_happened" });
      console.log(error);
    }
  };

  // const [loading, setLoading] = useState(false);
  // const [fact, setFact] = useState("");
  // const [error, setError] = useState(false);
  // const fetchFact = () => {
  //   try {
  //     setLoading(true);
  //     Axios.get("https://catfact.ninja/fact").then((res) => {
  //       setFact(res.data.fact);
  //       setLoading(false);
  //     });
  //   } catch (error) {
  //     setError(true);
  //     setLoading(false);
  //   }
  // };

  return (
    <div>
      <button className="border" onClick={fetchFact}>
        Fetch Fact
      </button>
      <p>
        {state.loading
          ? "loading..."
          : state.error
            ? "something faild"
            : state.fact}
      </p>
    </div>
  );
};

export default FetchByReducer;
