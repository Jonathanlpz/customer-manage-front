import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ClientsPage } from '@/pages/clients-page'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Navigate replace to="/clientes" />} path="/" />
        <Route element={<ClientsPage />} path="/clientes" />
      </Routes>
    </BrowserRouter>
  )
}
