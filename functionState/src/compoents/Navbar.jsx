const Navbar = ({ cart }) => {
  let totalCartValue = cart.reduce((total, value) => (total += value.price), 0);
  return (
    <div>
      <p>Cart Value:{totalCartValue}</p>
      <p>Cart Count:{cart.length}</p>
    </div>
  );
};

export default Navbar;
