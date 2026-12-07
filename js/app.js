const DADOS_CATALOGO = [
  { id: 1, nome: "Feijão de corda", categoria: "Alimentos", preco: 8.50, imagem: "img/img3.jpg" },
  { id: 2, nome: "Arroz branco", categoria: "Alimentos", preco: 5.80, imagem: "img/img4.jpg" },
  { id: 3, nome: "Coca-Cola", categoria: "Bebidas", preco: 5.00, imagem: "img/img5.jpg" },
  { id: 4, nome: "Tampico", categoria: "Bebidas", preco: 9.00, imagem: "img/img6.jpg" },
  { id: 5, nome: "Leite em caixa", categoria: "Bebidas", preco: 7.80, imagem: "img/img7.jpg" },
  { id: 6, nome: "Palha de aço", categoria: "Produtos de limpeza", preco: 2.80, imagem: "img/img8.jpg" },
  { id: 7, nome: "Lava-louças", categoria: "Produtos de limpeza", preco: 2.70, imagem: "img/img9.jpg" },
  { id: 8, nome: "Aromatizante", categoria: "Produtos de limpeza", preco: 12.00, imagem: "img/img10.jpg" }
];

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const elementos = document.querySelectorAll(".reveal");
  if (!elementos.length) return;

  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elementos.forEach((el) => observer.observe(el));
});

function catalogoApp() {
  const STORAGE_KEY = "mercantil_nsa_interesses_v1";
  let interessesSalvos = [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) interessesSalvos = JSON.parse(raw);
  } catch (_) {
    interessesSalvos = [];
  }

  return {
    categorias: ["Todos", "Alimentos", "Bebidas", "Produtos de limpeza"],
    categoriaAtiva: "Todos",
    busca: "",
    produtos: DADOS_CATALOGO,
    interesses: interessesSalvos,
    ultimoAdicionadoId: null,
    resumoFinalizado: null,

    get produtosFiltrados() {
      const termo = this.busca.trim().toLowerCase();
      return this.produtos.filter((item) => {
        const bateCategoria =
          this.categoriaAtiva === "Todos" || item.categoria === this.categoriaAtiva;
        const bateBusca = !termo || item.nome.toLowerCase().includes(termo);
        return bateCategoria && bateBusca;
      });
    },

    get totalInteresse() {
      return this.interesses.reduce((acc, item) => acc + item.preco, 0);
    },

    salvarInteresses() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.interesses));
      } catch (_) {}
    },

    adicionarInteresse(produto) {
      this.interesses.push({
        uid: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco
      });
      this.salvarInteresses();

      this.ultimoAdicionadoId = produto.id;
      setTimeout(() => {
        if (this.ultimoAdicionadoId === produto.id) {
          this.ultimoAdicionadoId = null;
        }
      }, 900);
    },

    removerInteresse(uid) {
      this.interesses = this.interesses.filter((item) => item.uid !== uid);
      this.salvarInteresses();
    },

    limparInteresses() {
      this.interesses = [];
      this.salvarInteresses();
    },

    finalizarInteresse() {
      if (this.interesses.length === 0) return;

      this.resumoFinalizado = {
        codigo: "INT-" + String(Date.now()).slice(-6),
        quantidade: this.interesses.length,
        total: this.totalInteresse,
        itens: this.interesses.map((item) => ({
          nome: item.nome,
          preco: item.preco
        }))
      };

      this.limparInteresses();
    },

    fecharAgradecimento() {
      this.resumoFinalizado = null;
    },

    limparFiltros() {
      this.categoriaAtiva = "Todos";
      this.busca = "";
    },

    formatarMoeda
  };
}

function contatoApp() {
  return {
    form: {
      nome: "",
      email: "",
      telefone: "",
      tipo: "",
      mensagem: ""
    },
    erros: {},
    enviado: null,

    validar() {
      const novosErros = {};
      const nome = this.form.nome.trim();
      const email = this.form.email.trim();
      const telefoneLimpo = this.form.telefone.replace(/\D/g, "");
      const tipo = this.form.tipo;
      const mensagem = this.form.mensagem.trim();

      if (nome.length < 3) {
        novosErros.nome = "Informe um nome com pelo menos 3 caracteres.";
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        novosErros.email = "Digite um e-mail válido (ex.: cliente@dominio.com).";
      }

      if (telefoneLimpo.length !== 10 && telefoneLimpo.length !== 11) {
        novosErros.telefone = "Informe DDD + número com 10 ou 11 dígitos (apenas números).";
      }

      if (!tipo) {
        novosErros.tipo = "Selecione se é uma encomenda ou sugestão.";
      }

      if (mensagem.length < 20) {
        novosErros.mensagem = "Escreva pelo menos 20 caracteres para detalhar seu contato.";
      }

      this.erros = novosErros;
      return Object.keys(novosErros).length === 0;
    },

    enviarFormulario() {
      this.enviado = null;
      if (!this.validar()) return;

      const primeiroNome = this.form.nome.trim().split(/\s+/)[0];
      const tipoLabel = this.form.tipo === "encomenda" ? "Encomenda" : "Sugestão";

      this.enviado = {
        primeiroNome,
        tipoLabel,
        protocolo: "MSA-" + String(Date.now()).slice(-6)
      };

      this.form = {
        nome: "",
        email: "",
        telefone: "",
        tipo: "",
        mensagem: ""
      };
      this.erros = {};
    }
  };
}