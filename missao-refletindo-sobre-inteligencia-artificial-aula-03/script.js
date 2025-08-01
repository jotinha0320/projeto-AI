const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "você esta saindo do trabalho em um dia qualquer, porem ao olhar para sua esquerda vê um garoto vestido aos véus brancos atrás de uma arvore enorme, mais péra ai, aquela arvore nunca esteve ali!",
        alternativas: [
            {
                texto: "eu vou até ele",
                afirmacao: "fds é só um muléque. "
            },
            {
                texto: "continuo andando",
                afirmacao: "mais e agora, eu tenho medo."
            }
        ]
    },
    {
        enunciado: "ao chegar perto do garoto, ele lê sua mente, você percebe isso,[esse muleque tem sangue? mó branquelo] isso te causa grandes duvidas ",
        alternativas: [
            {
                texto: "vai tocar nele?",
                afirmacao: "isso é bizarro!!."
            },
            {
                texto: "tente falar com ele.",
                afirmacao: "isso me irritou."
            }
        ]
    },
    {
        enunciado: "não importa a sua escolha ele apenas desaparece, você não entende oque aconteceu e muito menos quem ele é",
        alternativas: [
            {
                texto: "que maldido tô com medo",
                afirmacao: ""
            },
            {
                texto: "isso foi bizarro mas não me assusta",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "você não percebeu? isso é apenas coisa da sua cabeça...",
        alternativas: [
            {
                texto: "não isso não é coisa da minha cabeça",
                afirmacao: ""
            },
            {
                texto: "talvez seja, eu só estou cansado do trabalho",
                afirmacao: ""
            }
        ]
    },
    {
        enunciado: "era coisa da sua cabeça, sempre foi, [aquele garoto? quem era?] não se lembra dele? era eu, [mais quem é vc?] sou aquele garoto",
        alternativas: [
            {
                texto: "talvez eu seja o louco",
                afirmacao: ""
            },
            {
                texto: "cara você ta louco!",
                afirmacao: " "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "calma...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();