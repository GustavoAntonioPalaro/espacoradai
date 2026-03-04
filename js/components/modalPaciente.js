function renderPacienteModal({
    titulo = "Novo Paciente",
    textoBotaoSalvar = "Salvar",
    mostrarStatus = false
} = {}) {
    return `
        <div class="modal-overlay" id="paciente-modal">
            <div class="modal">
                <h2>${titulo}</h2>

                <div class="form-group">
                    <label>Nome</label>
                    <input type="text" id="paciente-nome">
                </div>

                <div class="form-group">
                    <label>Data de Nascimento</label>
                    <input type="date" id="paciente-data">
                </div>

                <div class="form-group">
                    <label>Responsável</label>
                    <input type="text" id="paciente-responsavel">
                </div>

                <div class="form-group">
                    <label>Convênio</label>
                    <input type="text" id="paciente-convenio">
                </div>

                ${mostrarStatus ? `
                <div class="form-group">
                    <label>Status</label>
                    <select id="paciente-status">
                        <option value="Ativo">Ativo</option>
                        <option value="Inativo">Inativo</option>
                    </select>
                </div>
                ` : ""}

                <div class="form-actions">
                    <button class="btn-secondary" id="cancelar-modal">Cancelar</button>
                    <button class="btn-primary" id="salvar-paciente">${textoBotaoSalvar}</button>
                </div>
            </div>
        </div>
    `;
}
