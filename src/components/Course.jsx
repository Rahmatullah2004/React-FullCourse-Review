import React from "react";

const Course = ({ course, changeColor, deleteCourse }) => {
  return (
    <div
      className={`w-full ${course.completed ? "bg-green-500" : "bg-gray-100"} `}
    >
      <h1>{course.name}</h1>{" "}
      <button className="border px-2 py-1" onClick={changeColor}>
        complete
      </button>
      <button className="border px-2 py-1" onClick={deleteCourse}>
        X
      </button>
    </div>
  );
};

export default Course;
