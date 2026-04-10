import React, { useState } from "react";

// if we return it as an array inside [], when we use we can change there names.
// if we return it as an object inside {}, when we use we must use exactly this name or we must rename.

// const useToggle = (initialValue = false) => {
//   const [state, setState] = useState(initialValue);
//   const toggle = () => {
//     setState(!state);
//   };
//   return [state, toggle];
// };
const useToggle = (initialValue = false) => {
  const [state, setState] = useState(initialValue);
  const toggle = () => {
    setState(!state);
  };
  return { state, toggle };
};

export default useToggle;
