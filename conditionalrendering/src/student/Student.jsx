import { useState } from "react";
import DispalyStudents from "./DispalyStudents";

const Student = () => {
  let [condition, setCondition] = useState(null);
  let studentsData = [
    {
      name: "Ravi",
      marks: 72,
    },
    {
      name: "Ram",
      marks: 59,
    },
    {
      name: "Siri",
      marks: 90,
    },
    {
      name: "Arjun",
      marks: 34,
    },
    {
      name: "Rahul",
      marks: 45,
    },
  ];
  console.log(condition)
  return (
    <div>
      <button onClick={() => setCondition("pass")}>Pass</button>
      <button onClick={() => setCondition("fail")}>Fail</button>
      <DispalyStudents data={studentsData} condition={condition} />
    </div>
  );
};

export default Student;
