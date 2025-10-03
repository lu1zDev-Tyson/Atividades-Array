function Ex1 () {
    const grupoA = ["Luiz", "Strata", "Alex", "Gabriel"];
    const grupoB = ["Fernando", "Ana", "Carolina", "Camila"];
    const grupoC = grupoA.concat(grupoB);
    alert (grupoC);
};

function Ex2() {
 const nomes = [
    "Ana",
    "Bruno",
    "Carlos",
    "Daniela",
    "Eduardo",
    "Fernanda",
    "Gabriel",
    "Helena",
    "Igor",
    "Julia",
    "Kleber",
    "Laura",
    "Marcos",
    "Natalia",
    "Otavio",
    "Patricia",
    "Roberto",
    "Sofia",
    "Thiago",
    "Ursula",
];

const nomes2=nomes.slice(10);
alert (nomes2);

};

function Ex3() {
    grupoA = [1, 3, 6, 9, 11, 14, 10, 18, 4, 20];
    grupoB = grupoA.reverse;
    alert (grupoB);
};
