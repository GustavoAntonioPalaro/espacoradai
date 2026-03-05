import { renderPacienteModal } from "../../shared/components/pacienteModal.js";
import { renderPatientsTable } from "../../shared/components/patientsTable.js";

export function createPacientesPage({ pacientesRepository }) {
  function render() {
    return `
      <div class="page-container">
        <div class="header">
          <div>
            <h1>Pacientes</h1>
            <div class="subtitle">Gerencie o cadastro de pacientes da clinica.</div>
          </div>

          <button class="btn-primary" id="btn-novo-paciente">+ Novo Paciente</button>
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

  async function init() {
    const tableContainer = document.getElementById("patients-table");
    const btnNovo = document.getElementById("btn-novo-paciente");
    const searchInput = document.getElementById("search-paciente");
    const statusFilters = document.querySelectorAll(".btn-filter[data-status-filter]");

    let statusSelecionado = "Todos";
    let pacientes = await pacientesRepository.getAll();

    function getPacientesFiltrados() {
      const termo = searchInput.value.toLowerCase().trim();
      return pacientes.filter(paciente => {
        const bateNome = !termo || paciente.nome.toLowerCase().includes(termo);
        const bateStatus = statusSelecionado === "Todos" || paciente.status === statusSelecionado;
        return bateNome && bateStatus;
      });
    }

    function renderTabelaAtual() {
      tableContainer.innerHTML = renderPatientsTable(getPacientesFiltrados());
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

      btnSalvar.addEventListener("click", async () => {
        const nome = inputNome.value.trim();
        const data = inputData.value;
        const responsavel = inputResponsavel.value.trim();
        const convenio = inputConvenio.value.trim();
        const status = inputStatus ? inputStatus.value : "Ativo";

        if (!nome) {
          alert("Nome e obrigatorio.");
          return;
        }

        await onSave({ nome, data, responsavel, convenio, status });
        pacientes = await pacientesRepository.getAll();
        renderTabelaAtual();
        modal.remove();
      });
    }

    renderTabelaAtual();

    searchInput.addEventListener("input", renderTabelaAtual);

    statusFilters.forEach(btn => {
      btn.addEventListener("click", () => {
        statusSelecionado = btn.dataset.statusFilter;
        statusFilters.forEach(item => item.classList.remove("active"));
        btn.classList.add("active");
        renderTabelaAtual();
      });
    });

    btnNovo.addEventListener("click", () => {
      abrirModalPaciente({
        titulo: "Novo Paciente",
        textoBotaoSalvar: "Salvar",
        onSave: dados => pacientesRepository.create(dados)
      });
    });

    tableContainer.addEventListener("click", event => {
      const btnEditar = event.target.closest(".btn-action[data-id]");
      if (!btnEditar) {
        return;
      }

      const pacienteId = Number(btnEditar.dataset.id);
      const paciente = pacientes.find(item => item.id === pacienteId);
      if (!paciente) {
        return;
      }

      abrirModalPaciente({
        titulo: "Editar Paciente",
        textoBotaoSalvar: "Salvar Alteracoes",
        pacienteInicial: paciente,
        mostrarStatus: true,
        onSave: dados => pacientesRepository.updateById(pacienteId, dados)
      });
    });
  }

  return {
    render,
    init
  };
}
