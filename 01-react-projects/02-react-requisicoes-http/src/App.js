import { useState, useEffect } from 'react';
import './style.css';

const URL_API = 'https://sujeitoprogramador.com/rn-api/?api=posts';

function App() {
  const [nutri, setNutri] = useState([]);

  const consumirApi = () => {
    fetch(URL_API)
      .then((resposta) => resposta.json())
      .then((json) => setNutri(json))
      .catch((erro) => alert(`Erro ao consumir a API: ${erro}`));
  };

  useEffect(() => {
    consumirApi();
  }, []);

  return (
    <div className='container'>
      <header>
        <strong>React Nutri</strong>
      </header>

      <main>
        {nutri.map((item) => (
          <article key={item.id} className='post'>
            <strong className='titulo'>{item.titulo}</strong>
            <img src={item.capa} alt={`Capa do post ${item.titulo}`} />
            <p className='subtitulo'>{item.subtitulo}</p>
            <a href='https://www.google.com' className='botao'>Acessar</a>
          </article>
        ))}
      </main>
    </div>
  );
}

export default App;