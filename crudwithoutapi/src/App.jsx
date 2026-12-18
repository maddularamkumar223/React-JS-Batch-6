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

  let updateCourseDetails = (data) => {
    setCourses((prev) => {
      return prev.map((course) => (course.id === data.id ? data : course));
    });
  };
  return (
    <section>
      <article>
        <AddCourse updateCourses={updateCourses} />
      </article>
      <article>
        <DisplayCourses
          courses={courses}
          deleteCourse={deleteCourse}
          updateCourseDetails={updateCourseDetails}
        />
      </article>
    </section>
  );
};

export default App;
