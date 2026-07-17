import "../styles/app.css";

function BtnParceiro({ parceiro, evento }) {
  return (
    <button type="button" id={`BtnParceiro${parceiro.id}`} onClick={evento}>
      <img
        src={parceiro.icone}
        alt={`Ícone ${parceiro.titulo}`}
        className="icone-parceiro"
        width="63"
        height="63"
      />
    </button>
  );
}
export default BtnParceiro;
