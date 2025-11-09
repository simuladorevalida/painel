import React, { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import LogoLoading from '../LogoLoading'

interface ProtectedRouteProps {
  children: React.ReactNode
}

/**
 * 🔒 Rota protegida — exibe a tela imediatamente e valida o token em background
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const navigate = useNavigate()
  const [checked, setChecked] = useState(false)
  const token = localStorage.getItem('auth_token')

  useEffect(() => {
    if (!token) {
      navigate('/login', { replace: true })
      return
    }

    const lastValidation = sessionStorage.getItem('token_validated')

    // ✅ Se já foi validado nesta sessão, não verifica de novo
    if (lastValidation === 'true') {
      setChecked(true)
      return
    }

    const verifyToken = async () => {
      try {
        const response = await fetch('https://simuladorevalida.com/api/v1/login/verify_token', {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()

        if (data.valid) {
          sessionStorage.setItem('token_validated', 'true')
          setChecked(true)
        } else {
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user_email')
          localStorage.removeItem('user_id')
          sessionStorage.removeItem('token_validated')
          navigate('/login', { replace: true })
        }
      } catch (error) {
        console.error('Erro ao validar token:', error)
        // 🧠 Em caso de falha de rede, permite continuar
        setChecked(true)
      }
    }

    verifyToken()
  }, [token, navigate])

  // 🚫 Sem token → vai direto pro login
  if (!token) {
    return <Navigate to="/login" replace />
  }

  // ✅ Renderiza imediatamente o conteúdo (dashboard)
  return (
    <>
      {children}

      {/* 🔹 Overlay só na primeira verificação da sessão */}
      {!checked && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.45)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
            transition: 'opacity 0.3s ease',
          }}
        >
          <LogoLoading />
          <p className="text-body-secondary mt-3">Verificando sessão...</p>
        </div>
      )}
    </>
  )
}

export default ProtectedRoute
