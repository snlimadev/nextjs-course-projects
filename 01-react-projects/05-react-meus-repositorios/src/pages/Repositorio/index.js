import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaArrowLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Container, Owner, Loading, BackButton, IssuesList, PageActions, FilterList } from './styles';

import api from '../../services/api';

async function loadRepositorio(nomeRepo) {
  const response = await api.get(`/repos/${nomeRepo}`);

  return response.data;
}

async function loadIssues(nomeRepo, state, page) {
  const response = await api.get(`/repos/${nomeRepo}/issues`, {
    params: {
      state: state,
      page: page,
      per_page: 5
    }
  });

  return response.data;
}

export default function Repositorio() {
  const [searchParams] = useSearchParams();
  const nomeRepo = searchParams.get('repo_full_name');

  const [repositorio, setRepositorio] = useState({});
  const [issues, setIssues] = useState([]);
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState([
    { state: 'all', label: 'Todas', active: true },
    { state: 'open', label: 'Abertas', active: false },
    { state: 'closed', label: 'Fechadas', active: false }
  ]);

  const [loading, setLoading] = useState(true);
  const loadingRef = useRef(true);

  useEffect(() => {
    async function load() {
      try {
        const [repositorioData, issuesData] = await Promise.all([
          loadRepositorio(nomeRepo),
          loadIssues(nomeRepo, 'all', 1)
        ]);

        setRepositorio(repositorioData);
        setIssues(issuesData);
      } catch (error) {
        alert('Ocorreu um erro ao buscar os dados do repositório e/ou das issues.');
        console.error('Erro ao carregar o repositório e/ou as issues: ', error);
      } finally {
        setLoading(false);
        loadingRef.current = false;
      }
    }

    load();
  }, [nomeRepo]);

  useEffect(() => {
    async function load() {
      try {
        const state = filters.find(f => f.active).state;
        const issuesData = await loadIssues(nomeRepo, state, page);
        setIssues(issuesData);
      } catch (error) {
        alert('Ocorreu um erro ao buscar os dados das issues.');
        console.error('Erro ao carregar as issues: ', error);
      }
    }

    if (!loadingRef.current) { // Não executar na primeira renderização
      load();
    }
  }, [nomeRepo, filters, page]);

  const handlePage = (action) => {
    setPage(page => action === 'back' ? Math.max(page - 1, 1) : page + 1);
  };

  const handleFilters = (filter) => {
    setFilters(prev =>
      prev.map(item => ({
        ...item,
        active: item === filter
      }))
    );
  };

  if (loading) {
    return (
      <Loading>
        <h1>Carregando...</h1>
      </Loading>
    );
  }

  return (
    <Container>
      <BackButton to='/'>
        <FaArrowLeft color='#0D2636' size={30} />
      </BackButton>

      <Owner>
        <img
          src={repositorio.owner?.avatar_url}
          alt={repositorio.owner?.login}
        />

        <h1>{repositorio.name}</h1>
        <p>{repositorio.description}</p>
      </Owner>

      <FilterList>
        {filters.map((filter, index) => (
          <button
            key={index}
            type='button'
            onClick={() => handleFilters(filter)}
            disabled={filter.active}
          >
            {filter.label}
          </button>
        ))}
      </FilterList>

      {issues.length > 0 ? (
        <IssuesList>
          {issues.map(issue => (
            <li key={issue.id}>
              <img
                src={issue.user?.avatar_url}
                alt={issue.user?.login}
              />

              <div>
                <strong>
                  <a
                    href={issue.html_url}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    {issue.title}
                  </a>

                  {issue.labels.map(label => (
                    <span key={label.id}>
                      {label.name}
                    </span>
                  ))}
                </strong>

                <p>{issue.user?.login}</p>
              </div>
            </li>
          ))}
        </IssuesList>
      ) : (
        <center>Nenhuma issue encontrada.</center>
      )}

      <PageActions>
        <button
          type='button'
          onClick={() => handlePage('back')}
          disabled={page === 1}
        >
          <FaChevronLeft size={14} />
        </button>

        <button
          type='button'
          onClick={() => handlePage('next')}
          disabled={issues.length < 5}
        >
          <FaChevronRight size={14} />
        </button>
      </PageActions>
    </Container>
  );
}