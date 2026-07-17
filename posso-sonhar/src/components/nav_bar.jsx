import Dropdead from "../assets/dropdead.jpg";
import bolaOito from "../assets/bolaoito.png";

import { useState } from "react";

function NavBar() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <>
      <header className="barraMobile">
        <button
          className="menu__hamburguer"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          ☰
        </button>
        <img src={Dropdead} alt="ícone do usuário" className="iconeUsuario" />
      </header>
      <nav className={menuAberto ? "menu__aberto" : "menu"}>
        <ul>
          <li>SOBRE</li>
          <li>SONHOS</li>
          <li>BIBLIOTECA</li>
        </ul>

        <form id="form-busca">
          <input
            type="search"
            placeholder="PESQUISAR"
            id="barra-pesquisa"
            name="barra-pesquisa"
          />
          <button type="submit" aria-label="Pesquisar">
            <img src={bolaOito} alt="" width="33" height="33" />
          </button>
        </form>
        <img src={Dropdead} alt="ícone do usuário" className="iconeUsuario" />
      </nav>
    </>
  );
}
export default NavBar;
