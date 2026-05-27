import logo from "../../assets/cachj.png";
import { Nav } from "../Nav/Nav";

import "./Header.css";

export const Header = () => {
  return (
    <header>
      <div className="logo-container">
        <img src={logo} />
        <span>Tienda Funebrera</span>
      </div>
      <Nav />
    </header>
  );
};
