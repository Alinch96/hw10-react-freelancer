import React from 'react'
import { Route, Routes } from 'react-router'
import HomePage from '@/pages/HomePage/HomePage'
import BusesPage from '@/pages/BusesPage/BusesPage'
import HotelsPage from '@/pages/HotelsPage/HotelsPage'
import ResultsPage from '@/pages/ResultsPage/ResultsPage'
import NotFoundPage from '@/pages/NotFoundPage/NotFoundPage'


const AppRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/buses" element={<BusesPage />} />
        <Route path="/hotels" element={<HotelsPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes