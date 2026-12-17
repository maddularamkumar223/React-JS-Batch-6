const Input = ({ label, type, handleChange, value, placeholder }) => {
  return (
    <aside>
      <label htmlFor={label}>{label}</label>
      <input
        type={type}
        name={label}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
      />
    </aside>
  );
};

export default Input;
