import { useState, useEffect } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [tarefas, setTarefas] = useState([]);

  useEffect(() => {
    const tarefasStorage = window.localStorage.getItem('@tarefas');
    setTarefas(tarefasStorage ? JSON.parse(tarefasStorage) : []);
  }, []);

  useEffect(() => {
    window.localStorage.setItem('@tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  const handleCadastrarTarefa = (e) => {
    e.preventDefault();
    const trimmedInput = input.trim();

    if (!trimmedInput) {
      alert('O nome da tarefa não pode estar vazio!');
      return;
    }

    if (tarefas.includes(trimmedInput)) {
      alert('Tarefa já cadastrada!');
    } else {
      setTarefas([...tarefas, trimmedInput]);
    }

    setInput('');
  };

  const handleExcluirTarefa = (tarefa) => {
    const novasTarefas = tarefas.filter((t) => t !== tarefa);
    setTarefas(novasTarefas);
  };

  return (
    <div>
      <h1>Cadastrando Tarefas</h1>

      <form onSubmit={handleCadastrarTarefa}>
        <label>Nome da tarefa:</label>

        <br />

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          required
        />

        <br />
        <br />

        <button type='submit'>Cadastrar</button>

        <br />
        <br />

        <table>
          <thead>
            <tr>
              <th colSpan={2}>Tarefas cadastradas</th>
            </tr>
          </thead>
          <tbody>
            {tarefas.map((tarefa) => (
              <tr key={tarefa}>
                <td>{tarefa}</td>
                <td>
                  <button
                    type='button'
                    onClick={() => handleExcluirTarefa(tarefa)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </form>
    </div>
  );
}

export default App;