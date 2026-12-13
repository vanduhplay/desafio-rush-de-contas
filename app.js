"use strict";

/* Desafio Rush de Contas — Temporada 43
   Site estático, sem servidor: os registros ficam salvos
   neste aparelho e neste navegador. */

const CHAVE_SALVAMENTO = "desafio-rush-temporada-43-v1";
const META_TOTAL = 350;

/* Estado inicial da temporada.
   pontos: caminhada até a colocação. Cada divisão do Épico e do
   Lenda tem 5 estrelas, então são 50 pontos até chegar ao M10.
   O TIGRÃO DO MARTELO já está na colocação M10 (0 de 10). */
const CONTAS_INICIAIS = [
  { id: "vanduhplay", nome: "VANDUHPLAY", meta: 50, pontosIniciais: 0 },
  { id: "vandinho", nome: "VANDINHO", meta: 50, pontosIniciais: 0 },
  { id: "poderosa-patty", nome: "PODEROSA PATTY", meta: 50, pontosIniciais: 0 },
  { id: "tigrao-do-martelo", nome: "TIGRÃO DO MARTELO", meta: 50, pontosIniciais: 50 },
  { id: "zazaquinho", nome: "ZAZAQUINHO", meta: 50, pontosIniciais: 0 },
  { id: "vanduh", nome: "VANDUH", meta: 100, pontosIniciais: 0 }
];

const HEROIS = [
  "Aamon", "Akai", "Aldous", "Alice", "Alpha", "Alucard", "Angela", "Argus",
  "Arlott", "Atlas", "Aulus", "Aurora", "Badang", "Balmond", "Bane", "Barats",
  "Baxia", "Beatrix", "Belerick", "Benedetta", "Brody", "Bruno", "Carmilla",
  "Cecilion", "Chang'e", "Chip", "Chou", "Cici", "Clint", "Cyclops", "Diggie",
  "Dori", "Dyrroth", "Edith", "Esmeralda", "Estes", "Eudora", "Fanny", "Faramis",
  "Floryn", "Franco", "Fredrin", "Freya", "Gatotkaca", "Gloo", "Gord", "Granger",
  "Grock", "Guinevere", "Gusion", "Hanabi", "Hanzo", "Harith", "Harley",
  "Hayabusa", "Helcurt", "Hilda", "Hylos", "Irithel", "Ixia", "Jawhead",
  "Johnson", "Joy", "Julian", "Kagura", "Kaja", "Kalea", "Karina", "Karrie",
  "Khaleed", "Khufra", "Kimmy", "Lancelot", "Lapu-Lapu", "Layla", "Leomord",
  "Lesley", "Ling", "Lolita", "Lukas", "Lunox", "Luo Yi", "Lylia", "Martis",
  "Masha", "Mathilda", "Melissa", "Minotaur", "Minsitthar", "Miya", "Moskov",
  "Nana", "Natalia", "Natan", "Nolan", "Novaria", "Odette", "Paquito", "Pharsa",
  "Phoveus", "Popol e Kupa", "Rafaela", "Roger", "Ruby", "Saber", "Selena",
  "Silvanna", "Sun", "Suyou", "Terizla", "Thamuz", "Tigreal", "Uranus", "Vale",
  "Valentina", "Valir", "Vexana", "Wanwan", "X.Borg", "Xavier", "Yin",
  "Yi Sun-shin", "Yu Zhong", "Yve", "Zetian", "Zhask", "Zhuxin", "Zilong"
];

const ROTULOS_DESEMPENHO = {
  ouro: "Ouro",
  prata: "Prata",
  bronze: "Bronze",
  afk: "AFK"
};

const ROTULOS_DESTAQUE = {
  mvp: "MVP",
  "mvp-derrota": "MVP da Derrota",
  "supremo-mvp": "Supremo MVP",
  nenhum: "Sem destaque"
};

/* ---------- Estado salvo ---------- */

function estadoPadrao() {
  return {
    partidas: [],
    preferencias: { ultimaConta: CONTAS_INICIAIS[0].id, ultimoHeroi: "" }
  };
}

