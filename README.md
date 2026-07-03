# Exercício TypeScript — Funções Tipadas

Branch: **`exercicio_ts`**

Duas funções escritas em **TypeScript** usando tipagem estática:

| Função | Assinatura | Retorno |
| --- | --- | --- |
| `multiplicar` | `(a: number, b: number) => number` | O produto `a * b` |
| `saudar` | `(nome: string) => string` | A concatenação `"Olá " + nome` |

## Enriquecimentos

Além do enunciado básico, o projeto ganhou:

- **Validação em tempo de execução** — `multiplicar` rejeita `NaN`/`Infinity` e
  `saudar` rejeita nomes vazios, lançando um erro tipado `ArgumentoInvalidoError`.
- **JSDoc com exemplos** em todas as funções públicas.
- **Testes** com o runner nativo do Node (`node:test`), sem dependências externas.
- **`tsconfig.json` estrito** (`strict` + flags extras) usado como verificador de tipos.
- **Demonstração executável** (`src/demo.ts`).

## Estrutura

```
src/
├── functions.ts       # As duas funções + validação e erro tipado
├── index.ts           # Reexporta a API pública
├── demo.ts            # Exemplos de uso executáveis
└── functions.test.ts  # Testes (node:test)
```

## Como rodar

Requer **Node.js 22+** (executa TypeScript diretamente via *type stripping* —
não é preciso compilar).

```bash
# Demonstração
npm run demo

# Testes
npm test

# Verificação de tipos (requer TypeScript instalado: npm install)
npm run typecheck
```

## Exemplo

```ts
import { multiplicar, saudar } from "./src/index.ts";

multiplicar(5, 3);   // 15
saudar("Maria");     // "Olá Maria"
```
