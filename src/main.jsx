import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { createRoot } from 'react-dom/client'
import './index.css'
import './reset.css'
import Board from './app/board/Board.jsx'
import Login from './login/Login.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Board />} />
      <Route path="/login" element={<Login />} />
    </Routes>   
  </BrowserRouter>
)
