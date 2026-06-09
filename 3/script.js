let nomes = [];
let alturas = [];

let continuar = "S";
let contador = 0;

let maiorAltura = 0;
let menorAltura = 0;

let nomeMaior = "";
let nomeMenor = "";

while (continuar === "S" || continuar === "s") {
    nomes[contador] = prompt("Digite o nome:");
    alturas[contador] = Number(prompt("Digite a altura:"));
    if (contador === 0) {
        maiorAltura = alturas[contador];
        menorAltura = alturas[contador];
        nomeMaior = nomes[contador];
        nomeMenor = nomes[contador];
    } else {
        if (alturas[contador] < menorAltura) {
            menorAltura = alturas[contador];
            nomeMenor = nomes[contador];
        }
    }
    contador++;
    continuar = prompt("Deseja continuar? (S/N)");
}
alert(
    "Maior altura: " + maiorAltura +
    "\nPessoa: " + nomeMaior +
    "\n\nMenor altura: " + menorAltura +
    "\\nPessoa: " + nomeMenor 
);