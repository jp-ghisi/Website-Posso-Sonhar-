function IconeSocial({link, imagem}) {
  return (
    <a href={link}>
      <img src={imagem} alt="Ícone para rede social" width="30" height="30" />
    </a>
  );
}
export default IconeSocial