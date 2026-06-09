let nomes = [];
let sexos = [];
let salarios = [];

for (let i = 0; i < 5; i++) {
    nomes[i] = prompt("Digite o nome do funcionário:");
    sexos[i] = prompt("Digite o sexo (M/F):");
    salarios[i] = Number(prompt("Digite o salário:"));
}

let resultado = "Funcionárias que ganham mais de R$5000:\n";

for (let i = 0; i < 5; i++) {
    if ((sexos[i] === "F" || sexos[i] === "f") && salarios[i] > 5000) {
        resultado +=
        "Nome: " + nomes[i] +
        " | Sexo: " + sexos[i] +
        " | Salário: R$" + salarios[i] + "\n";
    }
}

alert(resultado);