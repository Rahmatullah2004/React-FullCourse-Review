import { useState } from "react";
import Course from "./components/Course";

function App() {
  const [courses, setCourses] = useState([]);
  const [inputText, setInputText] = useState("");

  const add = () => {
    setCourses([
      ...courses,
      {
        id: courses.length === 0 ? 1 : courses.length + 1,
        name: inputText,
        completed: false,
      },
    ]);
    setInputText("");
  };

  const changeColor = (id) => {
    const newCourses = courses.map((c) => {
      if (c.id === id) return { ...c, completed: !c.completed };
      else return c;
    });
    setCourses(newCourses);
  };

  const deleteCourse = (id) => {
    const newCourses = courses.filter((c) => c.id !== id);
    setCourses(newCourses);
  };
  return (
    <div className="text-center">
      <input
        type="text"
        className="border"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
      />
      <button onClick={add}>add</button>
      <br />
      <br />
      {courses.map((c, index) => {
        return (
          <h1 key={index}>
            <Course
              course={c}
              changeColor={() => changeColor(c.id)}
              deleteCourse={() => deleteCourse(c.id)}
            />
          </h1>
        );
      })}
    </div>
  );
}

export default App;
