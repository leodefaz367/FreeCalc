import { BrowserRouter, Route, Routes, Navigate } from 'react-router'
import Login from './pages/Login'
import { Register } from './pages/Register'
import { Forgot } from './pages/Forgot'
import { Reset } from './pages/Reset'
import { Confirm } from './pages/Confirm'
import Dashboard from './layout/Dashboard'
import PublicRoute from './routes/PublicRoute'
import ProtectedRoute from './routes/ProtectedRoute'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route element={<PublicRoute />}>
            <Route index element={<Login />} />
            <Route path='login' element={<Login />} />
            <Route path='register' element={<Register />} />
            <Route path='forgot' element={<Forgot />} />
            <Route path='forgot/:id' element={<Forgot />} />
            <Route path='reset/:token' element={<Reset />} />
            <Route path='confirm/:token' element={<Confirm />} />
            <Route path='confirmar/:token' element={<Confirm />} />
            <Route path='*' element={<Navigate to="/login" />} />
          </Route>

          <Route path='/dashboard' element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
