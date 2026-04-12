import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, decrement, increment, reset } from "../storeCounter";

const Counter = () => {
  const [countWith, setCountWith] = useState(1);
  const dispatch = useDispatch();
  const selector = useSelector((state) => state.counter);
  return (
    <div className="m-12 text-center">
      <p>{selector.counter}</p>
      <button
        className="border px-2 py-1 m-2"
        onClick={() => dispatch(decrement({ countWith: countWith }))}
      >
        Decrease
      </button>
      <button
        className="border px-2 py-1 m-2"
        onClick={() => dispatch(reset())}
      >
        Reset
      </button>
      <button
        className="border px-2 py-1 m-2"
        onClick={() => dispatch(increment({ countWith: countWith }))}
      >
        Increase
      </button>

      <br />
      <input
        type="number"
        className="border"
        onChange={(e) => setCountWith(parseInt(e.target.value))}
      />
      <button
        className="border m-2"
        onClick={() => dispatch(add({ countWith: countWith }))}
      >
        add
      </button>
    </div>
  );
};

export default Counter;
