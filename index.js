const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Função que calcula saldo e nível
function calcularRank(vitorias, derrotas) {
  const saldo = vitorias - derrotas;
  let nivel = "";

  if (vitorias < 10) {
    nivel = "Ferro";
  } else if (vitorias <= 20) {
    nivel = "Bronze";
  } else if (vitorias <= 50) {
    nivel = "Prata";
  } else if (vitorias <= 80) {
    nivel = "Ouro";
  } else if (vitorias <= 90) {
    nivel = "Diamante";
  } else if (vitorias <= 100) {
    nivel = "Lendário";
  } else {
    nivel = "Imortal";
  }

  return { saldo, nivel };
}

// Perguntar vitórias e derrotas no terminal
rl.question("Digite a quantidade de vitórias: ", (vitoriaInput) => {
  rl.question("Digite a quantidade de derrotas: ", (derrotaInput) => {

    let vitorias = Number(vitoriaInput);
    let derrotas = Number(derrotaInput);

    const resultado = calcularRank(vitorias, derrotas);

    console.log(`\nO Herói tem de saldo de ${resultado.saldo} está no nível de ${resultado.nivel}`);

    rl.close();
  });
});
