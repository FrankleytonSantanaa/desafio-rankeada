let vitorias = 70;
let derrotas = 50;

function calculadoraRankeada(vitoria, derrota) {
    let saldoRankeada = vitoria - derrota;
    let nivel = "";

    if (saldoRankeada < 10) {
        nivel = "Ferro";
    } else if (saldoRankeada >= 11 && saldoRankeada <= 20) {
        nivel = "Bronze";
    } else if (saldoRankeada >= 21 && saldoRankeada <= 50) {
        nivel = "Prata";
    } else if (saldoRankeada >= 51 && saldoRankeada <= 80) {
        nivel = "Ouro";
    } else if (saldoRankeada >= 81 && saldoRankeada <= 90) {
        nivel = "Diamante";
    } else if (saldoRankeada >= 91 && saldoRankeada <= 100) {
        nivel = "Lendário";
    } else if (saldoRankeada >= 101) {
        nivel = "Imortal";
    }

    return `O Herói tem de saldo de ${saldoRankeada} está no nível de ${nivel}`;
}

let resultado = calculadoraRankeada(vitorias, derrotas);
console.log(resultado);



