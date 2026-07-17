import { artigos } from "../data/artigos.js";
import { parceiros } from "../data/parceiros.js";
import { useState } from "react";

import ArtigoPreview from "../components/artigo_preview.jsx";
import NavBar from "../components/nav_bar.jsx";
import BtnParceiro from "../components/button_parceiro.jsx";
import IconeSocial from "../components/icone_social.jsx";

import BemVindo from "../assets/bem-vindo.png";
import IconeSol from "../assets/sol.png";
import IconeCoracao from "../assets/coracao.png";
import MontagemCachorros from "../assets/cachorros.png";
import Destaques from "../assets/destaques.png";
import MontagemUrsoEFlores from "../assets/urso e flores.png";
import Parceiros from "../assets/parceiros.png";
import MontagemRosa from "../assets/tecnologia rosa.png";

import Email from "../assets/email.png";
import QrCode from "../assets/qrcode.png";
import GitHub from "../assets/github.png";
import Linkedin from "../assets/linkedin.png";

import "../styles/e_repetidos.css";
import "../styles/app.css";

function Home({ setArtigoAtual }) {
  const [parceiroAtivo, setParceiroAtivo] = useState(0);

  function trocarParceiro(id) {
    setParceiroAtivo(id);
  }

  return (
    <main>
      <NavBar />
      <main>
        <section className="hero">
          <img src={BemVindo} alt="Título bem-vindo" className="titulo" />

          <div className="hero__conteudo">
            <div className="hero__esquerda">
              <div className="hero__texto">
                <p>
                  Use esse espaço para publicar seus pensamentos,
                  <br />
                  sua arte, suas particularidades...
                </p>
                <br />
                <p>
                  Compartilho ele na intenção de formar um canto em <br />
                  que mostramos nosso eu autêntico sem medo de ser julgado.
                </p>
                <br />
                <p>Seja!</p>
                <br />
                <p>E, se assim quiser, pode apoiar a ideia com uma doação :)</p>
              </div>

              <div className="hero__acoes">
                <a href="#" className="hero__button">
                  <img
                    src={IconeSol}
                    alt="ícone sol"
                    width="109"
                    height="106"
                  />
                  Clique aqui para <br />
                  visualizar outros
                  <br />
                  sonhos em
                  <br />
                  destaque!
                </a>

                <a href="#" className="hero__button">
                  <img
                    src={IconeCoracao}
                    alt="ícone coração"
                    width="106"
                    height="88"
                  />
                  Clique aqui para
                  <br />
                  compartilhar um
                  <br />
                  sonho!
                </a>
              </div>
            </div>
            <img
              className="montagens"
              src={MontagemCachorros}
              alt="Montagem cachorros"
            />
          </div>
        </section>

        <section className="destaques">
          <img className="titulo" src={Destaques} alt="Título destaques" />
          <div className="destaques__conteudo">
            <img src={MontagemUrsoEFlores} className="montagens" alt="Montagem urso e flores" />
            <div>
              <ArtigoPreview
                artigo={artigos[0]}
                onClick={() => setArtigoAtual(artigos[0])}
              />
              <ArtigoPreview artigo={artigos[1]} />
              <ArtigoPreview artigo={artigos[2]} />
            </div>
          </div>
        </section>

        <section className="parceiros">
          <img className="titulo" src={Parceiros} alt="Título parceiros" />

          <div className="parceiros__conteudos">
            <div className="parceiros__esquerda">
              <div className="parceiros__icones">
                <BtnParceiro
                  parceiro={parceiros[0]}
                  evento={() => trocarParceiro(parceiros[0].id)}
                />
                <BtnParceiro
                  parceiro={parceiros[1]}
                  evento={() => trocarParceiro(parceiros[1].id)}
                />
              </div>

              <img
                src={MontagemRosa}
                className="montagens"
                alt="Montagem tecnologia rosa"
                width="237"
                height="232"
              />
            </div>

            <article>
              <img
                src={parceiros[parceiroAtivo].capa}
                alt="Capa do parceiro"
                width="375"
                height="218"
                className="parceiros_contracapa"
              />
              <h2 className="parceiros__titulo">
                {parceiros[parceiroAtivo].titulo}
              </h2>
              <p className="parceiros__texto">
                {parceiros[parceiroAtivo].texto}
              </p>

              <div className="parceiros__links">
                {parceiros[parceiroAtivo].links.length > 0 &&
                  parceiros[parceiroAtivo].links.map((link) => (
                    <IconeSocial
                      key={link.link}
                      link={link.link}
                      imagem={link.imagem}
                    />
                  ))}
              </div>
            </article>
          </div>
        </section>
      </main>
      <footer>
        <h1>
          POSSO
          <br />
          SONHAR.
        </h1>
        <div id="infos">
          <h3>Contato</h3>
          <div id="email">
            <img src={Email} alt="ícone email" width="19" height="19" />
            <p>joaopereira.academico</p>
          </div>
          <h3>Redes sociais</h3>
          <div id="redes-sociais">
            <img src={Linkedin} alt="ícone linkedin" width="19" height="19" />
            <img src={GitHub} alt="ícone github" width="19" height="19" />
            <p>jp-ghisi</p>
          </div>
        </div>

        <div id="doacoes">
          <h3>Doações</h3>
          <img src={QrCode} alt="QRCode para doação" width="94" height="94" />
        </div>

        <div id="creditos">
          <h3>Créditos</h3>
          <p>© 2026 João Pereira</p>
          <p>Feito com Figma e React</p>
          <p>Créditos de imagens e recursos</p>
        </div>
      </footer>
    </main>
  );
}
export default Home;