function carregarEstado() {
  try {
    const bruto = window.localStorage.getItem(CHAVE_SALVAMENTO);
    if (!bruto) return estadoPadrao();
    const dados = JSON.parse(bruto);
    if (!dados || !Array.isArray(dados.partidas)) return estadoPadrao();
    const estado = estadoPadrao();
    estado.partidas = dados.partidas.filter(partidaValida);
    if (dados.preferencias && typeof dados.preferencias === "object") {
      if (CONTAS_INICIAIS.some((conta) => conta.id === dados.preferencias.ultimaConta)) {
        estado.preferencias.ultimaConta = dados.preferencias.ultimaConta;
      }
      if (typeof dados.preferencias.ultimoHeroi === "string") {
        estado.preferencias.ultimoHeroi = dados.preferencias.ultimoHeroi;
      }
    }
    return estado;
  } catch (erro) {
    return estadoPadrao();
  }
}

function salvarEstado() {
  try {
    window.localStorage.setItem(CHAVE_SALVAMENTO, JSON.stringify(estado));
  } catch (erro) {
    mostrarMensagem("mensagem-dados", "Não foi possível salvar neste navegador. Exporte os dados para não perder os registros.", true);
  }
}

function partidaValida(partida) {
  return Boolean(
    partida &&
    typeof partida === "object" &&
    CONTAS_INICIAIS.some((conta) => conta.id === partida.contaId) &&
    (partida.resultado === "vitoria" || partida.resultado === "derrota")
  );
}

let estado = carregarEstado();

/* ---------- Caminhada das contas ---------- */

function contaInicial(definicao) {
  return {
    id: definicao.id,
    nome: definicao.nome,
    meta: definicao.meta,
    pontos: definicao.pontosIniciais,
    partidasColocacao: 0,
    vitoriasColocacao: 0,
    estrelas: null,
    partidas: 0,
    vitorias: 0,
    derrotas: 0
  };
}

function aplicarPartida(conta, partida) {
  const venceu = partida.resultado === "vitoria";
  conta.partidas += 1;
  if (venceu) conta.vitorias += 1;
  else conta.derrotas += 1;

  if (conta.estrelas !== null) {
    /* Já está no Mítico: vale as estrelas informadas, ou +1 / −1. */
    if (typeof partida.estrelasAoFinal === "number") {
      conta.estrelas = Math.max(0, partida.estrelasAoFinal);
    } else {
      conta.estrelas = Math.max(0, conta.estrelas + (venceu ? 1 : -1));
    }
    return;
  }

  if (conta.pontos < 50) {
    /* Épico e Lenda: vitória sobe uma estrela da divisão, derrota desce. */
    conta.pontos = Math.min(50, Math.max(0, conta.pontos + (venceu ? 1 : -1)));
    return;
  }

  /* Colocação M10: as estrelas da meta só contam depois das 10 partidas. */
  conta.partidasColocacao += 1;
  if (venceu) conta.vitoriasColocacao += 1;
  if (conta.partidasColocacao >= 10) {
    conta.estrelas = typeof partida.estrelasAoFinal === "number"
      ? Math.max(0, partida.estrelasAoFinal)
      : conta.vitoriasColocacao;
  }
}

function calcularContas() {
  const contas = CONTAS_INICIAIS.map(contaInicial);
  const porId = new Map(contas.map((conta) => [conta.id, conta]));
  for (const partida of estado.partidas) {
    const conta = porId.get(partida.contaId);
    if (conta) aplicarPartida(conta, partida);
  }
  return contas;
}

const NUMEROS_ROMANOS = ["V", "IV", "III", "II", "I"];

function eloDaConta(conta) {
  if (conta.estrelas !== null) {
    if (conta.estrelas >= 100) return "Mítico Imortal";
    if (conta.estrelas >= 50) return "Glória Mítica";
    if (conta.estrelas >= 25) return "Honra Mítica";
    return "Mítico";
  }
  if (conta.pontos >= 50) return "Colocação M10";
  const divisao = Math.floor(conta.pontos / 5);
  const estrelasNaDivisao = conta.pontos % 5;
  const nomeElo = divisao < 5 ? "Épico" : "Lenda";
  const numero = NUMEROS_ROMANOS[divisao % 5];
  const palavra = estrelasNaDivisao === 1 ? "estrela" : "estrelas";
  return nomeElo + " " + numero + " · " + estrelasNaDivisao + " " + palavra + " na divisão";
}

