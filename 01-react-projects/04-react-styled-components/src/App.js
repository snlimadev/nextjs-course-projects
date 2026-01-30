import { BemVindo, Container, Header } from './styles';

export default function App() {
  return (
    <Container>
      <Header>
        <span>Projeto Styled Components</span>
      </Header>

      <BemVindo cor='blue' tamanho={35}>
        Bem-vindo ao sistema!
      </BemVindo>
    </Container>
  );
}