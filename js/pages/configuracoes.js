function configuracoesPage() {
    return `
  <div class="page-container config-page">
    <div class="config-header">
      <h1>Configurações</h1>
      <div class="subtitle">Gerencie as configurações gerais do sistema.</div>
    </div>

    <div class="config-card">
      <div class="config-card-title">
        <span class="config-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M4 20V7a1 1 0 011-1h14a1 1 0 011 1v13M9 20v-4h6v4M9 10h2m4 0h-2M9 13h2m4 0h-2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <div>
          <h3>Dados da Clínica</h3>
          <small>Nome, endereço, telefone e informações da clínica.</small>
        </div>
      </div>
      <div class="config-grid">
        <div class="form-group"><label>Nome da Clínica</label><input id="cfg-clinica-nome" type="text" placeholder="--"></div>
        <div class="form-group"><label>CNPJ</label><input id="cfg-clinica-cnpj" type="text" placeholder="--"></div>
        <div class="form-group"><label>Endereço</label><input id="cfg-clinica-endereco" type="text" placeholder="--"></div>
        <div class="form-group"><label>Telefone</label><input id="cfg-clinica-telefone" type="text" placeholder="--"></div>
        <div class="form-group"><label>Email</label><input id="cfg-clinica-email" type="email" placeholder="--"></div>
      </div>
    </div>

    <div class="config-card">
      <div class="config-card-title">
        <span class="config-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 11a4 4 0 100-8 4 4 0 000 8zM5 20a7 7 0 0114 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        </span>
        <div>
          <h3>Profissionais</h3>
          <small>Cadastro de profissionais e especialidades.</small>
        </div>
      </div>
      <div class="config-grid">
        <div class="form-group"><label>Nome</label><input id="cfg-profissional-nome" type="text" placeholder="--"></div>
        <div class="form-group"><label>CRP/CREFITO</label><input id="cfg-profissional-registro" type="text" placeholder="--"></div>
        <div class="form-group"><label>Especialidade</label><input id="cfg-profissional-especialidade" type="text" placeholder="--"></div>
        <div class="form-group"><label>Horários</label><input id="cfg-profissional-horarios" type="text" placeholder="--"></div>
      </div>
    </div>

    <div class="config-card">
      <div class="config-card-title">
        <span class="config-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M7 10a5 5 0 0110 0v4l1.5 2H5.5L7 14v-4zM10.5 18a1.5 1.5 0 003 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <div>
          <h3>Notificações</h3>
          <small>Configurações de lembretes e avisos para pais.</small>
        </div>
      </div>
      <div class="config-grid">
        <div class="form-group"><label>Lembrete de Consulta</label><input id="cfg-notif-lembrete" type="text" placeholder="--"></div>
        <div class="form-group"><label>Aviso de Cancelamento</label><input id="cfg-notif-cancelamento" type="text" placeholder="--"></div>
        <div class="form-group"><label>Mensagens Automáticas</label><input id="cfg-notif-mensagens" type="text" placeholder="--"></div>
      </div>
    </div>

    <div class="config-card">
      <div class="config-card-title">
        <span class="config-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-2.8 7.9-7 9-4.2-1.1-7-4.5-7-9V6l7-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </span>
        <div>
          <h3>Convênios</h3>
          <small>Gerenciamento de convênios aceitos.</small>
        </div>
      </div>
      <div class="config-grid">
        <div class="form-group"><label>Unimed</label><input id="cfg-convenio-unimed" type="text" placeholder="--"></div>
        <div class="form-group"><label>Poli Saúde</label><input id="cfg-convenio-poli" type="text" placeholder="--"></div>
        <div class="form-group"><label>Tabelas de Valores</label><input id="cfg-convenio-tabelas" type="text" placeholder="--"></div>
      </div>
    </div>

    <div class="config-actions">
      <span id="config-status-msg" class="config-status-msg"></span>
      <button class="btn-primary" id="btn-salvar-config">Salvar Configurações</button>
    </div>
  </div>
  `;
}

function initConfiguracoes() {
    const CONFIG_STORAGE_KEY = "espacoradai_configuracoes_v1";
    const btnSalvar = document.getElementById("btn-salvar-config");
    const statusMsg = document.getElementById("config-status-msg");
    const campos = [
        "cfg-clinica-nome",
        "cfg-clinica-cnpj",
        "cfg-clinica-endereco",
        "cfg-clinica-telefone",
        "cfg-clinica-email",
        "cfg-profissional-nome",
        "cfg-profissional-registro",
        "cfg-profissional-especialidade",
        "cfg-profissional-horarios",
        "cfg-notif-lembrete",
        "cfg-notif-cancelamento",
        "cfg-notif-mensagens",
        "cfg-convenio-unimed",
        "cfg-convenio-poli",
        "cfg-convenio-tabelas"
    ];

    function atualizarMensagem(texto, tipo = "ok") {
        statusMsg.textContent = texto;
        statusMsg.classList.remove("ok", "erro");
        statusMsg.classList.add(tipo);
    }

    function preencherCampos(config) {
        campos.forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.value = config[id] || "";
            }
        });
    }

    function lerCampos() {
        return campos.reduce((acc, id) => {
            const input = document.getElementById(id);
            acc[id] = input ? input.value.trim() : "";
            return acc;
        }, {});
    }

    try {
        const salvo = localStorage.getItem(CONFIG_STORAGE_KEY);
        if (salvo) {
            preencherCampos(JSON.parse(salvo));
        }
    } catch (error) {
        atualizarMensagem("Falha ao carregar configurações salvas.", "erro");
    }

    btnSalvar.addEventListener("click", () => {
        try {
            localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(lerCampos()));
            atualizarMensagem("Configurações salvas com sucesso.", "ok");
        } catch (error) {
            atualizarMensagem("Não foi possível salvar as configurações.", "erro");
        }
    });
}
