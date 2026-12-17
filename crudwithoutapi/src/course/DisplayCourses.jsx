const DisplayCourses = ({ courses, deleteCourse }) => {
  console.log(courses);
  return (
    <>
      {courses.map((value) => {
        return (
          <aside>
            <h1>Course Name: {value.name}</h1>
            <p>Course Stack: {value.stack}</p>
            <p>Course Duration: {value.duration}</p>
            <p>Course Price: {value.price}</p>
            <button onClick={() => deleteCourse(value.id)}>Remove</button>
            <button>Edit</button>
          </aside>
        );
      })}
    </>
  );
};

export default DisplayCourses;
