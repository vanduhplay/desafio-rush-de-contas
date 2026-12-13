# Desafio Rush de Contas — Temporada 43

Site público do desafio do Vanduh no Mobile Legends: seis contas, **350 estrelas** no total, na Temporada 43 (tema Whimsical Tour), de **16/12/2026 a 16/03/2027**.

Cinco contas têm meta de 50 estrelas (Glória Mítica) e uma tem meta de 100 estrelas (Mítico Imortal):

| Conta | Meta |
| --- | ---: |
| VANDUHPLAY | 50 estrelas |
| VANDINHO | 50 estrelas |
| PODEROSA PATTY | 50 estrelas |
| TIGRÃO DO MARTELO | 50 estrelas |
| ZAZAQUINHO | 50 estrelas |
| VANDUH | 100 estrelas |

A jornada de cada conta é: Épico V–I → Lenda V–I → colocação M10 (10 partidas) → Mítico (0–24) → Honra Mítica (25–49) → Glória Mítica (50–99) → Mítico Imortal (100+). As estrelas da meta só contam depois das 10 partidas de colocação.

No início da temporada, todas as contas estão no Épico V, exceto o TIGRÃO DO MARTELO, que já está na colocação M10 (0 de 10 partidas).

## O que o site faz

- Mostra as seis contas primeiro, com elo atual, estrelas da meta, barra de progresso, partidas, vitórias, derrotas, aproveitamento e a jornada completa.
- Registra partidas com quase só clique e toque: conta, herói usado e herói oponente (lista suspensa com heróis do jogo, com digitação livre), abates/mortes/assistências com botões de mais e menos, vitória ou derrota, nota da partida, desempenho (ouro, prata, bronze ou AFK), destaque (MVP, MVP da Derrota, Supremo MVP ou nenhum), estrelas ao final quando a conta já está no Mítico e data automática de hoje.
- Lembra a última conta e o último herói usados, e tem o botão **Repetir última partida**, que preenche o formulário com os dados da partida anterior.
- Atualiza a conta a cada registro: partidas, vitórias, progresso na jornada, colocação M10 e estrelas.
- Mostra as partidas recentes, com opção de apagar uma partida desfazendo o efeito dela na conta.
- Monta um ranking simples de heróis a partir das partidas registradas: partidas, vitórias, aproveitamento e média de abates e assistências por morte.
- Exporta e importa os dados em arquivo JSON, para fazer cópia de segurança ou levar o desafio para outro aparelho.
- Tem o botão **Zerar temporada**, com confirmação, para voltar todas as contas ao início.

## Onde os dados ficam

É um site estático, sem servidor e sem banco de dados. Os registros ficam salvos **no aparelho e no navegador de quem está usando a página**. Isso quer dizer:

- Quem visita o site vê o desafio a partir do estado inicial e os registros que essa pessoa fizer ficam só no aparelho dela.
- Para o Vanduh não perder nada ao trocar de celular ou limpar o navegador, o caminho é usar **Exportar dados** de vez em quando e guardar o arquivo. Depois, **Importar dados** restaura tudo.

## Como usar

1. Abra a página do site.
2. Na seção **Registrar partida**, toque na conta, escolha o herói, marque vitória ou derrota e ajuste abates, mortes e assistências com os botões.
3. Se a conta já estiver no Mítico, informe as estrelas ao final — se deixar em branco, o site soma 1 estrela na vitória e tira 1 na derrota.
4. Toque em **Registrar partida**. O cartão da conta, o placar geral, o histórico e o ranking atualizam na hora.

## Como publicar no GitHub Pages

1. Crie um repositório público no GitHub (por exemplo, `desafio-rush-de-contas`).
2. Envie estes arquivos para a raiz do repositório: `index.html`, `style.css`, `app.js` e este `README.md`.
3. No repositório, abra **Settings** (configurações) → **Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**, selecione a branch principal (`main`) e a pasta raiz (`/ (root)`), e salve.
5. Aguarde alguns minutos. O endereço do site aparece na mesma tela, no formato `https://SEU-USUARIO.github.io/desafio-rush-de-contas/`.

Não precisa instalar nada nem rodar comando de construção: é HTML, CSS e JavaScript puros, sem imagens externas e sem bibliotecas de fora, então o site carrega rápido no celular e no notebook.

## Arquivos

- `index.html` — estrutura e textos da página, tudo em português.
- `style.css` — visual escuro de jogo, responsivo para celular e notebook.
- `app.js` — contas, jornada, registro de partidas, histórico, ranking, exportação, importação e salvamento no navegador.
- `README.md` — este arquivo.

Site de fã, sem ligação oficial com o jogo.
