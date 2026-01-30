import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Contato from './pages/Contato';
import Produto from './pages/Produto';
import Erro from './pages/Erro';

import Header from './components/Header';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route exact path='/' element={<Home />} />
        <Route exact path='/sobre' element={<Sobre />} />
        <Route exact path='/contato' element={<Contato />} />
        <Route path='/produto/:id' element={<Produto />} />
        <Route path='*' element={<Erro />} />
      </Routes>
    </BrowserRouter>
  );
}