function etapaDaJornada(conta) {
  if (conta.estrelas !== null) {
    if (conta.estrelas >= 100) return 6;
    if (conta.estrelas >= 50) return 5;
    if (conta.estrelas >= 25) return 4;
    return 3;
  }
  if (conta.pontos >= 50) return 2;
  if (conta.pontos >= 25) return 1;
  return 0;
}

const ETAPAS_JORNADA = ["Épico", "Lenda", "M10", "Mítico", "Honra Mítica", "Glória Mítica", "Mítico Imortal"];

/* ---------- Utilidades ---------- */

function elemento(id) {
  return document.getElementById(id);
}

function escaparTexto(texto) {
  return String(texto == null ? "" : texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatarData(dataIso) {
  if (!dataIso) return "";
  const partes = String(dataIso).split("-");
  if (partes.length !== 3) return String(dataIso);
  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

function hojeIso() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return ano + "-" + mes + "-" + dia;
}

function mostrarMensagem(id, texto, erro) {
  const alvo = elemento(id);
  alvo.textContent = texto;
  alvo.classList.toggle("erro", Boolean(erro));
}

/* ---------- Desenho da página ---------- */

function desenharContas(contas) {
  const grade = elemento("grade-contas");
  grade.innerHTML = contas.map((conta) => {
    const estrelas = conta.estrelas === null ? 0 : conta.estrelas;
    const percentual = Math.min(100, Math.round((estrelas / conta.meta) * 100));
    const aproveitamento = conta.partidas > 0
      ? Math.round((conta.vitorias / conta.partidas) * 100) + "%"
      : "—";
    const etapa = etapaDaJornada(conta);
    const jornada = ETAPAS_JORNADA.map((nomeEtapa, indice) => {
      const classe = indice < etapa ? "feito" : indice === etapa ? "atual" : "";
      return '<li class="' + classe + '">' + escaparTexto(nomeEtapa) + "</li>";
    }).join("");

    let progressoTexto;
    if (conta.estrelas !== null) {
      const faltam = Math.max(0, conta.meta - estrelas);
      progressoTexto = faltam === 0
        ? "Meta alcançada. Agora é defender as estrelas."
        : "Faltam " + faltam + (faltam === 1 ? " estrela" : " estrelas") + " para a meta de " + conta.meta + ".";
    } else if (conta.pontos >= 50) {
      progressoTexto = "Colocação M10: " + conta.partidasColocacao + " de 10 partidas. As estrelas da meta começam a contar depois da colocação.";
    } else {
      progressoTexto = "Na caminhada até a colocação M10. As estrelas da meta contam depois das 10 partidas de colocação.";
    }

    return (
      '<article class="conta' + (conta.meta === 100 ? " destaque" : "") + '">' +
        '<div class="conta-topo">' +
          '<h3 class="conta-nome">' + escaparTexto(conta.nome) + "</h3>" +
          '<span class="conta-meta">Meta: ' + conta.meta + " ★</span>" +
        "</div>" +
        '<p class="conta-elo">' + escaparTexto(eloDaConta(conta)) + "</p>" +
        '<div class="conta-estrelas">' +
          '<span class="conta-estrelas-numero">' + estrelas + "</span>" +
          '<span class="conta-estrelas-rotulo">de ' + conta.meta + " estrelas da meta</span>" +
        "</div>" +
        '<div class="barra-conta" role="progressbar" aria-label="Progresso de ' + escaparTexto(conta.nome) + '" aria-valuemin="0" aria-valuemax="' + conta.meta + '" aria-valuenow="' + estrelas + '">' +
          '<div class="barra-conta-preenchimento" style="width: ' + percentual + '%"></div>' +
        "</div>" +
        '<p class="conta-progresso-texto">' + escaparTexto(progressoTexto) + "</p>" +
        '<ul class="conta-numeros">' +
          "<li><strong>" + conta.partidas + "</strong> partidas</li>" +
          "<li><strong>" + conta.vitorias + "</strong> vitórias</li>" +
          "<li><strong>" + conta.derrotas + "</strong> derrotas</li>" +
          "<li>Aproveitamento <strong>" + aproveitamento + "</strong></li>" +
        "</ul>" +
        '<ul class="jornada" aria-label="Jornada de ' + escaparTexto(conta.nome) + '">' + jornada + "</ul>" +
      "</article>"
    );
  }).join("");
}

function desenharPlacarGeral(contas) {
  const totalEstrelas = contas.reduce((soma, conta) => soma + (conta.estrelas === null ? 0 : conta.estrelas), 0);
  const totalPartidas = contas.reduce((soma, conta) => soma + conta.partidas, 0);
  const totalVitorias = contas.reduce((soma, conta) => soma + conta.vitorias, 0);

  elemento("total-estrelas").textContent = String(totalEstrelas);
  elemento("total-partidas").textContent = String(totalPartidas);
  elemento("total-vitorias").textContent = String(totalVitorias);
  elemento("taxa-geral").textContent = totalPartidas > 0
    ? Math.round((totalVitorias / totalPartidas) * 100) + "%"
    : "—";

  const percentual = Math.min(100, (totalEstrelas / META_TOTAL) * 100);
  elemento("barra-geral-preenchimento").style.width = percentual + "%";
  elemento("barra-geral").setAttribute("aria-valuenow", String(totalEstrelas));
  elemento("barra-geral-texto").textContent = totalEstrelas === 0
    ? "A caminhada está só começando. As estrelas da meta contam depois das 10 partidas de colocação de cada conta."
    : totalEstrelas + " de " + META_TOTAL + " estrelas conquistadas. Faltam " + (META_TOTAL - totalEstrelas) + ".";
}

function nomeDaConta(contaId) {
  const definicao = CONTAS_INICIAIS.find((conta) => conta.id === contaId);
  return definicao ? definicao.nome : contaId;
}

function desenharHistorico() {
  const alvo = elemento("historico");
  if (estado.partidas.length === 0) {
    alvo.innerHTML = '<p class="vazio">Nenhuma partida registrada ainda. A primeira vitória entra aqui.</p>';
    return;
  }

  const recentes = estado.partidas
    .map((partida, indice) => ({ partida: partida, indice: indice }))
    .slice(-30)
    .reverse();

  alvo.innerHTML = '<ul class="lista-historico">' + recentes.map((item) => {
    const partida = item.partida;
    const venceu = partida.resultado === "vitoria";
    const detalhes = [];
    detalhes.push(formatarData(partida.data));
    if (partida.oponente) detalhes.push("contra " + partida.oponente);
    detalhes.push(partida.abates + "/" + partida.mortes + "/" + partida.assistencias);
    if (typeof partida.nota === "number") {
      detalhes.push("nota " + String(partida.nota).replace(".", ","));
    }
    if (partida.desempenho && ROTULOS_DESEMPENHO[partida.desempenho]) {
      detalhes.push(ROTULOS_DESEMPENHO[partida.desempenho]);
    }
    if (partida.destaque && partida.destaque !== "nenhum" && ROTULOS_DESTAQUE[partida.destaque]) {
      detalhes.push(ROTULOS_DESTAQUE[partida.destaque]);
    }
    if (typeof partida.estrelasAoFinal === "number") {
      detalhes.push(partida.estrelasAoFinal + " estrelas ao final");
    }

    return (
      '<li class="item-historico">' +
        '<span class="sinal ' + (venceu ? "vitoria" : "derrota") + '" aria-hidden="true">' + (venceu ? "V" : "D") + "</span>" +
        '<div class="item-historico-corpo">' +
          '<p class="item-historico-titulo">' +
            escaparTexto(nomeDaConta(partida.contaId)) + " · " +
            escaparTexto(partida.heroi || "Herói não informado") + " — " +
            (venceu ? "Vitória" : "Derrota") +
          "</p>" +
          '<p class="item-historico-detalhes">' + escaparTexto(detalhes.filter(Boolean).join(" · ")) + "</p>" +
        "</div>" +
        '<button type="button" class="botao-apagar" data-apagar="' + item.indice + '">Apagar</button>' +
      "</li>"
    );
  }).join("") + "</ul>";

  alvo.querySelectorAll("[data-apagar]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const indice = Number(botao.getAttribute("data-apagar"));
      if (!window.confirm("Apagar esta partida? O efeito dela na conta será desfeito.")) return;
      estado.partidas.splice(indice, 1);
      salvarEstado();
      desenharTudo();
      mostrarMensagem("mensagem-formulario", "Partida apagada e efeito desfeito.");
    });
  });
}

