# Como usar Jest com TypeScript

## 1. Instalação

```bash
npm install --save-dev jest @types/jest ts-jest
```

## 2. Configuração (já feita neste projeto)

**jest.config.js** — diz ao Jest para usar TypeScript via ts-jest:
```js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
};
```

**package.json** — script de teste:

```json
"scripts": {
  "test": "jest"
}
```

**tsconfig.json** — sem isso o TypeScript não reconhece `describe`, `it`, `expect`, `jest.fn()` no editor:

```json
"compilerOptions": {
  "types": ["jest", "node"]
}
```

> Sem essa linha o código compila e os testes rodam normalmente, mas o editor
> fica cheio de erros vermelhos dizendo "Não é possível encontrar o nome jest".

## 3. Criando um teste

Crie um arquivo com extensão `.test.ts` em qualquer lugar do `src/`:

```ts
// src/soma.test.ts

function soma(a: number, b: number) {
  return a + b;
}

test('soma 2 + 3 deve ser 5', () => {
  expect(soma(2, 3)).toBe(5);
});
```

## 4. Executando os testes

```bash
npm test
```

## Principais matchers (expect)

| Matcher | O que faz |
|---|---|
| `.toBe(valor)` | Igualdade exata (`===`) |
| `.toEqual(obj)` | Igualdade profunda (objetos/arrays) |
| `.toBeTruthy()` | Valor verdadeiro |
| `.toBeFalsy()` | Valor falso |
| `.toContain(item)` | Array ou string contém o item |
| `.toThrow()` | Função lança um erro |

## Estrutura de um teste

```ts
// describe agrupa testes relacionados (opcional)
describe('Calculadora', () => {

  test('soma', () => {
    expect(1 + 1).toBe(2);
  });

  test('subtração', () => {
    expect(5 - 3).toBe(2);
  });

});
```
