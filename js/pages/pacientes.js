function pacientesPage() {
    return `
    <div class="page-container">

      <div class="header">
        <div>
          <h1>Pacientes</h1>
          <div class="subtitle">
            Gerencie o cadastro de pacientes da clínica.
          </div>
        </div>

        <button class="btn-primary" id="btn-novo-paciente">
          + Novo Paciente
        </button>
      </div>

      <div class="search-box">
        <input 
          type="text" 
          id="search-paciente"
          placeholder="Buscar paciente por nome..." 
        />
      </div>

      <div class="status-filters">
        <button class="btn-filter active" type="button" data-status-filter="Todos">Todos</button>
        <button class="btn-filter" type="button" data-status-filter="Ativo">Ativos</button>
        <button class="btn-filter" type="button" data-status-filter="Inativo">Inativos</button>
      </div>

      <div class="table-card" id="patients-table"></div>

    </div>
  `;
}

function initPacientes() {

    const tableContainer = document.getElementById("patients-table");
    const btnNovo = document.getElementById("btn-novo-paciente");
    const searchInput = document.getElementById("search-paciente");
    const statusFilters = document.querySelectorAll(".btn-filter[data-status-filter]");
    let statusSelecionado = "Todos";

    // 🔹 MOCK (depois isso vem do backend)
    let pacientes = [
        {
            nome: "João Silva",
            data: "2015-03-12",
            responsavel: "Maria Silva",
            convenio: "Unimed",
            status: "Ativo"
        },
        {
            nome: "Ana Souza",
            data: "2018-11-08",
            responsavel: "Carlos Souza",
            convenio: "Particular",
            status: "Ativo"
        }
    ];
    let nextId = 1;
    pacientes = pacientes.map(paciente => ({
        ...paciente,
        id: nextId++
    }));

    // 🔁 Função central de renderização
    function renderList(lista) {
        tableContainer.innerHTML = renderPatientsTable(lista);
    }

    function getPacientesFiltrados() {
        const termo = searchInput.value.toLowerCase().trim();
        return pacientes.filter(p => {
            const bateNome = !termo || p.nome.toLowerCase().includes(termo);
            const bateStatus = statusSelecionado === "Todos" || p.status === statusSelecionado;
            return bateNome && bateStatus;
        });
    }

    function renderComFiltroAtual() {
        renderList(getPacientesFiltrados());
    }

    function abrirModalPaciente({
        titulo,
        textoBotaoSalvar,
        pacienteInicial = {},
        mostrarStatus = false,
        onSave
    }) {
        document.body.insertAdjacentHTML("beforeend", renderPacienteModal({
            titulo,
            textoBotaoSalvar,
            mostrarStatus
        }));

        const modal = document.getElementById("paciente-modal");
        const btnCancelar = document.getElementById("cancelar-modal");
        const btnSalvar = document.getElementById("salvar-paciente");
        const inputNome = document.getElementById("paciente-nome");
        const inputData = document.getElementById("paciente-data");
        const inputResponsavel = document.getElementById("paciente-responsavel");
        const inputConvenio = document.getElementById("paciente-convenio");
        const inputStatus = document.getElementById("paciente-status");

        inputNome.value = pacienteInicial.nome || "";
        inputData.value = pacienteInicial.data || "";
        inputResponsavel.value = pacienteInicial.responsavel || "";
        inputConvenio.value = pacienteInicial.convenio || "";
        if (inputStatus) {
            inputStatus.value = pacienteInicial.status || "Ativo";
        }

        btnCancelar.addEventListener("click", () => {
            modal.remove();
        });

        btnSalvar.addEventListener("click", () => {
            const nome = inputNome.value.trim();
            const data = inputData.value;
            const responsavel = inputResponsavel.value.trim();
            const convenio = inputConvenio.value.trim();
            const status = inputStatus ? inputStatus.value : "Ativo";

            if (!nome) {
                alert("Nome é obrigatório.");
                return;
            }

            onSave({
                nome,
                data,
                responsavel,
                convenio,
                status
            });

            renderComFiltroAtual();
            modal.remove();
        });
    }

    // Render inicial
    renderComFiltroAtual();

    // 🔎 BUSCA POR NOME
    searchInput.addEventListener("input", () => {
        renderComFiltroAtual();
    });

    statusFilters.forEach(btn => {
        btn.addEventListener("click", () => {
            statusSelecionado = btn.dataset.statusFilter;
            statusFilters.forEach(item => item.classList.remove("active"));
            btn.classList.add("active");
            renderComFiltroAtual();
        });
    });

    // ➕ ABRIR MODAL
    btnNovo.addEventListener("click", () => {
        abrirModalPaciente({
            titulo: "Novo Paciente",
            textoBotaoSalvar: "Salvar",
            onSave: dados => {
                pacientes.push({
                    id: nextId++,
                    ...dados,
                    status: "Ativo"
                });
            }
        });
    });

    tableContainer.addEventListener("click", e => {
        const btnEditar = e.target.closest(".btn-action[data-id]");
        if (!btnEditar) {
            return;
        }

        const pacienteId = Number(btnEditar.dataset.id);
        const paciente = pacientes.find(p => p.id === pacienteId);
        if (!paciente) {
            return;
        }

        abrirModalPaciente({
            titulo: "Editar Paciente",
            textoBotaoSalvar: "Salvar Alterações",
            pacienteInicial: paciente,
            mostrarStatus: true,
            onSave: dados => {
                Object.assign(paciente, dados);
            }
        });
    });
}
