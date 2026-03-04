function renderPatientsTable(pacientes = []) {
    if (pacientes.length === 0) {
        return `
      <div class="empty-state">
        <div class="empty-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </div>
        <div>Nenhum paciente encontrado.</div>
        <small>Clique em "Novo Paciente" para iniciar o cadastro.</small>
      </div>
    `;
    }

    return `
    <table>
      <thead>
        <tr>
          <th>NOME</th>
          <th>DATA NASC.</th>
          <th>RESPONSÁVEL</th>
          <th>CONVÊNIO</th>
          <th>STATUS</th>
          <th>AÇÕES</th>
        </tr>
      </thead>
      <tbody>
        ${pacientes.map(p => `
          <tr>
            <td>${p.nome}</td>
            <td>${p.data}</td>
            <td>${p.responsavel}</td>
            <td>${p.convenio}</td>
            <td>${p.status}</td>
            <td>
              <button class="btn-action" data-id="${p.id}">Editar</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}
