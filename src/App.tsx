import React, { Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useColorModes } from '@coreui/react-pro'
import type { State } from './store'

import LogoLoading from './components/LogoLoading'
import './scss/style.scss'

// Layout principal e páginas
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'))
const Login = React.lazy(() => import('./views/login/Login'))

// 🔒 Proteção de rotas
import ProtectedRoute from './components/auth/ProtectedRoute'

const App = () => {
  const { isColorModeSet, setColorMode, colorMode } = useColorModes('revalida-simulado-theme')
  const storedTheme = useSelector((state: State) => state.theme)
  const [showSplash, setShowSplash] = useState(false)

  // 🔹 Splash inicial (só na primeira vez)
  useEffect(() => {
    const alreadyLoaded = sessionStorage.getItem('appLoaded')
    if (!alreadyLoaded) {
      setShowSplash(true)
      sessionStorage.setItem('appLoaded', 'true')
      const timer = setTimeout(() => setShowSplash(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [])

  // 🎨 Configuração de tema
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href.split('?')[1])
    let theme = urlParams.get('theme')
    if (theme !== null && theme.match(/^[A-Za-z0-9\s]+/)) {
      theme = theme.match(/^[A-Za-z0-9\s]+/)![0]
    }
    if (theme) setColorMode(theme)
    if (!isColorModeSet()) setColorMode(storedTheme)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // 🔁 Loader padrão reutilizável
  const Loader = (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'transparent',
      }}
    >
      <div className="text-center">
        <div
          style={{
            width: '36px',
            height: '36px',
            border: '3px solid rgba(187,244,81,0.3)',
            borderTopColor: 'rgb(187,244,81)',
            borderRadius: '50%',
            animation: 'spin 0.9s linear infinite',
            margin: '0 auto',
          }}
        />
        <p
          style={{
            color:
              colorMode === 'light'
                ? 'rgba(0,0,0,0.6)'
                : 'rgba(255,255,255,0.6)',
            fontSize: '0.9rem',
            marginTop: '1rem',
          }}
        >
          Carregando...
        </p>
      </div>
    </div>
  )

  return (
    <>
      {/* 🔹 Splash animado sobreposto */}
      {showSplash && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background:
              colorMode === 'light'
                ? 'var(--cui-body-bg, #fff)'
                : 'var(--cui-body-bg, #000)',
            transition: 'opacity 0.5s ease',
          }}
        >
          <LogoLoading />
        </div>
      )}

      {/* 🔹 Aplicação carregando por baixo do splash */}
      <BrowserRouter basename="/dashboard">
        <Routes>
          {/* 🔓 Página pública — sem suspense global */}
          <Route path="/login" element={<Login />} />

          {/* 🔒 Páginas protegidas — com suspense isolado */}
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Suspense fallback={Loader}>
                  <DefaultLayout />
                </Suspense>
              </ProtectedRoute>
            }
          />

          {/* Redireciona qualquer rota inválida */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
