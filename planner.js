// ====================================================================
// ARQUIVO: planner.js - CÓDIGO FINAL E CORRIGIDO
// ====================================================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Referências dos Elementos HTML
    const taskListUL = document.getElementById('task-list');
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const dateDisplay = document.getElementById('date-display');
    const obsListOL = document.getElementById('obs-list');
    const obsInput = document.getElementById('obs-input');
    const addObsBtn = document.getElementById('add-obs-btn');

    // 2. Carregando dados do Local Storage
    let tarefas = JSON.parse(localStorage.getItem('plannerTarefas')) || [];
    let observacoes = JSON.parse(localStorage.getItem('plannerObservacoes')) || [];

    // 3. FUNÇÃO PARA SALVAR DADOS
    const salvarDados = () => {
        localStorage.setItem('plannerTarefas', JSON.stringify(tarefas));
        localStorage.setItem('plannerObservacoes', JSON.stringify(observacoes));
    };

    // 4. FUNÇÃO PARA EXIBIR A DATA ATUAL
    const exibirDataAtual = () => {
        const hoje = new Date();
        const dataFormatada = hoje.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
        if (dateDisplay) {
            dateDisplay.textContent = dataFormatada;
        }
    };

    // 5. FUNÇÕES PARA RENDERIZAR AS LISTAS
    const renderizarTarefas = () => {
        taskListUL.innerHTML = '';
        tarefas.forEach((tarefa, index) => {
            const li = document.createElement('li');
            if (tarefa.completed) {
                li.classList.add('completed');
            }

            const taskText = document.createElement('span');
            taskText.className = 'task-text';
            taskText.textContent = tarefa.text;
            
            const actionsDiv = document.createElement('div');
            actionsDiv.className = 'task-actions';

            const doneBtn = document.createElement('button');
            doneBtn.className = 'status-btn done';
            doneBtn.innerHTML = 'check';
            doneBtn.title = 'Marcar como cumprida';
            doneBtn.onclick = () => {
                tarefas[index].completed = true;
                salvarDados();
                renderizarTarefas();
            };
            
            const notDoneBtn = document.createElement('button');
            notDoneBtn.className = 'status-btn not-done';
            notDoneBtn.innerHTML = 'close';
            notDoneBtn.title = 'Marcar como não cumprida';
            notDoneBtn.onclick = () => {
                tarefas[index].completed = false;
                salvarDados();
                renderizarTarefas();
            };
            
            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = 'delete';
            deleteBtn.title = 'Excluir tarefa';
            deleteBtn.onclick = () => {
                tarefas.splice(index, 1);
                salvarDados();
                renderizarTarefas();
            };

            li.appendChild(taskText);
            actionsDiv.appendChild(doneBtn);
            actionsDiv.appendChild(notDoneBtn);
            actionsDiv.appendChild(deleteBtn);
            li.appendChild(actionsDiv);
            taskListUL.appendChild(li);
        });
    };

    const renderizarObservacoes = () => {
        obsListOL.innerHTML = '';
        observacoes.forEach((obs, index) => {
            const li = document.createElement('li');
            
            const obsText = document.createElement('span');
            obsText.className = 'task-text';
            obsText.textContent = obs.text;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = 'delete';
            deleteBtn.title = 'Excluir observação';
            deleteBtn.onclick = () => {
                observacoes.splice(index, 1);
                salvarDados();
                renderizarObservacoes();
            };

            li.appendChild(obsText);
            li.appendChild(deleteBtn);
            obsListOL.appendChild(li);
        });
    };

    // 6. FUNÇÕES PARA ADICIONAR ITENS
    const adicionarTarefa = () => {
        const texto = taskInput.value.trim();
        if (texto === '') return;
        tarefas.push({ text: texto, completed: false });
        taskInput.value = '';
        salvarDados();
        renderizarTarefas();
    };

    const adicionarObservacao = () => {
        const texto = obsInput.value.trim();
        if (texto === '') return;
        observacoes.push({ text: texto });
        obsInput.value = '';
        salvarDados();
        renderizarObservacoes();
    };

    // 7. INICIALIZAÇÃO E EVENTOS
    exibirDataAtual();
    renderizarTarefas();
    renderizarObservacoes();
    
    addTaskBtn.addEventListener('click', adicionarTarefa);
    addObsBtn.addEventListener('click', adicionarObservacao);
    
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') adicionarTarefa();
    });
    obsInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') adicionarObservacao();
    });
});