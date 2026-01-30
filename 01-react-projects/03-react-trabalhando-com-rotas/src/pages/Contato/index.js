import { Link } from 'react-router-dom';

export default function Contato() {
  return (
    <div>
      <h1>Contatos</h1>

      <br />

      <span>Email: teste@teste.com</span>

      <br />
      <br />

      <Link to='/'>Home</Link>

      <br />
      <br />

      <Link to='/sobre'>Sobre</Link>
    </div>
  );
}