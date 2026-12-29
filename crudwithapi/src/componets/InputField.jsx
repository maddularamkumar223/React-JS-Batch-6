const InputField = ({
  type,
  placeHolder,
  name,
  value,
  handleChange,
  label,
}) => {
  return (
    <aside>
      <label htmlFor="">{label}</label>
      <input
        placeholder={placeHolder}
        type={type}
        name={name}
        value={value}
        onChange={handleChange}
      />
    </aside>
  );
};

export default InputField;
