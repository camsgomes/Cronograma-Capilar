import { ItemCronograma } from "../types/ItemInterface";

export class Cronograma {
  private lista: Record<string, string[]> = {};

  private mesInput: HTMLInputElement;
  private diaTratamentoInput: HTMLInputElement;
  private listaDiv: HTMLDivElement;
  private adicionarBtn: HTMLButtonElement;

  constructor() {
    this.mesInput = document.getElementById("mes") as HTMLInputElement;
    this.diaTratamentoInput = document.getElementById("diaTratamento") as HTMLInputElement;
    this.listaDiv = document.getElementById("lista") as HTMLDivElement;
    this.adicionarBtn = document.getElementById("adicionar") as HTMLButtonElement;

    this.adicionarBtn.addEventListener("click", () => this.adicionarItem());
    this.diaTratamentoInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.adicionarItem();
    });
  }

  private adicionarItem() {
    const mes = this.mesInput.value.trim();
    const descricao = this.diaTratamentoInput.value.trim();

    if (!mes || !descricao) {
      alert("Preencha os dois campos!");
      return;
    }

    // Se o mês não existe, inicializa o array
    if (!this.lista[mes]) {
      this.lista[mes] = [];
    }

    // Adiciona o dia/tratamento ao array do mês
    this.lista[mes].push(descricao);

    this.mesInput.value = "";
    this.diaTratamentoInput.value = "";

    this.renderizarLista();
  }

  private renderizarLista() {
    this.listaDiv.innerHTML = "";

    // Ordena os meses para manter uma visualização organizada
    const mesesOrdenados = Object.keys(this.lista);

    mesesOrdenados.forEach((mes) => {
      const blocoMes = document.createElement("div");
      blocoMes.classList.add("bloco-mes");

      const tituloMes = document.createElement("h2");
      tituloMes.textContent = mes;
      tituloMes.classList.add("titulo-mes");
      blocoMes.appendChild(tituloMes);

      // Renderiza todos os dias do mês
      this.lista[mes].forEach((descricao, index) => {
        const item = document.createElement("div");
        item.classList.add("item");

        item.innerHTML = `
          <span>${descricao}</span>
          <button data-mes="${mes}" data-index="${index}" class="remover">❌</button>
        `;

        blocoMes.appendChild(item);
      });

      this.listaDiv.appendChild(blocoMes);
    });

    this.configurarRemocoes();
  }

  private configurarRemocoes() {
    const botoes = document.querySelectorAll(".remover");
    botoes.forEach((botao) => {
      botao.replaceWith(botao.cloneNode(true));
    });

    const novosBotoes = document.querySelectorAll(".remover");
    novosBotoes.forEach((botao) =>
      botao.addEventListener("click", (e) => this.removerItem(e))
    );
  }

  private removerItem(e: Event) {
    const botao = e.target as HTMLButtonElement;
    const mes = botao.dataset.mes!;
    const index = Number(botao.dataset.index);

    this.lista[mes].splice(index, 1);
    if (this.lista[mes].length === 0) delete this.lista[mes];

    this.renderizarLista();
  }
}
