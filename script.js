const consultas = [
  {
    "id": 1,
    "paciente_nome": "Ana Costa",
    "telefone": "(11) 99999-1234",
    "medico_nome": "Dra. Camila",
    "especialidade": "Cardiologia",
    "data": "2024-09-25",
    "hora": "14:00",
    "status": "agendada"
  },
  {
    "id": 2,
    "paciente_nome": "Jose Silva",
    "telefone": "(11) 98888-5678",
    "medico_nome": "Dr. Rodrigo",
    "especialidade": "Clinico Geral",
    "data": "2024-09-26",
    "hora": "09:30",
    "status": "finalizada"
  },
  {
    "id": 3,
    "paciente_nome": "Maria Lima",
    "telefone": "(11) 97777-4321",
    "medico_nome": "Dra. Camila",
    "especialidade": "Cardiologia",
    "data": "2024-09-27",
    "hora": "10:15",
    "status": "em andamento"
  },
  {
    "id": 4,
    "paciente_nome": "Carlos Pereira",
    "telefone": "(11) 96666-1111",
    "medico_nome": "Dr. Rodrigo",
    "especialidade": "Clinico Geral",
    "data": "2024-09-28",
    "hora": "15:00",
    "status": "agendada"
  },
  {
    "id": 5,
    "paciente_nome": "Julia Souza",
    "telefone": "(11) 95555-8888",
    "medico_nome": "Dr. Bruno",
    "especialidade": "Ortopedia",
    "data": "2024-09-29",
    "hora": "13:45",
    "status": "agendada"
  }
];

const tab1Btn = document.getElementById('tab1-btn');
const tab2Btn = document.getElementById('tab2-btn');
const tab1 = document.getElementById('tab1');
const tab2 = document.getElementById('tab2');
const tabelaConsultas = document.getElementById('tabela-consultas');
const buscarBtn = document.getElementById('buscar');
const especialidadeInput = document.getElementById('especialidade');
const totalConsultasSpan = document.getElementById('total-consultas');
const totalStatusUl = document.getElementById('total-status');
const totalEspecialidadeUl = document.getElementById('total-especialidade');

function exibirConsultas(consultasParaExibir = consultas) {
    tabelaConsultas.innerHTML = '';
    
    consultasParaExibir.forEach(consulta => {
        const tr = document.createElement('tr');
        
        tr.innerHTML = `
            <td>${consulta.id}</td>
            <td>${consulta.paciente_nome}</td>
            <td>${consulta.telefone}</td>
            <td>${consulta.medico_nome}</td>
            <td>${consulta.especialidade}</td>
            <td>${formatarData(consulta.data)}</td>
            <td>${consulta.hora}</td>
            <td><span class="status status-${consulta.status.replace(' ', '-')}">${formatarStatus(consulta.status)}</span></td>
        `;
        
        tabelaConsultas.appendChild(tr);
    });
}

function buscarPorEspecialidade() {
    const termo = especialidadeInput.value.toLowerCase().trim();
    
    if (termo === '') {
        exibirConsultas();
        return;
    }
    
    const consultasFiltradas = consultas.filter(consulta => 
        consulta.especialidade.toLowerCase().includes(termo)
    );
    
    exibirConsultas(consultasFiltradas);
}

function gerarRelatorios() {
    totalConsultasSpan.textContent = consultas.length;
    
    const statusCount = {};
    consultas.forEach(consulta => {
        statusCount[consulta.status] = (statusCount[consulta.status] || 0) + 1;
    });
    
    totalStatusUl.innerHTML = '';
    for (const [status, total] of Object.entries(statusCount)) {
        const li = document.createElement('li');
        li.innerHTML = `<span>${formatarStatus(status)}:</span> <strong>${total}</strong>`;
        totalStatusUl.appendChild(li);
    }
    
    const especialidadeCount = {};
    consultas.forEach(consulta => {
        especialidadeCount[consulta.especialidade] = (especialidadeCount[consulta.especialidade] || 0) + 1;
    });
    
    totalEspecialidadeUl.innerHTML = '';
    for (const [especialidade, total] of Object.entries(especialidadeCount)) {
        const li = document.createElement('li');
        li.innerHTML = `<span>${especialidade}:</span> <strong>${total}</strong>`;
        totalEspecialidadeUl.appendChild(li);
    }
}

function formatarData(data) {
    const partes = data.split('-');
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function formatarStatus(status) {
    return status.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

function mostrarTab(tab) {
    tab1.style.display = 'none';
    tab2.style.display = 'none';
    
    tab1Btn.classList.remove('active');
    tab2Btn.classList.remove('active');
    
    if (tab === 1) {
        tab1.style.display = 'block';
        tab1Btn.classList.add('active');
    } else {
        tab2.style.display = 'block';
        tab2Btn.classList.add('active');
        gerarRelatorios();
    }
}

tab1Btn.addEventListener('click', () => mostrarTab(1));
tab2Btn.addEventListener('click', () => mostrarTab(2));
buscarBtn.addEventListener('click', buscarPorEspecialidade);

especialidadeInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
        buscarPorEspecialidade();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    exibirConsultas();
    mostrarTab(1);
});