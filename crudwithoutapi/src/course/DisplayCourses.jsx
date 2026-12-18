import { useState } from "react";
import UpdateCourses from "./UpdateCourses";

const DisplayCourses = ({ courses, updateCourseDetails, deleteCourse }) => {
  let [popUp, setPopUp] = useState(false);
  let [singleCourse, setSingleCourse] = useState(null);
  let removePopup = () => {
    setPopUp(false);
  };
  return (
    <>
      {courses?.map((value) => {
        return (
          <aside>
            <h1>Course Name: {value?.name}</h1>
            <p>Course Stack: {value?.stack}</p>
            <p>Course Duration: {value?.duration}</p>
            <p>Course Price: {value?.price}</p>
            <button onClick={() => deleteCourse(value?.id)}>Remove</button>
            <button
              onClick={() => {
                setPopUp(true);
                setSingleCourse(value);
              }}
            >
              Edit
            </button>
          </aside>
        );
      })}
      {popUp && (
        <UpdateCourses
          singleCourse={singleCourse}
          updateCourseDetails={updateCourseDetails}
          removePopup={removePopup}
        />
      )}
    </>
  );
};

export default DisplayCourses;
