let idades = [];
let maiorIdade = 0;
let posicao = 0;

for (let i = 0; i < 4; i++) {
    idades[i] = Number(prompt("Digite a idade da pessoa " + (i + 1)));
    if (i === 0 || idades[i] > maiorIdade) {
        maiorIdade = idades[i];
        posicao = i;
    }
}

alert("Maior idade digitada: " + maiorIdade);
alert("Posição da maior idade");