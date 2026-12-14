# Calculadora de Carga Horária

WebApp em React e TypeScript que calcula o horário de entrada ou de saída a partir da carga de trabalho e do intervalo. Os cálculos são feitos no navegador.

## Rodar localmente

Com Node.js 20.19+ ou 22.12+ em uma versão LTS:

```sh
npm ci
npm run dev
```

Abra a URL exibida pelo Vite. Em **Calcular saída**, informe a entrada. Em **Calcular entrada**, informe a saída. Preencha também a carga horária e o intervalo. Digite os horários como `06:40` ou `0640`. Entrada e saída aceitam `00:00` a `23:59`. A carga e o intervalo aceitam durações de `00:00` a `99:59`.

A personagem em pixel art corre atrás do mouse e reage às atualizações do resultado. Clique ou toque nela para ver uma dica.

## Testar e publicar

```sh
npm test
npm run build
npm run preview
```

Publique o conteúdo de `dist/` em uma hospedagem estática com HTTPS. A PWA é ativada na versão de produção, inclusive em `localhost` com `npm run preview`. Depois do primeiro acesso com conexão, a calculadora pode ser reaberta offline. Use **Instalar app** quando o navegador exibir o botão. No Safari para iPhone, a opção **Adicionar à Tela de Início** fica no menu de compartilhamento.
