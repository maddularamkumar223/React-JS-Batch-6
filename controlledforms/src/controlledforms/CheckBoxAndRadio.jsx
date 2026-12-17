import React, { useState } from "react";

const CheckBoxAndRadio = () => {
  let [details, setDetails] = useState({
    gender: "",
    skills: [],
  });
  let handleChange = (e) => {
    let { name, value } = e.target;
    setDetails({ ...details, [name]: value });
  };
  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(details);
  };
  let handleCheckBox = (e) => {
    console.log(e);
    if (e.target.checked) {
      setDetails({ ...details, skills: [...details.skills, e.target.value] });
    } else {
      let filterSkills = details.skills.filter(
        (value) => value !== e.target.value,
      );
      setDetails({ ...details, skills: filterSkills });
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <aside onChange={handleChange} value={details.gender}>
        <label htmlFor="">Gender</label>
        <input type="radio" name="gender" value="male" />
        <span>Male</span>
        <input type="radio" name="gender" value="female" />
        <span>Female</span>
        <input type="radio" name="gender" value="others" />
        <span>Other</span>
      </aside>

      <aside>
        <label htmlFor="">Skills</label>
        <input
          type="checkbox"
          id=""
          value={"HTML"}
          onChange={handleCheckBox}
        />{" "}
        <span>HTML</span>
        <input
          type="checkbox"
          id=""
          value={"CSS"}
          onChange={handleCheckBox}
        />{" "}
        <span>CSS</span>
        <input
          type="checkbox"
          id=""
          value={"JS"}
          onChange={handleCheckBox}
        />{" "}
        <span>JS</span>
        <input
          type="checkbox"
          id=""
          value={"REACT JS"}
          onChange={handleCheckBox}
        />{" "}
        <span>REACT JS</span>
      </aside>
      <aside>
        <button>Submit</button>
      </aside>
    </form>
  );
};

export default CheckBoxAndRadio;
