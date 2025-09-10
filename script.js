document.addEventListener("DOMContentLoaded", () => {
  const botao = document.querySelector(".responder");
  const setaBaixo = document.querySelector(".seta-baixo");
  const setaCima = document.querySelector(".seta-cima");
  const botaoComecar = document.querySelector(".comecar");

  if (botaoComecar) {
    botaoComecar.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = "pagina-2.html";
    });
  }

  // Ordem das páginas do fluxo
  const paginas = [
    "index.html",
    "pagina-2.html",
    "pagina-3.html",
    "pagina-4.html",
    "pagina-5.html",
    "pagina-6.html",
    "pagina-7.html",
    "pagina-8.html",
    "pagina-9.html",
    "pagina-10.html"
  ];

  // Descobre o arquivo atual
  const path = window.location.pathname;
  let paginaAtual = path.substring(path.lastIndexOf("/") + 1);
  if (!paginaAtual) paginaAtual = "index.html";
  const indiceAtual = paginas.indexOf(paginaAtual);

  // Mostrar erro acima do botão
  function mostrarErro(msg) {
    let erro = document.querySelector(".mensagem-erro");
    const ref = botao || setaBaixo; // referência
    if (!erro) {
      erro = document.createElement("p");
      erro.classList.add("mensagem-erro");
      if (ref) ref.insertAdjacentElement("beforebegin", erro);
    }
    erro.textContent = msg;
    erro.classList.add("ativo");
  }

  function limparErro() {
    const erro = document.querySelector(".mensagem-erro");
    if (erro) erro.remove();
  }

  // Função para avançar
  function avancar() {
    let podeAvancar = false;
    let respostaAtual = "";

    // Carregar respostas já salvas
    let respostas = JSON.parse(localStorage.getItem("respostas")) || {};

    // Se já tem resposta salva para esta página, pode avançar direto
    if (respostas[paginaAtual]) {
      podeAvancar = true;
    } else if (paginaAtual === "index.html") {
      podeAvancar = true;
      limparErro();
    } else {
      // Radios
      const radios = document.querySelectorAll('input[type="radio"][name]');
      if (radios.length > 0) {
        const selecionado = document.querySelector('input[type="radio"][name]:checked');
        if (!selecionado) {
          mostrarErro("Você precisa selecionar uma opção antes de continuar!");
        } else {
          respostaAtual = selecionado.value;
          podeAvancar = true;
          limparErro();
        }
      } else {
        // Textos / tel / textarea
        const campo = document.querySelector('input[type="text"], input[type="tel"], textarea');
        if (!campo || !campo.value.trim()) {
          mostrarErro("Por favor, preencha a resposta antes de continuar!");
        } else {
          respostaAtual = campo.value.trim();
          podeAvancar = true;
          limparErro();
        }
      }
    }

    if (podeAvancar) {
      // Se acabou de responder, salva no localStorage
      if (respostaAtual) {
        switch (paginaAtual) {
          case "pagina-2.html":
            respostas["Como conheceu a Haus Lab?"] = respostaAtual;
            break;
          case "pagina-3.html":
            respostas["Nome"] = respostaAtual;
            break;
          case "pagina-4.html":
            respostas["Telefone"] = respostaAtual;
            break;
          case "pagina-5.html":
            respostas["Instagram/Site"] = respostaAtual;
            break;
          case "pagina-6.html":
            respostas["Momento da empresa"] = respostaAtual;
            break;
          case "pagina-7.html":
            respostas["Porte da empresa"] = respostaAtual;
            break;
          case "pagina-8.html":
            respostas["Colaboradores"] = respostaAtual;
            break;
          case "pagina-9.html":
            respostas["Marca registrada no INPI?"] = respostaAtual;
            break;
          case "pagina-10.html":
            respostas["Proposta da marca"] = respostaAtual;
            break;
        }
        localStorage.setItem("respostas", JSON.stringify(respostas));
      }

      // Última página → envia
      if (indiceAtual === paginas.length - 1) {
        const respostasFinais = JSON.parse(localStorage.getItem("respostas")) || {};

        const formData = new FormData();
        for (let chave in respostasFinais) {
          formData.append(chave, respostasFinais[chave]);
        }

        fetch("https://formspree.io/f/mblaqgrk", {
          method: "POST",
          body: formData,
          headers: { "Accept": "application/json" }
        })
          .then(r => {
            if (r.ok) {
              localStorage.removeItem("respostas");
              window.location.href = "obrigado.html";
            } else {
              mostrarErro("Ocorreu um erro ao enviar suas respostas. Tente novamente.");
            }
          })
          .catch(err => {
            mostrarErro("Erro de conexão: " + err.message);
          });

      } else {
        if (indiceAtual >= 0 && indiceAtual < paginas.length - 1) {
          window.location.href = paginas[indiceAtual + 1];
        }
      }
    }
  }

  function voltar() {
    if (indiceAtual > 0) {
      window.location.href = paginas[indiceAtual - 1];
    }
  }

  // Eventos
  if (botao) botao.addEventListener("click", (e) => { e.preventDefault(); avancar(); });
  if (setaBaixo) setaBaixo.addEventListener("click", (e) => { e.preventDefault(); avancar(); });
  if (setaCima) setaCima.addEventListener("click", (e) => { e.preventDefault(); voltar(); });

  // --- Telefone ---
  const telInputElement = document.querySelector("#telefone");
  if (telInputElement && window.intlTelInput) {
    window.intlTelInput(telInputElement, {
      initialCountry: "br",
      preferredCountries: ["br", "us", "pt"],
      separateDialCode: true,
      utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.19/js/utils.js"
    });
  }
});

document.getElementById('telefone').addEventListener('input', function(e) {
    this.value = this.value.replace(/\D/g, '');
});