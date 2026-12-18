import { useState } from "react";
import Input from "../components/Input";

const UpdateCourses = ({ singleCourse, updateCourseDetails, removePopup }) => {
  let [courseDetails, setCourseDetails] = useState({
    id: singleCourse.id,
    name: singleCourse.name,
    stack: singleCourse.stack,
    price: singleCourse.price,
    duration: singleCourse.duration,
  });

  let { name, stack, price, duration } = courseDetails;

  let handleChange = (e) => {
    let { name, value } = e.target;
    setCourseDetails({ ...courseDetails, [name]: value });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(courseDetails);
    updateCourseDetails(courseDetails);
    removePopup();
  };

  let formData = [
    {
      label: "name",
      type: "text",
      value: name,
      placeholder: "Enter Your Course Name",
    },
    {
      label: "duration",
      type: "number",
      value: duration,
      placeholder: "Enter Your Course Duration",
    },
    {
      label: "stack",
      type: "text",
      value: stack,
      placeholder: "Enter Your Course Stack",
    },
    {
      label: "price",
      type: "number",
      value: price,
      placeholder: "Enter Your Course Price",
    },
  ];
  return (
    <form onSubmit={handleSubmit}>
      {formData.map((data) => {
        return (
          <Input
            key={data.id}
            label={data.label}
            placeholder={data.placeholder}
            handleChange={handleChange}
            type={data.type}
            value={data.value}
          />
        );
      })}

      <button>Submit</button>
      <button onClick={removePopup}>Close</button>
    </form>
  );
};

export default UpdateCourses;