function desenharRanking() {
  const alvo = elemento("ranking");
  const porHeroi = new Map();

  for (const partida of estado.partidas) {
    const heroi = (partida.heroi || "").trim();
    if (!heroi) continue;
    if (!porHeroi.has(heroi)) {
      porHeroi.set(heroi, { heroi: heroi, partidas: 0, vitorias: 0, abates: 0, mortes: 0, assistencias: 0 });
    }
    const registro = porHeroi.get(heroi);
    registro.partidas += 1;
    if (partida.resultado === "vitoria") registro.vitorias += 1;
    registro.abates += Number(partida.abates) || 0;
    registro.mortes += Number(partida.mortes) || 0;
    registro.assistencias += Number(partida.assistencias) || 0;
  }

  if (porHeroi.size === 0) {
    alvo.innerHTML = '<p class="vazio">Registre partidas com o herói usado para montar o ranking.</p>';
    return;
  }

  const linhas = Array.from(porHeroi.values())
    .sort((a, b) => b.partidas - a.partidas || b.vitorias - a.vitorias)
    .slice(0, 15)
    .map((registro) => {
      const aproveitamento = Math.round((registro.vitorias / registro.partidas) * 100) + "%";
      const media = ((registro.abates + registro.assistencias) / Math.max(1, registro.mortes)).toFixed(2).replace(".", ",");
      return (
        "<tr>" +
          "<td>" + escaparTexto(registro.heroi) + "</td>" +
          "<td>" + registro.partidas + "</td>" +
          "<td>" + registro.vitorias + "</td>" +
          "<td>" + aproveitamento + "</td>" +
          "<td>" + media + "</td>" +
        "</tr>"
      );
    }).join("");

  alvo.innerHTML =
    '<table class="tabela-ranking">' +
      "<thead><tr><th>Herói</th><th>Partidas</th><th>Vitórias</th><th>Aproveitamento</th><th>Média de abates e assistências por morte</th></tr></thead>" +
      "<tbody>" + linhas + "</tbody>" +
    "</table>";
}

