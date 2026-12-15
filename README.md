# Calculadora de Carga Horária

WebApp em React e TypeScript que calcula o horário de entrada ou de saída a partir da carga de trabalho e do intervalo. Os cálculos são feitos no navegador.

## Rodar localmente

Com Node.js 20.19+ ou 22.12+ em uma versão LTS:

```sh
npm ci
npm run dev
```

Abra a URL exibida pelo Vite. Em **Calcular saída**, informe a entrada. Em **Calcular entrada**, informe a saída. Preencha também a carga horária e o intervalo. Digite os horários como `06:40` ou `0640`. Entrada e saída aceitam `00:00` a `23:59`. A carga e o intervalo aceitam durações de `00:00` a `99:59`.

Os campos começam vazios. Use **Restaurar padrão** para preencher o exemplo. Clique em **Calcular** ou pressione Enter para ver o resultado. Depois de editar um campo, calcule novamente para ver o novo horário.

Ao abrir o aplicativo, **Ale do RH** já aparece com um personagem escolhido automaticamente. Use **Trocar personagem** para abrir a **Família do RH** e escolher outro acompanhante, incluindo a **Mãe da Ale do RH** e a gatinha **Felicia do RH**, que fica no colo da Ale. A dupla muda de pose durante a edição e usa um quadro próprio de salto para comemorar com fogos após o cálculo. Use **Outra dica** para ver mais orientações sobre ponto, escala e banco de horas.

## Testar e publicar

```sh
npm test
npm run build
npm run preview
```

Publique o conteúdo de `dist/` em uma hospedagem estática com HTTPS. A PWA é ativada na versão de produção, inclusive em `localhost` com `npm run preview`. Depois do primeiro acesso com conexão, a calculadora pode ser reaberta offline. Use **Instalar app** quando o navegador exibir o botão. No Safari para iPhone, a opção **Adicionar à Tela de Início** fica no menu de compartilhamento.
