import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import LayoutMain from './Layouts/MainLayout/LayoutMain'
import HomePage from './pages/HomePage/HomePage'
import InTroDuce from './pages/HomePage/InTroDuce'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<LayoutMain />}>
            <Route path="home-page" element={<HomePage />} />
            <Route path="gioi-thieu" element={<InTroDuce />} />
          </Route>
        </Routes>
      </BrowserRouter >
    </>
  )
}

export default App