function desenharTudo() {
  const contas = calcularContas();
  desenharPlacarGeral(contas);
  desenharContas(contas);
  desenharHistorico();
  desenharRanking();
}

/* ---------- Formulário ---------- */

const formulario = {
  contaId: estado.preferencias.ultimaConta,
  resultado: "",
  desempenho: "",
  destaque: "nenhum",
  abates: 0,
  mortes: 0,
  assistencias: 0
};

function marcarOpcoes(idGrupo, valor) {
  elemento(idGrupo).querySelectorAll(".botao-opcao").forEach((botao) => {
    botao.setAttribute("aria-pressed", String(botao.getAttribute("data-valor") === valor));
  });
}

function montarOpcoesContas() {
  const grupo = elemento("opcoes-contas");
  grupo.innerHTML = CONTAS_INICIAIS.map((conta) =>
    '<button type="button" class="botao-opcao" data-valor="' + conta.id + '" aria-pressed="false">' +
      escaparTexto(conta.nome) +
    "</button>"
  ).join("");
  grupo.querySelectorAll(".botao-opcao").forEach((botao) => {
    botao.addEventListener("click", () => {
      formulario.contaId = botao.getAttribute("data-valor");
      marcarOpcoes("opcoes-contas", formulario.contaId);
    });
  });
  marcarOpcoes("opcoes-contas", formulario.contaId);
}

function montarGrupoOpcoes(idGrupo, campo) {
  elemento(idGrupo).querySelectorAll(".botao-opcao").forEach((botao) => {
    botao.addEventListener("click", () => {
      formulario[campo] = botao.getAttribute("data-valor");
      marcarOpcoes(idGrupo, formulario[campo]);
    });
  });
}

function atualizarContadores() {
  elemento("valor-abates").textContent = String(formulario.abates);
  elemento("valor-mortes").textContent = String(formulario.mortes);
  elemento("valor-assistencias").textContent = String(formulario.assistencias);
}

function montarContadores() {
  document.querySelectorAll(".contador").forEach((contador) => {
    const campo = contador.getAttribute("data-campo");
    contador.querySelectorAll(".contador-botao").forEach((botao) => {
      botao.addEventListener("click", () => {
        const passo = botao.getAttribute("data-acao") === "aumentar" ? 1 : -1;
        formulario[campo] = Math.min(99, Math.max(0, formulario[campo] + passo));
        atualizarContadores();
      });
    });
  });
}

