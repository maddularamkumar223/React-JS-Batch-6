const DispalyStudents = ({ data, condition }) => {
  return (
    <table>
      <tr>
        <th>Name</th>
        <th>Marks</th>
        <th>Results</th>
      </tr>
      {data
        .filter((value) =>
          condition === "pass" ? value.marks >= 35 : value.marks < 35,
        )
        .map((value) => {
          return (
            <tr>
              <td> {value.name}</td>
              <td> {value.marks}</td>
              <td>{value.marks >= 35 ? "P" : "F"}</td>
            </tr>
          );
        })}
      {/* {data
        .filter((value) => value.marks < 35)
        .map((value) => {
          return (
            <tr>
              <td> {value.name}</td>
              <td> {value.marks}</td>
              <td>{value.marks >= 35 ? "P" : "F"}</td>
            </tr>
          );
        })} */}
    </table>
  );
};

export default DispalyStudents;
