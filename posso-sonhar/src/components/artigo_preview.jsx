import Tag from "./tag.jsx";
import Seta from "../assets/seta.png";

import "../styles/e_repetidos.css";
import "../styles/artigo.css";

function ArtigoPreview({ artigo, onClick }) {
  return (
    <article className="artigopreview__container" >
      <img
        src={artigo.contracapa}
        alt="contracapa do artigo"
        className="artigopreview__contracapa"
      />
      <div className="artigopreview__header">
        <div className="header__conteudo">
          <h2 className="header__titulo">{artigo.titulo}</h2>
          <div className="header__usuario">
            <img
              src={artigo.icone_autor}
              alt="ícone do usuário"
              className="iconeUsuario"
            />
            <p>@{artigo.autor}</p>
          </div>
        </div>
        <p className="artigopreview__texto">{artigo.texto}</p>
        <div className="artigopreview__footer">
          <div className="tags">
            {artigo.tags.map((tag) => (
              <Tag key={tag} texto={tag} />
            ))}
          </div>
          <button type="button" onClick={onClick}>
          <img src={Seta} alt="Seta para artigo" className="setaSubmeter" />
          </button>
        </div>
      </div>
    </article>
  );
}
export default ArtigoPreview;
