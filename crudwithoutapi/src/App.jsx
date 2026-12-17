import { useState } from "react";
import AddCourse from "./course/AddCourse";
import DisplayCourses from "./course/DisplayCourses";

const App = () => {
  let [courses, setCourses] = useState([]);

  let updateCourses = (data) => {
    setCourses([...courses, data]);
  };

  let deleteCourse = (id) => {
    let filterCourseCourses = courses.filter((value) => value.id != id);
    setCourses(filterCourseCourses);
  };
  return (
    <section>
      <article>
        <AddCourse updateCourses={updateCourses} />
      </article>
      <article>
        <DisplayCourses courses={courses} deleteCourse={deleteCourse} />
      </article>
    </section>
  );
};

export default App;
