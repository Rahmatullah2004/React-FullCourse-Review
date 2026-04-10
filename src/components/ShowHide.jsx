import React from "react";
import useToggle from "../../hooks/useToggle";

// const ShowHide = () => {
//   const [visible, toggle] = useToggle();
//   const [visible2, toggle2] = useToggle(true);
//   return (
//     <>
//       <div>
//         <button className="border px-2 py-1 m-4" onClick={toggle}>
//           {visible ? "Hide" : "Show"}
//         </button>
//         {visible && <p>This is the text that toggle</p>}
//       </div>
//       <div>
//         <button className="border px-2 py-1 m-4" onClick={toggle2}>
//           {visible2 ? "Hide" : "Show"}
//         </button>
//         {visible2 && <p>This is the text that toggle</p>}
//       </div>
//     </>
//   );
// };

const ShowHide = () => {
  const { state, toggle } = useToggle();
  const { state: visible2, toggle: toggle2 } = useToggle(true);
  return (
    <>
      <div>
        <button className="border px-2 py-1 m-4" onClick={toggle}>
          {state ? "Hide" : "Show"}
        </button>
        {state && <p>This is the text that toggle</p>}
      </div>
      <div>
        <button className="border px-2 py-1 m-4" onClick={toggle2}>
          {visible2 ? "Hide" : "Show"}
        </button>
        {visible2 && <p>This is the text that toggle</p>}
      </div>
    </>
  );
};

export default ShowHide;
