import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>Bem-vindo à página Home!</h1>

      <Link to='/sobre'>Sobre</Link>

      <br />
      <br />

      <Link to='/contato'>Contato</Link>
    </div>
  );
}