function montarListaHerois() {
  elemento("lista-herois").innerHTML = HEROIS
    .map((heroi) => '<option value="' + escaparTexto(heroi) + '"></option>')
    .join("");
}

function numeroOuNulo(valor) {
  if (valor === "" || valor === null || valor === undefined) return null;
  const numero = Number(String(valor).replace(",", "."));
  return Number.isFinite(numero) ? numero : null;
}

function registrarPartida(evento) {
  evento.preventDefault();

  if (!formulario.resultado) {
    mostrarMensagem("mensagem-formulario", "Escolha se foi vitória ou derrota antes de registrar.", true);
    return;
  }

  const heroi = elemento("heroi").value.trim();
  const nota = numeroOuNulo(elemento("nota").value);
  const estrelasAoFinal = numeroOuNulo(elemento("estrelas-final").value);

  const partida = {
    contaId: formulario.contaId,
    heroi: heroi,
    oponente: elemento("oponente").value.trim(),
    data: elemento("data").value || hojeIso(),
    resultado: formulario.resultado,
    abates: formulario.abates,
    mortes: formulario.mortes,
    assistencias: formulario.assistencias,
    nota: nota === null ? null : Math.min(10, Math.max(0, nota)),
    desempenho: formulario.desempenho,
    destaque: formulario.destaque,
    estrelasAoFinal: estrelasAoFinal === null ? null : Math.max(0, Math.round(estrelasAoFinal))
  };

  estado.partidas.push(partida);
  estado.preferencias.ultimaConta = partida.contaId;
  if (heroi) estado.preferencias.ultimoHeroi = heroi;
  salvarEstado();
  desenharTudo();

  mostrarMensagem(
    "mensagem-formulario",
    (partida.resultado === "vitoria" ? "Vitória" : "Derrota") +
      " registrada em " + nomeDaConta(partida.contaId) + ". Conta atualizada."
  );

  /* Prepara a próxima: mantém conta e herói, limpa o restante. */
  formulario.resultado = "";
  formulario.desempenho = "";
  formulario.destaque = "nenhum";
  formulario.abates = 0;
  formulario.mortes = 0;
  formulario.assistencias = 0;
  marcarOpcoes("opcoes-resultado", "");
  marcarOpcoes("opcoes-desempenho", "");
  marcarOpcoes("opcoes-destaque", "nenhum");
  atualizarContadores();
  elemento("oponente").value = "";
  elemento("nota").value = "";
  elemento("estrelas-final").value = "";
  elemento("data").value = hojeIso();
}

