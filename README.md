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

- Abre com um hero de largada: contagem para o início da temporada (ou dias restantes), o elenco das seis contas e um **gráfico de rosca** do progresso total rumo às 350 estrelas, com uma cor para cada conta.
- Mostra as seis contas primeiro, cada uma como um **personagem do desafio**, com cor própria, emblema, apelido, lema e estilo de jogo: VANDUHPLAY, o Capitão (⚔️); VANDINHO, o Caçula Apressado (⚡); PODEROSA PATTY, a Rainha do Desafio (👑); TIGRÃO DO MARTELO, Força Bruta (🐯); ZAZAQUINHO, o Imprevisível (🎲); e VANDUH, o Escolhido das 100 estrelas (🌟). São personagens e apelidos fictícios, criados a partir do nome de cada conta para deixar a página divertida de acompanhar — não são fatos sobre pessoas reais. Cada cartão mantém elo atual, estrelas da meta, barra de progresso, partidas, vitórias, derrotas, aproveitamento e a jornada completa.
- Traz a seção **O mapa da temporada**, com gráficos em SVG e CSS puros, sem biblioteca externa:
  - **Corrida pelas estrelas** — barras comparando as estrelas de cada conta, com a marca da meta em cada barra.
  - **Onde cada um está na jornada** — mapa Épico → Lenda → M10 → Mítico → Honra Mítica → Glória Mítica → Mítico Imortal, com o emblema de cada conta na posição atual.
  - **Aproveitamento por conta** — vitórias sobre o total de partidas de cada personagem (antes da primeira partida, mostra o ponto de partida).
  - **A subida das 350 estrelas** — linha da evolução do total de estrelas depois de cada partida registrada.
  - Sem partidas registradas, os gráficos mostram a largada de forma bonita, sem inventar dados.
- Traz a **Retrospectiva da Temporada 42**, com a chamada "Na temporada passada foram 323 estrelas. Agora a meta é 350.": destaque para o VANDUH Mítico Imortal com 100 estrelas, resumo da temporada (323 estrelas, 1.263 partidas, aproveitamento geral de 61,1% e as 27 estrelas que faltaram) e gráfico de barras das estrelas de cada conta na cor do personagem, com a marca da meta da Temporada 43, elo alcançado, partidas, aproveitamento, MVP e KDA. Os dados são reais, informados pelo Vanduh em 14/12/2026 a partir dos prints do jogo: VANDUHPLAY 24 estrelas (80 partidas, 71,25%, 7 MVP, KDA 3,05); VANDINHO 50 (216, 61,57%, 27 MVP, KDA 3,08); PODEROSA PATTY 51 (176, 60,80%, 23 MVP, KDA 3,31); TIGRÃO DO MARTELO 48 (160, 64,38%, 9 MVP); ZAZAQUINHO 50 (123, 69,11%, 16 MVP, KDA 4,07); VANDUH 100 (508, 56,50%, 62 MVP, KDA 1,83). É um retrato fixo da temporada passada, separado do progresso atual da Temporada 43 — não muda com os registros de partidas nem entra no exportar/importar.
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
