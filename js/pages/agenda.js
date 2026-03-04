function agendaPage() {
    return `
    <div class="page-container">

      <div class="header">
        <div>
          <h1>Agenda</h1>
          <div class="subtitle">
            Gerencie os agendamentos e consultas.
          </div>
        </div>
        <button class="btn-primary" id="btn-nova-consulta">
          + Nova Consulta
        </button>
      </div>

      <div class="agenda-grid">

        ${renderCalendarComponent()}

        <div class="consultas-card">
          <h3 id="consultas-dia-titulo">Consultas do Dia</h3>
          <div class="empty-state" id="consulta-info">
            <div class="empty-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13H4V6a1 1 0 011-1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <p>Selecione um dia.</p>
          </div>
        </div>

      </div>
    </div>
  `;
}

function initAgenda() {
    const STORAGE_KEY = "espacoradai_consultas_v1";
    const consultaInfo = document.getElementById("consulta-info");
    const consultasDiaTitulo = document.getElementById("consultas-dia-titulo");
    const btnNovaConsulta = document.getElementById("btn-nova-consulta");

    let consultas = [];
    let diaSelecionado = null;

    function carregarConsultas() {
        try {
            const salvo = localStorage.getItem(STORAGE_KEY);
            consultas = salvo ? JSON.parse(salvo) : [];
        } catch (error) {
            consultas = [];
        }
    }

    function salvarConsultas() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(consultas));
    }

    function formatarDataChave(day, month, year) {
        const d = String(day).padStart(2, "0");
        const m = String(month + 1).padStart(2, "0");
        return `${year}-${m}-${d}`;
    }

    function formatarDataBr(dataChave) {
        const [year, month, day] = dataChave.split("-");
        return `${day}/${month}/${year}`;
    }

    function consultasDoDia(dataChave) {
        return consultas
            .filter(c => c.data === dataChave)
            .sort((a, b) => a.horario.localeCompare(b.horario));
    }

    function renderConsultasDia() {
        if (!diaSelecionado) {
            consultasDiaTitulo.textContent = "Consultas do Dia";
            consultaInfo.innerHTML = `
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13H4V6a1 1 0 011-1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <p>Selecione um dia.</p>
            `;
            return;
        }

        const lista = consultasDoDia(diaSelecionado);
        consultasDiaTitulo.textContent = `Consultas - ${formatarDataBr(diaSelecionado)}`;

        if (lista.length === 0) {
            consultaInfo.innerHTML = `
              <div class="empty-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 011 1v13H4V6a1 1 0 011-1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <p>Nenhuma consulta cadastrada para este dia.</p>
              <small>Clique em "Nova Consulta" para adicionar.</small>
            `;
            return;
        }

        consultaInfo.innerHTML = `
          <div class="consultas-list">
            ${lista.map(item => `
              <div class="consulta-item" data-id="${item.id}">
                <div class="consulta-main">
                  <span class="consulta-time">${item.horario}</span>
                  <span class="consulta-paciente">${item.paciente}</span>
                </div>
                <div class="consulta-actions">
                  <button class="btn-consulta-action" type="button" data-action="editar" data-id="${item.id}">Editar</button>
                  <button class="btn-consulta-action danger" type="button" data-action="deletar" data-id="${item.id}">Excluir</button>
                </div>
              </div>
            `).join("")}
          </div>
        `;
    }

    function abrirModalConsulta(consultaEdicao = null) {
        if (!diaSelecionado) {
            alert("Selecione um dia no calendário antes de adicionar a consulta.");
            return;
        }

        const emEdicao = Boolean(consultaEdicao && consultaEdicao.id != null);
        const tituloModal = emEdicao ? "Editar Consulta" : "Nova Consulta";
        const textoBotao = emEdicao ? "Salvar Alterações" : "Salvar";

        document.body.insertAdjacentHTML("beforeend", `
          <div class="modal-overlay" id="consulta-modal">
            <div class="modal">
              <h2>${tituloModal}</h2>

              <div class="form-group">
                <label>Paciente</label>
                <input type="text" id="consulta-paciente-nome" placeholder="Nome do paciente">
              </div>

              <div class="form-group">
                <label>Horário</label>
                <input type="time" id="consulta-horario">
              </div>

              <div class="form-actions">
                <button class="btn-secondary" id="cancelar-consulta-modal">Cancelar</button>
                <button class="btn-primary" id="salvar-consulta-modal">${textoBotao}</button>
              </div>
            </div>
          </div>
        `);

        const modal = document.getElementById("consulta-modal");
        const btnCancelar = document.getElementById("cancelar-consulta-modal");
        const btnSalvar = document.getElementById("salvar-consulta-modal");
        const inputNome = document.getElementById("consulta-paciente-nome");
        const inputHorario = document.getElementById("consulta-horario");

        if (consultaEdicao) {
            inputNome.value = consultaEdicao.paciente || "";
            inputHorario.value = consultaEdicao.horario || "";
        }

        btnCancelar.addEventListener("click", () => modal.remove());

        btnSalvar.addEventListener("click", () => {
            const paciente = inputNome.value.trim();
            const horario = inputHorario.value;

            if (!paciente || !horario) {
                alert("Preencha o nome do paciente e o horário.");
                return;
            }

            if (emEdicao) {
                const consultaExistente = consultas.find(c => c.id === consultaEdicao.id);
                if (!consultaExistente) {
                    alert("Consulta não encontrada.");
                    return;
                }

                consultaExistente.paciente = paciente;
                consultaExistente.horario = horario;
            } else {
                consultas.push({
                    id: Date.now(),
                    data: diaSelecionado,
                    paciente,
                    horario
                });
            }

            salvarConsultas();
            calendarApi.refresh();
            renderConsultasDia();
            modal.remove();
        });
    }

    carregarConsultas();

    const calendarApi = initCalendar((day, month, year) => {
        diaSelecionado = formatarDataChave(day, month, year);
        renderConsultasDia();
    }, (day, month, year) => {
        const dataChave = formatarDataChave(day, month, year);
        return consultas.some(c => c.data === dataChave);
    });

    btnNovaConsulta.addEventListener("click", () => abrirModalConsulta());

    consultaInfo.addEventListener("click", e => {
        const btnAcao = e.target.closest(".btn-consulta-action[data-action][data-id]");
        if (!btnAcao) {
            return;
        }

        const consultaId = Number(btnAcao.dataset.id);
        const acao = btnAcao.dataset.action;
        const consulta = consultas.find(c => c.id === consultaId);

        if (!consulta) {
            return;
        }

        if (acao === "editar") {
            abrirModalConsulta(consulta);
            return;
        }

        if (acao === "deletar") {
            const confirmar = window.confirm(`Deseja excluir a consulta de ${consulta.paciente} às ${consulta.horario}?`);
            if (!confirmar) {
                return;
            }

            consultas = consultas.filter(c => c.id !== consultaId);
            salvarConsultas();
            calendarApi.refresh();
            renderConsultasDia();
        }
    });

    renderConsultasDia();

}
