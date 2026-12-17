import { useState } from "react";
import Input from "../components/Input";

const AddCourse = ({ updateCourses }) => {
  let [courseDetails, setCourseDetails] = useState({
    id: crypto.randomUUID(),
    name: "",
    stack: "",
    price: "",
    duration: "",
  });

  let { name, stack, price, duration } = courseDetails;

  let handleChange = (e) => {
    let { name, value } = e.target;
    setCourseDetails({ ...courseDetails, [name]: value });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    updateCourses(courseDetails);
    setCourseDetails({
      id: crypto.randomUUID(),
      name: "",
      stack: "",
      price: "",
      duration: "",
    });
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
    </form>
  );
};

export default AddCourse;
