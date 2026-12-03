import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <div>
      <h1>This is the footer component</h1>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
    </div>
  );
};

export default Footer;
