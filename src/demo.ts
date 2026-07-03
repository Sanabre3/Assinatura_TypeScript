/**
 * Demonstração de uso das funções tipadas.
 *
 * Rode com:  npm run demo
 * (por baixo: `node --experimental-strip-types src/demo.ts`)
 */

import { multiplicar, saudar, ArgumentoInvalidoError } from "./functions.ts";

console.log("=== multiplicar ===");
const operacoes: ReadonlyArray<readonly [number, number]> = [
  [5, 3],
  [-2, 10],
  [0.5, 4],
  [12, 12],
];

for (const [a, b] of operacoes) {
  console.log(`${a} × ${b} = ${multiplicar(a, b)}`);
}

console.log("\n=== saudar ===");
for (const nome of ["Maria", "  João ", "Ana Clara"]) {
  console.log(saudar(nome));
}

console.log("\n=== validação em tempo de execução ===");
try {
  // Number("abc") é NaN em runtime (mas ainda do tipo `number`): a guarda
  // de runtime de multiplicar() é quem o rejeita.
  multiplicar(Number("abc"), 2);
} catch (erro) {
  if (erro instanceof ArgumentoInvalidoError) {
    console.log(`Erro capturado: ${erro.message}`);
  } else {
    throw erro;
  }
}

try {
  saudar("   ");
} catch (erro) {
  if (erro instanceof ArgumentoInvalidoError) {
    console.log(`Erro capturado: ${erro.message}`);
  } else {
    throw erro;
  }
}
