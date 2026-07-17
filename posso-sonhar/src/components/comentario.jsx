import estrelaInativa from "../assets/estrela-inativa-comentario.png";
import estrelaAtiva from "../assets/estrela-ativa-comentario.png";
import comentarioInativo from "../assets/balao-inativo-comentario.png";
import comentarioAtivo from "../assets/balao-ativo-comentario.png";
import React, { useState } from "react";

import "../styles/e_repetidos.css";
import "../styles/artigo.css";

function Comentario({ comentario }) {
  const [statusEstrela, setStatusEstrela] = useState(false);
  const [statusRespostas, setStatusRespostas] = useState(false);
  const [estrelas, setEstrela] = useState(0);
  const [respostas, setRespostas] = useState(comentario.respostas);

  const data = new Date();
  const dataTexto = data.toLocaleDateString("pt-BR");
  const dataISO = data.toISOString().split("T")[0];

  function addEstrela() {
    if (statusEstrela) {
      setEstrela((e) => e - 1);
      comentario.estrela--;
    } else {
      setEstrela((e) => e + 1);
      comentario.estrela++;
    }

    setStatusEstrela(!statusEstrela);
  }

  function addComentario() {
    setRespostas((r) => [...r, ""])
    setStatusRespostas(true);
  }

  return (
    <div className="comentarios__usuarios">
      <img
        src={comentario.icone_autor}
        alt="ícone do usuário"
        className="iconeUsuario"
      />
      <div className="comentarios__cabecalho">
        <p>@{comentario.autor}</p>
        <time dateTime={comentario.data}>{comentario.data}</time>
      </div>
      <div className="comentarios__conteudo">
        <p>{comentario.texto}</p>
      </div>
      <div className="comentarios__metricas">
        <button
          type="button"
          onClick={addEstrela}
          className="comentarios__botao"
        >
          <img
            src={statusEstrela ? estrelaAtiva : estrelaInativa}
            alt="estrelas do comentário"
          />
        </button>
        <span>{comentario.estrela}</span>
        <button
          type="button"
          onClick={addComentario}
          className="comentarios__botao"
        >
          <img
            src={statusRespostas ? comentarioAtivo : comentarioInativo}
            alt="respostas do comentário"
          />
        </button>
        <span>{respostas.length}</span>
      </div>
    </div>
  );
}
export default Comentario;
