import { useState, useCallback, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaPlus, FaSpinner, FaBars, FaTrash } from 'react-icons/fa';
import { Container, Form, SubmitButton, List, DeleteButton } from './styles';

import api from '../../services/api';

export default function Main() {
  const [newRepo, setNewRepo] = useState('');
  const [repositorios, setRepositorios] = useState([]);
  const [loading, setLoading] = useState(false);

  // Buscar os repositórios no local storage
  useEffect(() => {
    const repoStorage = localStorage.getItem('repos');
    setRepositorios(repoStorage ? JSON.parse(repoStorage) : []);
  }, []);

  // Salvar os repositórios no local storage
  useEffect(() => {
    localStorage.setItem('repos', JSON.stringify(repositorios));
  }, [repositorios]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();

    if (newRepo.trim() === '') {
      alert('O nome do repositório não pode estar vazio!');
      return;
    }

    if (repositorios.some(repo => repo.name === newRepo.trim())) {
      alert('Repositório já cadastrado!');
      return;
    }

    setLoading(true);

    try {
      const response = await api.get(`repos/${newRepo.trim()}`);

      const data = {
        name: response.data.full_name
      };

      setRepositorios(prev => [...prev, data]);
      setNewRepo('');
    } catch (error) {
      if (error.response?.status === 404) {
        alert('Repositório não encontrado.');
      } else {
        alert('Ocorreu um erro ao buscar os dados do repositório.');
      }

      console.error('Erro ao consumir a API: ', error);
    } finally {
      setLoading(false);
    }
  }, [newRepo, repositorios]);

  const handleInputChange = (e) => {
    setNewRepo(e.target.value);
  };

  const handleDelete = (repoName) => {
    setRepositorios(prev => prev.filter(r => r.name !== repoName));
  };

  return (
    <Container>
      <h1>
        <FaGithub size={25} />
        Meus Repositórios
      </h1>

      <Form onSubmit={handleSubmit}>
        <input
          type='text'
          placeholder='Adicionar Repositórios'
          value={newRepo}
          onChange={handleInputChange}
          required
        />

        <SubmitButton loading={loading ? 1 : 0}>
          {loading
            ? <FaSpinner color='#FFF' size={14} />
            : <FaPlus color='#FFF' size={14} />}
        </SubmitButton>
      </Form>

      <List>
        {repositorios.map(repo => (
          <li key={repo.name}>
            <span>
              <DeleteButton onClick={() => handleDelete(repo.name)}>
                <FaTrash size={14} />
              </DeleteButton>

              {repo.name}
            </span>

            <Link to={`/repositorio?repo_full_name=${repo.name}`}>
              <FaBars size={20} />
            </Link>
          </li>
        ))}
      </List>
    </Container>
  );
}