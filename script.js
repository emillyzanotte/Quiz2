const questions = [
    { q: "Qual a posição que eu mais gosto?", a: ["4", "de lado", "papai mamãe", "69"], c: 0 },
    { q: "Com o que eu mais gasto dinheiro?", a: ["Uber", "comida", "roupa", "atoa"], c: 0 },
    { q: "Qual meu dorama favorito?", a: ["Caes de caça", "você estava lá", "Sorriso real", "Vicenzo"], c: 1 },
    { q: "Meu anime favorito?", a: ["Haikyuu", "My assasin", "Slime", "Overlod"], c: 2 },
    { q: "Pq eu escolhi vc?", a: ["Físico", "Amor", "Aparencia", "Personalidade"], c: 1 },
    { q: "O que eu mais gosto em vc?", a: ["Seu jeito", "Seu sorriso", "Seu cabelo", "Sua personalidade"], c: 1 },
    { q: "Qual seria o nome da nossa FILHA? (de acordo cmg)", a: ["Aghata", "Maria Julia", "Leticia", "Isabely"], c: 0 },
    { q: "Quando eu começei a treinar vôlei?", a: ["2018", "2017", "2016", "2014"], c: 1 },
    { q: "Qual curso eu começe a fazer?", a: ["Massagem", "a.d.s", "depilação", "cabeleleiro"], c: 0 },
    { q: "Porque eu parei de te dar presentinhos a mão?", a: ["Preguiça", "Trabalho", "não merece", "pq eu acho brega"], c: 2 },
    { q: "Como vai se chamar nosso filho (de acordo cmg)?", a: ["Nathaniel", "João Luccas", "qualquer um desses", "deixo vc escolher"], c: 2 },
    { q: "Oque vc mais faiz qnd ta cmg?", a: ["vê só oq quer", "Fica no celular", "não conversa cmg", "presta atenção em outras coisas doq em mim"], c: 1 },
    { q: "quando vamos morar juntos?", a: ["Ano q vem", "daqui 3 anos", "daqui 2 anos", "quando tivermos dinheiro"], c: 2 },
    { q: "Qual nome da priemira cachorra da minha vó?", a: ["Teca", "Belinha", "neguinha", "Lola"], c: 0 },
    { q: "Vamos no casar?", a: ["Concerteza", "Sim", "Provavelmente", "Quem sabe"], c: 0 },
    { q: "Como vc me conquistou?", a: ["insistindo por 3 anos", "Me dando de tudo", "passando a mão em mim", "na labia"], c: 1 },
    { q: "minha materia favorita", a: ["Educação F.", "português", "D.S", "Química"], c: 2 },
    { q: "Um animalzinho que eu teria?", a: ["papagaio", "calopisita", "hamster", "porquinho da india"], c: 1 },
    { q: "Nosaa música?", a: ["20ligações", "Te amo desgraça", "Vem cá", "Olhos castanhas"], c: 2 },
    { q: "pq parei com o volêi?", a: ["desapontada com o leandro", "Desânimo", "Trabalho", "Meu pai não deixa"], c: 1 }
];

let quiz = [];
let index = 0;
let score = 0;

// embaralhar
function shuffle(arr) {
    return arr
        .map(a => ({ sort: Math.random(), value: a }))
        .sort((a, b) => a.sort - b.sort)
        .map(a => a.value);
}

window.onload = () => {
    quiz = shuffle([...questions]).slice(0, 20);
    loadQuestion();
};

function loadQuestion() {
    const q = quiz[index];
    document.getElementById("question").textContent = q.q;

    const answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    // embaralhar alternativas
    const shuffledAnswers = shuffle(
        q.a.map((text, i) => ({ text, index: i }))
    );

    shuffledAnswers.forEach(ans => {
        const btn = document.createElement("button");
        btn.textContent = ans.text;
        btn.dataset.index = ans.index;

        btn.onclick = () => selectAnswer(btn, ans.index);

        answersDiv.appendChild(btn);
    });

    document.getElementById("nextBtn").disabled = true;
}

function selectAnswer(btn, chosenIndex) {
    const q = quiz[index];
    const buttons = document.querySelectorAll("#answers button");

    buttons.forEach(b => b.disabled = true);

    if (chosenIndex === q.c) {
        btn.classList.add("correct");
        score++;
    } else {
        btn.classList.add("wrong");

        buttons.forEach(b => {
            if (Number(b.dataset.index) === q.c) {
                b.classList.add("correct");
            }
        });
    }

    document.getElementById("nextBtn").disabled = false;
    document.getElementById("nextBtn").onclick = nextQuestion;
}

function nextQuestion() {
    index++;
    if (index >= 20) {
        localStorage.setItem("score", score);
        window.location.href = "result.html";
    } else {
        loadQuestion();
    }
}