function repetirUltimaPartida() {
  const ultima = estado.partidas[estado.partidas.length - 1];
  if (!ultima) {
    mostrarMensagem("mensagem-formulario", "Ainda não há partida anterior para repetir.", true);
    return;
  }

  formulario.contaId = ultima.contaId;
  formulario.resultado = ultima.resultado;
  formulario.desempenho = ultima.desempenho || "";
  formulario.destaque = ultima.destaque || "nenhum";
  formulario.abates = Number(ultima.abates) || 0;
  formulario.mortes = Number(ultima.mortes) || 0;
  formulario.assistencias = Number(ultima.assistencias) || 0;

  marcarOpcoes("opcoes-contas", formulario.contaId);
  marcarOpcoes("opcoes-resultado", formulario.resultado);
  marcarOpcoes("opcoes-desempenho", formulario.desempenho);
  marcarOpcoes("opcoes-destaque", formulario.destaque);
  atualizarContadores();

  elemento("heroi").value = ultima.heroi || "";
  elemento("oponente").value = ultima.oponente || "";
  elemento("nota").value = typeof ultima.nota === "number" ? String(ultima.nota) : "";
  elemento("estrelas-final").value = typeof ultima.estrelasAoFinal === "number" ? String(ultima.estrelasAoFinal) : "";
  elemento("data").value = hojeIso();

  mostrarMensagem("mensagem-formulario", "Formulário preenchido com a última partida. Ajuste o que mudou e registre.");
  elemento("titulo-registrar").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Exportar, importar e zerar ---------- */

function exportarDados() {
  const conteudo = JSON.stringify({
    desafio: "Desafio Rush de Contas — Temporada 43",
    exportadoEm: new Date().toISOString(),
    partidas: estado.partidas,
    preferencias: estado.preferencias
  }, null, 2);

  const arquivo = new Blob([conteudo], { type: "application/json" });
  const endereco = URL.createObjectURL(arquivo);
  const ligacao = document.createElement("a");
  ligacao.href = endereco;
  ligacao.download = "desafio-rush-temporada-43.json";
  document.body.appendChild(ligacao);
  ligacao.click();
  ligacao.remove();
  URL.revokeObjectURL(endereco);
  mostrarMensagem("mensagem-dados", "Dados exportados. Guarde o arquivo em um lugar seguro.");
}

function importarDados(evento) {
  const arquivo = evento.target.files && evento.target.files[0];
  evento.target.value = "";
  if (!arquivo) return;

  const leitor = new FileReader();
  leitor.onload = () => {
    try {
      const dados = JSON.parse(String(leitor.result));
      const partidas = Array.isArray(dados) ? dados : dados.partidas;
      if (!Array.isArray(partidas) || !partidas.every(partidaValida)) {
        throw new Error("formato inválido");
      }
      if (!window.confirm("Importar " + partidas.length + " partidas? Os registros atuais deste aparelho serão substituídos.")) {
        return;
      }
      estado.partidas = partidas;
      if (dados.preferencias && typeof dados.preferencias === "object") {
        if (CONTAS_INICIAIS.some((conta) => conta.id === dados.preferencias.ultimaConta)) {
          estado.preferencias.ultimaConta = dados.preferencias.ultimaConta;
          formulario.contaId = dados.preferencias.ultimaConta;
          marcarOpcoes("opcoes-contas", formulario.contaId);
        }
        if (typeof dados.preferencias.ultimoHeroi === "string") {
          estado.preferencias.ultimoHeroi = dados.preferencias.ultimoHeroi;
          elemento("heroi").value = dados.preferencias.ultimoHeroi;
        }
      }
      salvarEstado();
      desenharTudo();
      mostrarMensagem("mensagem-dados", "Dados importados com sucesso: " + partidas.length + " partidas.");
    } catch (erro) {
      mostrarMensagem("mensagem-dados", "Não foi possível importar. Confira se o arquivo é a exportação deste site.", true);
    }
  };
  leitor.onerror = () => {
    mostrarMensagem("mensagem-dados", "Não foi possível ler o arquivo escolhido.", true);
  };
  leitor.readAsText(arquivo);
}

function zerarTemporada() {
  if (!window.confirm("Zerar a temporada? Todas as partidas registradas neste aparelho serão apagadas e as contas voltam ao início. Esta ação não pode ser desfeita.")) {
    return;
  }
  estado = estadoPadrao();
  formulario.contaId = estado.preferencias.ultimaConta;
  marcarOpcoes("opcoes-contas", formulario.contaId);
  elemento("heroi").value = "";
  salvarEstado();
  desenharTudo();
  mostrarMensagem("mensagem-dados", "Temporada zerada. As seis contas voltaram ao início da caminhada.");
}

/* ---------- Início ---------- */

function iniciar() {
  montarListaHerois();
  montarOpcoesContas();
  montarGrupoOpcoes("opcoes-resultado", "resultado");
  montarGrupoOpcoes("opcoes-desempenho", "desempenho");
  montarGrupoOpcoes("opcoes-destaque", "destaque");
  marcarOpcoes("opcoes-destaque", formulario.destaque);
  montarContadores();
  atualizarContadores();

  elemento("data").value = hojeIso();
  if (estado.preferencias.ultimoHeroi) {
    elemento("heroi").value = estado.preferencias.ultimoHeroi;
  }

  elemento("formulario-partida").addEventListener("submit", registrarPartida);
  elemento("botao-repetir").addEventListener("click", repetirUltimaPartida);
  elemento("botao-exportar").addEventListener("click", exportarDados);
  elemento("arquivo-importar").addEventListener("change", importarDados);
  elemento("botao-zerar").addEventListener("click", zerarTemporada);

  desenharTudo();
}

document.addEventListener("DOMContentLoaded", iniciar);
