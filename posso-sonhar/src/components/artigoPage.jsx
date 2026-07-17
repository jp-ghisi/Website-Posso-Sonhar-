import { useState } from "react";
import { useRef } from "react";

import Fotos from "../assets/fotos.png";
import Seta from "../assets/seta.png";

import Tag from "./tag.jsx";
import NavBar from "./nav_bar.jsx";
import Comentario from "./comentario.jsx";

import "../styles/e_repetidos.css";
import "../styles/artigo.css";
import react from "react";

function ArtigoPage({ artigo }) {
  const [artigoAtual, setArtigoAtual] = useState(artigo);
  const inputRef = useRef(null);

  function adicionarFoto(event) {
    const arquivo = event.target.files[0];

    if (!arquivo) return;

    const url = URL.createObjectURL(arquivo);

    setArtigoAtual((anterior) => ({
      ...anterior,
      imagens: [...anterior.imagens, url],
    }));
  }

  return (
    <main>
      <NavBar />

      <article className="artigo">
        <h1 className="artigo__titulo"> {artigoAtual.titulo} </h1>
        <h2 className="artigo__subtitulo">{artigoAtual.subtitulo}.</h2>
        <p className="artigo__texto">{artigoAtual.texto}</p>

        <div className="artigo__tags">
          {artigoAtual.tags.map((tag) => (
            <Tag key={tag} texto={tag} />
          ))}
        </div>

        <div className="artigo__infos">
          <img
            src={artigoAtual.icone_autor}
            alt="ícone do usuário"
            className="iconeUsuario"
          />
          <p>@{artigoAtual.autor}</p>

          <time dateTime={artigoAtual.data}> {artigoAtual.data} </time>
        </div>
      </article>

      <section className="comentarios">
        <article className="comentarios__input">
          <img
            src={artigoAtual.icone_autor}
            alt="ícone do usuário"
            className="iconeUsuario"
          />

          <textarea placeholder="Adicione um comentário..."></textarea>
          <button type="submit">
            <img src={Seta} alt="Enviar" className="setaSubmeter" />
          </button>
        </article>

        {artigoAtual.comentarios.map((comentario) => (
          <Comentario key={comentario.id} comentario={comentario} />
        ))}
      </section>

      <input type="file" ref={inputRef} onChange={adicionarFoto} hidden />

      <button
        className="artigo__addfotos"
        onClick={() => inputRef.current.click()}
      >
        <img src={Fotos} alt="Adicionar fotos" />
      </button>

      <div className="artigo__containerFotos">
        {artigoAtual.imagens.map((img, index) => (
          <img key={index} src={img} alt="" className="artigo__fotos" />
        ))}
      </div>
    </main>
  );
}
export default ArtigoPage;
