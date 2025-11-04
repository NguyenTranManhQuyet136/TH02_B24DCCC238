import React from 'react';
import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Trangchu from './pages/Trangchu';
import Bai1 from './pages/Bai1';
import Bai2 from './pages/Bai2';
import Bai3 from './pages/Bai3';
import StudentDetail from './pages/StudentDetail';
import Header from './components/Header';

function App() {
  return (
    <div className="App">
      <Header></Header>

      <BrowserRouter>
        <Routes>
          <Route path='/trang-chu' element={<Trangchu/>}></Route>
          <Route path='/bai1' element={<Bai1/>}></Route>
          <Route path='/bai2' element={<Bai2/>}></Route>
          <Route path='/bai3' element={<Bai3/>}></Route>
          <Route path='/bai2/:id' element={<StudentDetail/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
