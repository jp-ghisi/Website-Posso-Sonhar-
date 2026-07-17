import Dropdead from "../assets/dropdead.jpg";
import Olivia from "../assets/olivia-rodrigo.jpg";
import Obessesion from "../assets/obsessao.png";
import Fantasiarq from "../assets/fantasiarq.png";

import { comentarios } from "./comentarios";


export const artigos = [
    {
        id: 1,
        contracapa: Olivia,
        titulo: "O NOVO ÁLBUM DA OLIVIA RODRIGO É MINHA NOVA OBSESSÃO!!",
        subtitulo: "Ou talvez seja apenas pra se divertir e fim.",
        texto: "A nova música dela, The Cure, simplesmente tocou na minha ALMA... eu adorei a escrita e o clipe, principalmente os sentimentos que ela consegue simplificar e transmitir com suas melodias. É muito admirável o talento que ela cultiva pela música  e principalmente o comprometimento com o público que a acompanha. Cada verso reflete um aspecto da juventude a consome desenfreadamente. Ás vezes, penso que essas mesmas pessoas deveriam entender como se aprecia uma obra, ao invés de instintivamente absorvê-la sem sequer concentimento. Meu apreço pela música se distoa precisamente por meio desse argumento: eu a comecei amar porque sei que amo; outros amam, porque questionam a si se não deveriam. Talvez, o papel mais importante da música seja deixar esse espaço para dúvida e o nosso seja redirecionar a curiosidade para um caminho verdadeiro. Que a passagem pelo novo álbum me seja tão esclarecedora quanto esses pequenos trechos de honestidade, a cada dia tenho mais certeza disso.",
        tags: ["música"],
        autor: "jp_ghisi",
        icone_autor: Dropdead,
        data: "2026-07-13",
        imagens:[],
        comentarios: [comentarios[0], comentarios[1]]
    },
    {
        id: 2,
        contracapa: Obessesion,
        titulo: "Fui assistir aquele filme, “Obsessão”...",
        subtitulo: "",
        texto: "Gente... o que foi que eu vi. Dou ⭐⭐⭐⭐⭐!!",
        tags: ["terror", "cinema"],
        autor: "jp_ghisi",
        icone_autor: Dropdead,
        data: "13-07-2026",
        imagens:[],
        comentarios: [],
    },
        {
        id: 3,
        contracapa: Fantasiarq,
        titulo: "Minha primeira fantasiarq!!",
        subtitulo: "",
        texto: "Eu nunca tinha ido em qualquer festa universitária antes. Foi uma experiência muito marcante pra mim, principalmente por estar...",
        tags: ["festa", "experiência"],
        autor: "jp_ghisi",
        icone_autor: Dropdead,
        data: "13-07-2026",
        imagens:[],
        comentarios: [],
    },
];