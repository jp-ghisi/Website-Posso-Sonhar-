import DibeaIcon from "../assets/dibea-icon.png";
import DibeaCover from "../assets/dibea-cover.jpg";
import StanleyIcon from "../assets/StanleyIcon.png";
import StanleyCover from "../assets/StanleyCover.jpg";
import Internet from "../assets/internet.png";
import Instagram from "../assets/instagram.png";


export const parceiros = [
  {
    id: 0,
    icone: DibeaIcon,
    capa: DibeaCover,
    titulo:
      "DIBEA - Diretoria do Bem-Estar Animal da Prefeitura de Florianópolis",
    texto:
      "A DIBEA (Diretoria do Bem-Estar Animal) é o órgão da Prefeitura de Florianópolis responsável pela proteção, saúde, adoção e controle populacional de animais domésticos na cidade. Os principais serviços incluem resgates, castrações gratuitas e doações de cães e gatos.",
    links: [
      { link: "https://dibea.floripa.sc.gov.br/", imagem: Internet },
      { link: "https://share.google/afQSAz9iLfLxaf5fU", imagem: Instagram },
    ],
  },
  {
    id: 1,
    icone: StanleyIcon,
    capa: StanleyCover,
    titulo:
      "Stanley",
    texto:
      "A Stanley (originalmente fundada nos EUA em 1913) é mundialmente famosa por seus copos e garrafas térmicas com isolamento a vácuo e parede dupla em aço inox. A marca, pertencente à PMI, ganhou forte apelo global graças a um design robusto que mantém a temperatura por horas.",
    links: [],
  },
];
