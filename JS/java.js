 // ===== Dados iniciais =====
    let frutas = JSON.parse(localStorage.getItem('frutas')) || [
      { nome:"Maçã", estoque:120, imagem:"https://cdn-icons-png.flaticon.com/512/415/415682.png" },
      { nome:"Banana", estoque:200, imagem:"https://cdn-icons-png.flaticon.com/512/2909/2909763.png" },
      { nome:"Laranja", estoque:150, imagem:"https://cdn-icons-png.flaticon.com/512/415/415733.png" }
    ];
    let editIndex = null;

    const grid = document.getElementById("fruitGrid");
    const searchInput = document.getElementById("searchInput");
    const formContainer = document.getElementById("formContainer");
    const nomeInput = document.getElementById("nomeFruta");
    const estoqueInput = document.getElementById("estoqueFruta");
    const imagemInput = document.getElementById("imagemFruta");

    // ===== Funções de Utilidade =====
    function salvarLocalStorage() {
      localStorage.setItem('frutas', JSON.stringify(frutas));
    }

    function renderFrutas(filtro = "") {
      grid.innerHTML = "";
      frutas
        .filter(f => f.nome.toLowerCase().includes(filtro.toLowerCase()))
        .forEach((fruta, index) => {
          const card = document.createElement("div");
          card.classList.add("card");
          card.innerHTML = `
            <img src="${fruta.imagem}" alt="${fruta.nome}">
            <div class="card-info">
              <h3>${fruta.nome}</h3>
              <p class="stock">Estoque: <strong>${fruta.estoque}</strong> unidades</p>
              
              <div class="stock-control">
                <button class="btn-inc" onclick="alterarEstoque(${index}, 1)">+</button>
                <button class="btn-dec" onclick="alterarEstoque(${index}, -1)">-</button>
              </div>


              <div class="buttons">
                <button class="btn-edit" onclick="editarFruta(${index})">Editar</button>
                <button class="btn-delete" onclick="excluirFruta(${index})">Excluir</button>
              </div>
            </div>
          `;
          grid.appendChild(card);
        });
    }

    function alterarEstoque(index, delta) {
      frutas[index].estoque = Math.max(0, parseInt(frutas[index].estoque) + delta);
      salvarLocalStorage();
      renderFrutas(searchInput.value);
    }

    function toggleForm() {
      formContainer.style.display = formContainer.style.display === "block" ? "none" : "block";
      if (formContainer.style.display === "block") limparFormulario();
      editIndex = null;
    }

    function salvarFruta() {
      const nome = nomeInput.value.trim();
      const estoque = parseInt(estoqueInput.value);
      const imagemFile = imagemInput.files[0];

      if (!nome || isNaN(estoque) || (editIndex === null && !imagemFile)) {
        alert("Preencha os campos obrigatórios!");
        return;
      }

      const processaImagem = (img) => {
        if (editIndex === null) {
          frutas.push({ nome, estoque, imagem: img });
        } else {
          frutas[editIndex].nome = nome;
          frutas[editIndex].estoque = estoque;
          if (img) frutas[editIndex].imagem = img;
        }
        salvarLocalStorage();
        renderFrutas();
        limparFormulario();
        formContainer.style.display = "none";
      };

      if (imagemFile) {
        const reader = new FileReader();
        reader.onload = e => processaImagem(e.target.result);
        reader.readAsDataURL(imagemFile);
      } else {
        processaImagem(null);
      }
    }

    function editarFruta(index) {
      editIndex = index;
      nomeInput.value = frutas[index].nome;
      estoqueInput.value = frutas[index].estoque;
      imagemInput.value = "";
      formContainer.style.display = "block";
    }

    function excluirFruta(index) {
      if (confirm("Deseja realmente excluir esta fruta?")) {
        frutas.splice(index, 1);
        salvarLocalStorage();
        renderFrutas(searchInput.value);
      }
    }

    function limparFormulario() {
      nomeInput.value = "";
      estoqueInput.value = "";
      imagemInput.value = "";
    }

    function ordenarNome(tipo) {
    frutas.sort((a, b) => {
        if (a.nome.toLowerCase() < b.nome.toLowerCase()) return tipo === 'asc' ? -1 : 1;
        if (a.nome.toLowerCase() > b.nome.toLowerCase()) return tipo === 'asc' ? 1 : -1;
        return 0;
    });
    renderFrutas(searchInput.value);
    }

    function ordenarEstoque(tipo) {
        frutas.sort((a, b) => tipo === 'asc' ? a.estoque - b.estoque : b.estoque - a.estoque);
        renderFrutas(searchInput.value);
    }


    // ===== Eventos =====
    searchInput.addEventListener("input", (e) => renderFrutas(e.target.value));

    // ===== Inicialização =====
    renderFrutas();