
const player1 = {
  NOME: "Cinderela",
  VELOCIDADE: 10,
  MANOBRABILIDADE: 5,
  PODER: 5,
  PONTOS: 0,
};

const player2 = {
  NOME: "Branca de Neve",
  VELOCIDADE: 11,
  MANOBRABILIDADE: 7,
  PODER: 10,
  PONTOS: 0,
};

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function getRandomBlock() {
  let random = Math.random();

  if (random < 0.33) return "RETA";
  if (random < 0.66) return "CURVA";
  return "CONFRONTO";
}

function logRollResult(characterName, block, diceResult, attribute) {
  console.log(
    `${characterName} 🎲 rolou ${block}: ${diceResult} + ${attribute} = ${
      diceResult + attribute
    }`
  );
}

async function playRaceEngine(character1, character2) {
  for (let round = 1; round <= 5; round++) {
    console.log(`🏁 Rodada ${round}`);

    let block = getRandomBlock();
    console.log(`Bloco: ${block}`);

    let diceResult1 = rollDice();
    let diceResult2 = rollDice();

    let total1 = 0;
    let total2 = 0;

    if (block === "RETA") {
      total1 = diceResult1 + character1.VELOCIDADE;
      total2 = diceResult2 + character2.VELOCIDADE;

      logRollResult(character1.NOME, "velocidade", diceResult1, character1.VELOCIDADE);
      logRollResult(character2.NOME, "velocidade", diceResult2, character2.VELOCIDADE);
    }

    if (block === "CURVA") {
      total1 = diceResult1 + character1.MANOBRABILIDADE;
      total2 = diceResult2 + character2.MANOBRABILIDADE;

      logRollResult(character1.NOME, "manobrabilidade", diceResult1, character1.MANOBRABILIDADE);
      logRollResult(character2.NOME, "manobrabilidade", diceResult2, character2.MANOBRABILIDADE);
    }

    if (block === "CONFRONTO") {
      let power1 = diceResult1 + character1.PODER;
      let power2 = diceResult2 + character2.PODER;

      console.log(`${character1.NOME} vs ${character2.NOME} 🥊`);

      logRollResult(character1.NOME, "poder", diceResult1, character1.PODER);
      logRollResult(character2.NOME, "poder", diceResult2, character2.PODER);

      if (power1 > power2 && character2.PONTOS > 0) {
        character2.PONTOS--;
        console.log(`${character1.NOME} venceu e tirou 1 ponto!`);
      } else if (power2 > power1 && character1.PONTOS > 0) {
        character1.PONTOS--;
        console.log(`${character2.NOME} venceu e tirou 1 ponto!`);
      } else {
        console.log("Empate no confronto!");
      }
    }

    if (total1 > total2) {
      character1.PONTOS++;
      console.log(`${character1.NOME} ganhou a rodada!`);
    } else if (total2 > total1) {
      character2.PONTOS++;
      console.log(`${character2.NOME} ganhou a rodada!`);
    }

    console.log("----------------------------");
  }
}

function declareWinner(character1, character2) {
  console.log("🏁 Resultado Final:");
  console.log(`${character1.NOME}: ${character1.PONTOS}`);
  console.log(`${character2.NOME}: ${character2.PONTOS}`);

  if (character1.PONTOS > character2.PONTOS) {
    console.log(`🏆 ${character1.NOME} venceu!`);
  } else if (character2.PONTOS > character1.PONTOS) {
    console.log(`🏆 ${character2.NOME} venceu!`);
  } else {
    console.log("Empate!");
  }
}

(async function main() {
  console.log(`🚨 Corrida entre ${player1.NOME} e ${player2.NOME}!\n`);

  await playRaceEngine(player1, player2);
  declareWinner(player1, player2);
})();