/**
 * Exercício TypeScript — funções tipadas
 * ---------------------------------------
 * Duas funções pedidas no exercício, escritas com tipagem estática do
 * TypeScript e enriquecidas com validação em tempo de execução, JSDoc e
 * exemplos executáveis.
 *
 * @module functions
 */

/**
 * Erro de domínio lançado quando um argumento recebido não satisfaz o
 * contrato da função. Herdar de `TypeError` deixa claro para quem consome a
 * API que o problema é o *tipo/valor* do argumento — e permite capturá-lo de
 * forma específica com `catch (e) { if (e instanceof ArgumentoInvalidoError) ... }`.
 */
export class ArgumentoInvalidoError extends TypeError {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = "ArgumentoInvalidoError";
  }
}

/**
 * Multiplica dois números e retorna o produto.
 *
 * A tipagem estática já garante, em tempo de compilação, que os argumentos são
 * `number`. A validação em tempo de execução protege contra os valores que o
 * sistema de tipos não consegue descartar sozinho: `NaN` e `Infinity`
 * (que continuam sendo do tipo `number`).
 *
 * @param a - Primeiro fator.
 * @param b - Segundo fator.
 * @returns O produto `a * b`.
 * @throws {ArgumentoInvalidoError} Se `a` ou `b` não for um número finito.
 *
 * @example
 * ```ts
 * multiplicar(5, 3);   // 15
 * multiplicar(-2, 10); // -20
 * multiplicar(0.5, 4); // 2
 * ```
 */
export function multiplicar(a: number, b: number): number {
  garantirNumeroFinito(a, "a");
  garantirNumeroFinito(b, "b");
  return a * b;
}

/**
 * Monta uma saudação concatenando `"Olá "` ao nome recebido.
 *
 * O comportamento pedido no exercício é exatamente `"Olá " + nome`. Como
 * enriquecimento, o nome é validado (não pode ser vazio) e as bordas são
 * aparadas para evitar saudações como `"Olá   "`.
 *
 * @param nome - Nome de quem será saudado.
 * @returns A saudação no formato `"Olá {nome}"`.
 * @throws {ArgumentoInvalidoError} Se `nome` for vazio ou só espaços.
 *
 * @example
 * ```ts
 * saudar("Maria");   // "Olá Maria"
 * saudar("  João "); // "Olá João"
 * ```
 */
export function saudar(nome: string): string {
  const nomeLimpo = nome.trim();
  if (nomeLimpo.length === 0) {
    throw new ArgumentoInvalidoError(
      'O parâmetro "nome" não pode ser vazio.',
    );
  }
  return "Olá " + nomeLimpo;
}

/**
 * Guarda interna: valida que um valor é um número finito (rejeita `NaN`,
 * `Infinity` e `-Infinity`). Não é exportada — é um detalhe de implementação.
 *
 * @param valor - Valor a validar.
 * @param nomeParam - Nome do parâmetro, usado na mensagem de erro.
 */
function garantirNumeroFinito(valor: number, nomeParam: string): void {
  if (!Number.isFinite(valor)) {
    throw new ArgumentoInvalidoError(
      `O parâmetro "${nomeParam}" deve ser um número finito, recebido: ${String(valor)}.`,
    );
  }
}
