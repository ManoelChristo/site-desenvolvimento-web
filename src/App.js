import './App.css';
import Navbar from './components/layouts/Navbar'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './components/pages/Home'
import Footer from './components/layouts/Footer';
import Historia from './components/pages/Historia';
import Noticias from './components/pages/Noticias';
import Jogadores from './components/pages/Jogadores';
import Comissao from './components/pages/Comissao';
import Titulos from './components/pages/Titulos';

function App() {
  return (
    <Router>
      <Navbar></Navbar>

      <Routes>
        <Route  path='/' element={<Home></Home>}></Route>

        <Route path='/Historia' element={<Historia></Historia>}></Route>
        <Route path='/Jogadores' element={<Jogadores></Jogadores>}></Route>
        <Route path='/Noticias' element={<Noticias></Noticias>}></Route>
        <Route path="/comissao" element={<Comissao />} />
        <Route path="/titulos" element={<Titulos />} />
      </Routes>

    <Footer></Footer>
    </Router>
  )
}

export default App;
