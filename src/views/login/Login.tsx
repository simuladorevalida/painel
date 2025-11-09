import React, { useState, useRef, useEffect } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
  CSpinner,
  CToast,
  CToastBody,
  CToastHeader,
} from '@coreui/react-pro'
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowLeft,
  CheckCircle,
  Stethoscope,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import BackgroundPlasma from '../../components/plasma/BackgroundPlasma'
import CodeInput from '../../components/auth/CodeInput'
import Logo from '../../assets/brand/logo.svg'
import './Login.scss'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import LogoLoading from '../../components/LogoLoading'


type LoginMode =
  | 'login'
  | 'register'
  | 'recover'
  | 'verify-code'
  | 'verify-signup'
  | 'new-password'
  | 'success'

const LoginFull: React.FC = () => {
  const [mode, setMode] = useState<LoginMode>('login')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [confirmPasswordTouched, setConfirmPasswordTouched] = useState(false)
  const [confirmNewPasswordTouched, setConfirmNewPasswordTouched] = useState(false)
  const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false)
  const [confirmNewPasswordFocused, setConfirmNewPasswordFocused] = useState(false)
  const [successMode, setSuccessMode] = useState<'login' | 'signup' | 'recovery'>('login')
  const cardRef = useRef<HTMLDivElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)
  const [emailTouched, setEmailTouched] = useState(false)
  const [emailFocused, setEmailFocused] = useState(false)
  const [codeError, setCodeError] = useState(false)  
  const MySwal = withReactContent(Swal)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [passwordTouched, setPasswordTouched] = useState(false)
  const [isSignUpLoading, setIsSignUpLoading] = useState(false)
  const [isRecoverLoading, setIsRecoverLoading] = useState(false)
  const [isResetLoading, setIsResetLoading] = useState(false)
  const [toast, setToast] = useState<{ title: string; message: string; color: string } | null>(null)
  const [isVerifyingToken, setIsVerifyingToken] = useState(true)
  const googleButtonRef = useRef<HTMLDivElement>(null)

  


  React.useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000) // 3 segundos
      return () => clearTimeout(timer)
    }
  }, [toast])

  const handleGoogleCredential = async (response: any) => {
    try {
      const credential = response.credential
      const res = await fetch('https://simuladorevalida.com/api/v1/login/google_auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential }),
      })
      const data = await res.json()

      if (data.status === 'success') {
        // 🔹 Salva infos localmente
        localStorage.setItem('auth_token', data.token)
        localStorage.setItem('user_email', data.user.email)
        localStorage.setItem('user_name', data.user.name)
        if (data.user.avatar) localStorage.setItem('user_avatar', data.user.avatar)

        // 🔹 Exibe tela de sucesso (igual login normal)
        setSuccessMode('login')
        setMode('success')
      } else {
        Swal.fire('Erro', data.message || 'Falha no login com Google', 'error')
      }
    } catch (error) {
      console.error(error)
      Swal.fire('Erro', 'Não foi possível conectar ao servidor.', 'error')
    }
  }


  useEffect(() => {
    if (!googleButtonRef.current) return;
    if (!window.google) {
      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => renderGoogleButton();
      document.body.appendChild(script);
    } else {
      renderGoogleButton();
    }

    function renderGoogleButton() {
      window.google.accounts.id.initialize({
        client_id: '396038134417-kjsc1righp64l7lbagc0p5dc9mmup0oe.apps.googleusercontent.com',
        callback: handleGoogleCredential,
        ux_mode: 'popup',
      });
      if (googleButtonRef.current) {
        const parentWidth = googleButtonRef.current.parentElement?.offsetWidth || 300;

        window.google.accounts.id.renderButton(
          googleButtonRef.current as HTMLElement,
          {
            theme: 'outline',
            size: parentWidth < 360 ? 'medium' : 'large',
            width: parentWidth - 10, // 🔹 deixa um respiro nas laterais
          }
        );

        // 🔹 Ajusta automaticamente quando a janela for redimensionada
        const handleResize = () => {
          const newWidth = googleButtonRef.current?.parentElement?.offsetWidth || 300;
          googleButtonRef.current!.innerHTML = ''; // remove o botão antigo
          window.google.accounts.id.renderButton(
            googleButtonRef.current as HTMLElement,
            {
              theme: 'outline',
              size: newWidth < 360 ? 'medium' : 'large',
              width: newWidth - 10,
            }
          );
        };

        window.addEventListener('resize', handleResize);
      }


    }
  }, [handleGoogleCredential]);


  useEffect(() => {
    if (mode === 'success' && successMode === 'login') {
      const timer = setTimeout(() => {
        window.location.href = '/dashboard/' // ou use navigate('/dashboard')
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [mode, successMode])

  useEffect(() => {
    const token = localStorage.getItem('auth_token')
    if (!token) {
      setIsVerifyingToken(false)
      return
    }

    const verifyToken = async () => {
      try {
        const response = await fetch('https://simuladorevalida.com/api/v1/login/verify_token', {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json()

        if (data.valid) {
          window.location.href = '/dashboard/'
        } else {
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user_email')
          setIsVerifyingToken(false)
        }
      } catch (error) {
        console.error('Erro ao validar token:', error)
        setIsVerifyingToken(false)
      }
    }

    verifyToken()
  }, [])




  const renderHeader = (title: string, subtitle: string) => (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="text-center mb-4"
    >
      <motion.img
        src={Logo}
        alt="Revalida Logo"
        style={{ height: 45 }}
        className="mb-3"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      />
      <h5 className="neon-text">{title}</h5>
      <p className="text-body-secondary small mt-1 d-flex align-items-center justify-content-center gap-2">
        <Stethoscope size={16} style={{ color: '#BBF451' }} />
        {subtitle}
      </p>
    </motion.div>
  )

  const isValidEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  }


  const handleLogin = async () => {
  let hasError = false

  // 🔹 1️⃣ Validação básica
  if (!email) {
    shakeField('input-login-email')
    hasError = true
  } else if (!isValidEmail(email)) {
    shakeField('input-login-email')
    hasError = true
  }

  if (!password) {
    shakeField('input-login-password')
    hasError = true
  }

  if (hasError) return

  try {
    const response = await fetch('https://simuladorevalida.com/api/v1/login/login_user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (data.status === 'success') {
      localStorage.setItem('auth_token', data.token)

      // ✅ Garante que sempre haja um e-mail salvo
      const userEmail = data.user?.email || email
      localStorage.setItem('user_email', userEmail)

      console.log('[LoginFull] ✅ Login bem-sucedido:', { token: data.token, email: userEmail })

      setSuccessMode('login')
      setMode('success')
      return
    }


    // ⚠️ Senha incorreta
    if (data.status === 'invalid_password') {
      shakeField('input-login-password')
      setToast({
        title: 'Senha incorreta',
        message: 'Verifique sua senha e tente novamente.',
        color: 'danger',
      })
      return
    }

    // ⚠️ Conta não verificada
    if (data.status === 'inactive') {
      setToast({
        title: 'Conta não verificada',
        message: `Enviamos um novo código de confirmação para ${email}.`,
        color: 'info',
      })
      setMode('verify-signup')
      return
    }

    // ⚠️ Usuário não encontrado
    if (data.status === 'not_found') {
      shakeField('input-login-email')
      setToast({
        title: 'Usuário não encontrado',
        message: 'Verifique o e-mail informado ou crie uma conta.',
        color: 'info',
      })
      return
    }

    // ❌ Caso genérico
    setToast({
      title: 'Erro ao fazer login',
      message: data.message || 'Ocorreu um erro inesperado. Tente novamente.',
      color: 'danger',
    })
  } catch (error) {
    console.error('Erro no login:', error)
    setToast({
      title: 'Falha de conexão',
      message: 'Não foi possível conectar ao servidor.',
      color: 'danger',
    })
  }
}



  const shakeField = (id: string) => {
    const field = document.getElementById(id)
    if (field) {
      field.classList.add('shake')
      setTimeout(() => field.classList.remove('shake'), 500)
    }
  }

  const handleSignUp = async () => {
    if (isSignUpLoading) return // previne duplo clique
    setIsSignUpLoading(true)
    let hasError = false
    setPasswordError(null)

    if (!name) {
      shakeField('input-name')
      hasError = true
    }
    if (!email || !isValidEmail(email)) {
      shakeField('input-email')
      hasError = true
    }
    if (!password) {
      shakeField('input-password')
      hasError = true
    } else if (password.length < 6) {
      shakeField('input-password')
      setPasswordError('A senha deve ter no mínimo 6 caracteres.')
      hasError = true
    }
    if (!confirmPassword || confirmPassword !== password) {
      shakeField('input-confirm')
      hasError = true
    }

    if (hasError) {
      setIsSignUpLoading(false)
      return
    }

    try {
      const response = await fetch('https://simuladorevalida.com/api/v1/login/register_user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      })
      const data = await response.json()

      if (data.status === 'success') {
        localStorage.setItem('user_id', data.user.id)
        localStorage.setItem('user_email', data.user.email)
        setMode('verify-signup')
      } else if (data.status === 'pending_verification') {
        localStorage.setItem('user_email', email)
        await MySwal.fire({
          icon: 'info',
          title: 'Conta pendente de verificação',
          html: `
            <p>Sua conta já foi criada, mas ainda não foi verificada.</p>
            <p>Enviamos um <b>novo código</b> para o seu e-mail <b>${email}</b>.</p>
          `,
          confirmButtonText: 'Inserir código',
          confirmButtonColor: '#00B4D8',
          background: '#1E1E1E',
          color: '#FFF',
        })
        setMode('verify-signup')
      } else if (data.status === 'exists') {
        const result = await MySwal.fire({
          icon: 'warning',
          title: 'E-mail já cadastrado',
          text: 'Este e-mail já está ativo. Deseja fazer login?',
          showCancelButton: true,
          confirmButtonText: 'Ir para login',
          cancelButtonText: 'Cancelar',
          confirmButtonColor: '#00B4D8',
          cancelButtonColor: '#555',
          background: '#1E1E1E',
          color: '#FFF',
        })
        if (result.isConfirmed) {
          resetForm()
          setMode('login')
        }
      } else {
        await MySwal.fire({
          icon: 'error',
          title: 'Erro ao criar conta',
          text: data.message || 'Algo inesperado aconteceu.',
          confirmButtonColor: '#00B4D8',
          background: '#1E1E1E',
          color: '#FFF',
        })
      }
    } catch (error) {
      console.error(error)
      await MySwal.fire({
        icon: 'error',
        title: 'Falha de conexão',
        text: 'Verifique sua internet e tente novamente.',
        confirmButtonColor: '#00B4D8',
        background: '#1E1E1E',
        color: '#FFF',
      })
    } finally {
      setIsSignUpLoading(false)
    }
  }

  const handleRecoverPassword = async () => {
    if (isRecoverLoading) return // 🔒 evita chamadas duplicadas
    setIsRecoverLoading(true)

    let hasError = false

    if (!email || !isValidEmail(email)) {
      shakeField('input-recover-email')
      hasError = true
    }
    if (hasError) {
      setIsRecoverLoading(false)
      return
    }

    try {
      const response = await fetch('https://simuladorevalida.com/api/v1/login/recover_password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (data.status === 'success') {
        localStorage.setItem('user_email', email)
        setMode('verify-code')
      } else {
        await MySwal.fire({
          icon: 'error',
          title: 'Erro ao enviar código',
          text: data.message || 'Não foi possível enviar o código de recuperação.',
          confirmButtonColor: '#00B4D8',
          background: '#1E1E1E',
          color: '#FFF',
        })
      }
    } catch (err) {
      console.error(err)
      await MySwal.fire({
        icon: 'error',
        title: 'Falha de conexão',
        text: 'Não foi possível conectar ao servidor. Tente novamente.',
        confirmButtonColor: '#00B4D8',
        background: '#1E1E1E',
        color: '#FFF',
      })
    } finally {
      // ✅ Sempre libera o botão no fim (sucesso ou erro)
      setIsRecoverLoading(false)
    }
  }



  const handleVerifyCode = async (completeCode: string) => {
    try {
      const email = localStorage.getItem('user_email')

      if (!email) {
        console.error('E-mail não encontrado no armazenamento local.')
        setCodeError(true)
        return
      }

      // 🔹 Chama o endpoint do backend
      const response = await fetch('https://simuladorevalida.com/api/v1/login/verify_recover_code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: completeCode }),
      })

      const data = await response.json()

      // ✅ Código verificado corretamente
      if (data.status === 'verified') {
        setCodeError(false)

        // Armazena o token temporário para redefinir senha
        localStorage.setItem('reset_token', data.token)

        // Avança para tela de nova senha
        setMode('new-password')
        return
      }

      // ⚠️ Qualquer outro status → erro visual
      console.warn('Falha:', data.message)
      setCodeError(true)
      const container = document.querySelector('.code-inputs')
      container?.classList.add('shake')
      setTimeout(() => container?.classList.remove('shake'), 400)
    } catch (error) {
      console.error('Erro ao verificar código:', error)
      setCodeError(true)
    }
  }





  const handleVerifySignupCode = async (completeCode: string) => {
    try {
      const email = localStorage.getItem('user_email')

      if (!email) {
        console.error('E-mail não encontrado no armazenamento local.')
        setCodeError(true)
        return
      }

      // Envia para o backend o código de verificação
      const response = await fetch('https://simuladorevalida.com/api/v1/login/verify_user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: completeCode }),
      })

      const data = await response.json()

      if (data.status === 'verified') {
        // ✅ Código correto → conta ativada
        setCodeError(false)
        setSuccessMode('signup')
        setMode('success')
        localStorage.setItem('auth_token', data.token)
        return
      }

      // 🔹 Código incorreto, expirado ou outro status
      if (data.status === 'invalid_code') {
        console.warn('Código incorreto.')
      } else if (data.status === 'expired') {
        console.warn('Código expirado.')
      } else if (data.status === 'already_verified') {
        console.warn('Conta já verificada.')
        setSuccessMode('signup')
        setMode('success')
        return
      } else {
        console.warn('Erro ao verificar:', data.message)
      }

      // 🔴 Exibe o erro visual (shake + mensagem)
      setCodeError(true)
      const container = document.querySelector('.code-inputs')
      container?.classList.add('shake')
      setTimeout(() => container?.classList.remove('shake'), 400)
    } catch (error) {
      console.error('Erro ao verificar código:', error)
      setCodeError(true)
    }
  }



  const handleNewPassword = async () => {
    if (isResetLoading) return // 🔒 evita clique duplo
    setIsResetLoading(true)

    const token = localStorage.getItem('reset_token')
    if (!token) {
      await MySwal.fire({
        icon: 'error',
        title: 'Sessão expirada',
        text: 'O tempo para redefinir sua senha expirou. Solicite um novo código.',
        confirmButtonColor: '#00B4D8',
        background: '#1E1E1E',
        color: '#FFF',
      })
      setMode('recover')
      setIsResetLoading(false)
      return
    }

    if (!newPassword || !confirmNewPassword) {
      shakeField('input-new-password')
      setIsResetLoading(false)
      return
    }

    if (newPassword !== confirmNewPassword) {
      shakeField('input-confirm-new-password')
      setIsResetLoading(false)
      return
    }

    try {
      const response = await fetch('https://simuladorevalida.com/api/v1/login/reset_password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, new_password: newPassword }),
      })

      const data = await response.json()

      if (data.status === 'success') {
        localStorage.removeItem('reset_token')
        setSuccessMode('recovery')
        setMode('success')
      } else {
        await MySwal.fire({
          icon: 'error',
          title: 'Erro',
          text: data.message || 'Não foi possível redefinir a senha.',
          confirmButtonColor: '#00B4D8',
          background: '#1E1E1E',
          color: '#FFF',
        })
      }
    } catch (err) {
      console.error(err)
      await MySwal.fire({
        icon: 'error',
        title: 'Falha de conexão',
        text: 'Tente novamente mais tarde.',
        confirmButtonColor: '#00B4D8',
        background: '#1E1E1E',
        color: '#FFF',
      })
    } finally {
      // ✅ sempre reativa o botão, mesmo em caso de erro
      setIsResetLoading(false)
    }
  }



  const resetForm = () => {
    setEmail('')
    setPassword('')
    setName('')
    setConfirmPassword('')
    setNewPassword('')
    setConfirmNewPassword('')
    setShowPassword(false)
    setShowConfirmPassword(false)
    setEmailTouched(false)
    setEmailFocused(false)
    setConfirmPasswordTouched(false)
    setConfirmNewPasswordTouched(false)
    setConfirmPasswordFocused(false)
    setConfirmNewPasswordFocused(false)
  }



  const backToLogin = () => {
    resetForm()
    setMode('login')
  }

  if (isVerifyingToken) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
        <LogoLoading />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-body-secondary mt-3"
        >
          Verificando sessão...
        </motion.p>
      </div>
    )
  }


  return (
    <div className="login-wrapper position-relative">

      {/* ✅ Toast centralizado no topo da tela */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.title}
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{
              duration: 0.5,
              ease: [0.25, 0.1, 0.25, 1], // curva de deslize suave
            }}
            className="position-fixed top-0 start-50 translate-middle-x mt-3"
            style={{ zIndex: 2000 }}
          >
            <CToast
              visible
              color={toast.color}
              className={`text-white shadow-lg border-0 bg-opacity-75 bg-${toast.color}`}
            >
              <CToastHeader
                closeButton={false}
                className="bg-transparent border-0 text-white"
              >
                <strong className="me-auto">{toast.title}</strong>
              </CToastHeader>
              <CToastBody>{toast.message}</CToastBody>
            </CToast>
          </motion.div>
        )}
      </AnimatePresence>

      
      <BackgroundPlasma />
      <div className="login-overlay" />

      <div className="login-content d-flex align-items-center justify-content-center min-vh-100 position-relative">
        <CContainer>
          <CRow className="justify-content-center">
            <CCol md={6} lg={4}>
              <motion.div
                ref={cardRef}
                initial={{ opacity: 0, scale: 0.9, y: 30, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1.2 }}
                className="spotlight-wrapper"
              >
                <div className="spotlight" ref={spotlightRef}></div>

                <CCard className="glass-card p-4 shadow-lg position-relative overflow-hidden">
                  <CCardBody>                    
                    <AnimatePresence mode="wait">
                      {mode === 'login' && (
                        <motion.div
                          key="login"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {renderHeader('Entre na sua conta', 'Continue sua jornada médica')}

                          {/* 🔹 Botão de Login Google */}
                          <div ref={googleButtonRef} className="w-100 d-flex justify-content-center mb-3"></div>

                          <div className="divider text-center my-3">
                            <span>OU</span>
                          </div>

                          <CForm>
                            <CInputGroup className="mb-3 input-glass" id="input-login-email">
                              <CInputGroupText className="input-icon-glass">
                                <Mail size={18} />
                              </CInputGroupText>
                              <CFormInput
                                type="email"
                                placeholder="Digite seu e-mail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value.toLowerCase())}
                                onFocus={() => setEmailFocused(true)}   // 👉 reseta o estado visual enquanto digita
                                onBlur={() => {
                                  setEmailFocused(false)
                                  setEmailTouched(true)
                                }}
                                invalid={emailTouched && !emailFocused && email !== '' && !isValidEmail(email)}
                              />
                            </CInputGroup>

                            {emailTouched && !emailFocused && email !== '' && !isValidEmail(email) && (
                              <p className="text-danger text-center small mt-2 mb-2">
                                Digite um e-mail válido
                              </p>
                            )}



                            <CInputGroup className="mb-4 input-glass" id="input-login-password">
                              <CInputGroupText className="input-icon-glass">
                                <Lock size={18} />
                              </CInputGroupText>
                              <CFormInput
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Sua senha"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                              />
                              <CInputGroupText
                                className="input-icon-glass toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                              </CInputGroupText>
                            </CInputGroup>

                            <CButton
                              color="info"
                              className="w-100 text-white mb-3"
                              onClick={handleLogin}
                            >
                              Entrar
                            </CButton>
                          </CForm>

                          <div className="text-center">
                            <a
                              href="#"
                              onClick={(e) => {
                                e.preventDefault()
                                resetForm()
                                setMode('recover')
                              }}
                              className="text-body-secondary small d-block mb-2"
                            >
                              Esqueci minha senha
                            </a>
                            <a
                              href="#"
                              onClick={(e) => {
                                e.preventDefault()
                                resetForm()
                                setMode('register')
                              }}
                              className="text-body-secondary small"
                            >
                              Não tem uma conta? <strong>Criar conta</strong>
                            </a>
                          </div>
                        </motion.div>
                      )}

                      {mode === 'register' && (
                        <motion.div
                          key="register"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {renderHeader('Crie sua conta', 'Junte-se à comunidade médica')}

                          <CForm>
                            <CInputGroup className="mb-3 input-glass" id="input-name">
                              <CInputGroupText className="input-icon-glass">
                                <User size={18} />
                              </CInputGroupText>
                              <CFormInput
                                type="text"
                                placeholder="Seu nome completo"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                              />
                            </CInputGroup>

                            <CInputGroup className="mb-3 input-glass" id="input-email">
                              <CInputGroupText className="input-icon-glass">
                                <Mail size={18} />
                              </CInputGroupText>
                              <CFormInput
                                type="email"
                                placeholder="Digite seu e-mail"
                                value={email}
                                onChange={(e) => setEmail(e.target.value.toLowerCase())}
                                onFocus={() => setEmailFocused(true)}   // 👉 reseta o estado visual enquanto digita
                                onBlur={() => {
                                  setEmailFocused(false)
                                  setEmailTouched(true)
                                }}
                                invalid={emailTouched && !emailFocused && email !== '' && !isValidEmail(email)}
                              />
                            </CInputGroup>
                            {emailTouched && !emailFocused && email !== '' && !isValidEmail(email) && (
                              <p className="text-danger text-center small mt-2 mb-2">
                                Digite um e-mail válido
                              </p>
                            )}

                            {/* 🔹 Senha */}
                            <CInputGroup className="mb-3 input-glass" id="input-password">
                              <CInputGroupText className="input-icon-glass">
                                <Lock size={18} />
                              </CInputGroupText>
                              <CFormInput
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Crie uma senha"
                                value={password}
                                onChange={(e) => {
                                  const newValue = e.target.value
                                  setPassword(newValue)

                                  // Marca que o usuário digitou algo
                                  if (newValue.length > 0) setPasswordTouched(true)

                                  // Remove o erro assim que ficar válida
                                  if (passwordError && newValue.length >= 6) {
                                    setPasswordError(null)
                                  }
                                }}
                                onBlur={() => {
                                  // Só valida se o usuário tiver digitado algo
                                  if (passwordTouched && password.length > 0 && password.length < 6) {
                                    setPasswordError('A senha deve ter no mínimo 6 caracteres.')
                                  } else {
                                    setPasswordError(null)
                                  }
                                }}
                                onFocus={() => {
                                  // Limpa o erro ao focar novamente
                                  if (passwordError) setPasswordError(null)
                                }}
                                invalid={!!passwordError}
                              />
                              <CInputGroupText
                                className="input-icon-glass toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                              </CInputGroupText>
                            </CInputGroup>

                            {passwordError && (
                              <p className="text-danger text-center small mt-2 mb-2">{passwordError}</p>
                            )}




                            {/* 🔹 Confirmar senha */}
                            <CInputGroup className="mb-4 input-glass" id="input-confirm">
                              <CInputGroupText className="input-icon-glass">
                                <Lock size={18} />
                              </CInputGroupText>
                              <CFormInput
                                type={showConfirmPassword ? 'text' : 'password'}
                                placeholder="Confirme sua senha"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                onFocus={() => setConfirmPasswordFocused(true)}  // ✅ limpa o erro enquanto digita
                                onBlur={() => {
                                  setConfirmPasswordFocused(false)
                                  setConfirmPasswordTouched(true)
                                }}
                                invalid={
                                  confirmPasswordTouched &&
                                  !confirmPasswordFocused &&
                                  confirmPassword !== '' &&
                                  confirmPassword !== password
                                }
                              />
                              <CInputGroupText
                                className="input-icon-glass toggle-password"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              >
                                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                              </CInputGroupText>
                            </CInputGroup>

                            {confirmPasswordTouched &&
                              !confirmPasswordFocused &&
                              confirmPassword !== '' &&
                              confirmPassword !== password && (
                                <p className="text-danger text-center small mt-2 mb-2">
                                  As senhas não coincidem
                                </p>
                              )}


                            <CButton
                              color="info"
                              className="w-100 text-white mb-3"
                              onClick={handleSignUp}
                              disabled={isSignUpLoading}
                            >
                              {isSignUpLoading ? (
                                <>
                                  <CSpinner size="sm" variant="grow" color="light" /> Criando conta...
                                </>
                              ) : (
                                'Criar conta'
                              )}
                            </CButton>


                            <div className="text-center mt-4">
                              <CButton
                                color="light"
                                variant="ghost"
                                className="btn-back"
                                onClick={backToLogin}
                              >
                                <ArrowLeft size={14} className="me-2" /> Voltar ao login
                              </CButton>
                            </div>
                          </CForm>
                        </motion.div>
                      )}

                      {mode === 'recover' && (
                        <motion.div
                          key="recover"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {renderHeader(
                            'Recuperar senha',
                            'Enviaremos um código ao seu e-mail',
                          )}

                          <CForm>
                            <CInputGroup className="mb-3 input-glass" id="input-recover-email">
                              <CInputGroupText className="input-icon-glass">
                                <Mail size={18} />
                              </CInputGroupText>
                              <CFormInput
                                type="email"
                                placeholder="Digite seu e-mail"
                                value={email}
                                onChange={(e) => {
                                  const value = e.target.value.toLowerCase()
                                  setEmail(value)
                                  // ✅ Se o e-mail já estava inválido e agora é válido, remove o erro
                                  if (emailTouched && isValidEmail(value)) {
                                    setEmailTouched(false)
                                  }
                                }}
                                onFocus={() => setEmailFocused(true)}
                                onBlur={() => {
                                  setEmailFocused(false)
                                  setEmailTouched(true)
                                }}
                                invalid={emailTouched && !emailFocused && email !== '' && !isValidEmail(email)}
                              />
                            </CInputGroup>
                            {emailTouched && !emailFocused && email !== '' && !isValidEmail(email) && (
                              <p className="text-danger text-center small mt-2 mb-2">
                                Digite um e-mail válido
                              </p>
                            )}

                            <CButton
                              color="info"
                              className="w-100 text-white mb-3"
                              onClick={handleRecoverPassword}
                              disabled={isRecoverLoading}
                            >
                              {isRecoverLoading ? (
                                <>
                                  <CSpinner size="sm" variant="grow" color="light" /> Enviando...
                                </>
                              ) : (
                                'Enviar código'
                              )}
                            </CButton>


                            <div className="text-center mt-4">
                              <CButton
                                color="light"
                                variant="ghost"
                                className="btn-back"
                                onClick={backToLogin}
                              >
                                <ArrowLeft size={14} className="me-2" /> Voltar ao login
                              </CButton>
                            </div>
                          </CForm>
                        </motion.div>
                      )}

                      {mode === 'verify-code' && (
                        <motion.div
                          key="verify-code"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {renderHeader(
                            'Confirme seu código',
                            'Digite o código de 6 dígitos enviado por e-mail',
                          )}

                          <CodeInput length={6} onComplete={handleVerifyCode} />
                          {codeError && (
                            <p className="text-danger text-center small mt-3">
                              Código inválido. Verifique e tente novamente.
                            </p>
                          )}

                          <div className="text-center mt-4">
                            <CButton
                              color="light"
                              variant="ghost"
                              className="btn-back"
                              onClick={backToLogin}
                            >
                              <ArrowLeft size={14} className="me-2" /> Voltar ao login
                            </CButton>
                          </div>
                        </motion.div>
                      )}

                      {mode === 'verify-signup' && (
                        <motion.div
                          key="verify-signup"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {renderHeader(
                            'Confirme seu e-mail',
                            'Digite o código de 6 dígitos recebido no seu e-mail',
                          )}

                          <CodeInput length={6} onComplete={handleVerifySignupCode} />
                          {codeError && (
                            <p className="text-danger text-center small mt-3">
                              Código inválido. Verifique e tente novamente.
                            </p>
                          )}

                          <div className="text-center mt-4">
                            <CButton
                              color="light"
                              variant="ghost"
                              className="btn-back"
                              onClick={backToLogin}
                            >
                              <ArrowLeft size={14} className="me-2" /> Voltar ao login
                            </CButton>
                          </div>
                        </motion.div>
                      )}

                      {mode === 'new-password' && (
                        <motion.div
                          key="new-password"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.3 }}
                        >
                          {renderHeader('Defina uma nova senha', 'Crie uma senha segura')}

                          <CForm>
                            {/* 🔹 Nova senha */}
                            <CInputGroup className="mb-3 input-glass" id="input-new-password">
                              <CInputGroupText className="input-icon-glass">
                                <Lock size={18} />
                              </CInputGroupText>
                              <CFormInput
                                id="input-new-password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Sua nova senha"
                                value={newPassword}
                                onChange={(e) => {
                                  const value = e.target.value
                                  setNewPassword(value)

                                  // Marca que o usuário digitou algo
                                  if (value.length > 0) setPasswordTouched(true)

                                  // ✅ Remove erro ao corrigir
                                  if (passwordError && value.length >= 6) setPasswordError(null)
                                }}
                                onBlur={() => {
                                  // Só valida se o usuário tiver digitado algo
                                  if (passwordTouched && newPassword.length > 0 && newPassword.length < 6) {
                                    setPasswordError('A senha deve ter no mínimo 6 caracteres.')
                                  } else {
                                    setPasswordError(null)
                                  }
                                }}
                                onFocus={() => {
                                  // Limpa o erro ao focar novamente
                                  if (passwordError) setPasswordError(null)
                                }}
                                invalid={!!passwordError}
                              />
                              <CInputGroupText
                                className="input-icon-glass toggle-password"
                                onClick={() => setShowPassword(!showPassword)}
                              >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                              </CInputGroupText>
                            </CInputGroup>

                            {passwordError && (
                              <p className="text-danger text-center small mt-2 mb-2">{passwordError}</p>
                            )}


                            {/* 🔹 Confirmar nova senha */}
                            <CInputGroup className="mb-4 input-glass" id="input-confirm-new-password">
                              <CInputGroupText className="input-icon-glass">
                                <Lock size={18} />
                              </CInputGroupText>
                              <CFormInput
                                id="input-confirm-new-password"
                                type={showConfirmPassword ? 'text' : 'password'}
                                placeholder="Confirme sua nova senha"
                                value={confirmNewPassword}
                                onChange={(e) => setConfirmNewPassword(e.target.value)}
                                onFocus={() => setConfirmNewPasswordFocused(true)}
                                onBlur={() => {
                                  setConfirmNewPasswordFocused(false)
                                  setConfirmNewPasswordTouched(true)
                                }}
                                invalid={
                                  confirmNewPasswordTouched &&
                                  !confirmNewPasswordFocused &&
                                  confirmNewPassword !== '' &&
                                  confirmNewPassword !== newPassword
                                }
                              />
                              <CInputGroupText
                                className="input-icon-glass toggle-password"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              >
                                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                              </CInputGroupText>
                            </CInputGroup>

                            {confirmNewPasswordTouched &&
                              !confirmNewPasswordFocused &&
                              confirmNewPassword !== '' &&
                              confirmNewPassword !== newPassword && (
                                <p className="text-danger text-center small mt-2 mb-2">
                                  As senhas não coincidem
                                </p>
                              )}

                            <CButton
                              color="info"
                              className="w-100 text-white mb-3"
                              onClick={handleNewPassword}
                              disabled={isResetLoading}
                            >
                              {isResetLoading ? (
                                <>
                                  <CSpinner size="sm" variant="grow" color="light" /> Atualizando...
                                </>
                              ) : (
                                'Atualizar senha'
                              )}
                            </CButton>


                            <div className="text-center mt-4">
                              <CButton
                                color="light"
                                variant="ghost"
                                className="btn-back"
                                onClick={() => {
                                  const storedEmail = localStorage.getItem('user_email') || ''
                                  resetForm()
                                  setEmail(storedEmail)
                                  setMode('login')
                                }}
                              >
                                <ArrowLeft size={14} className="me-2" /> Voltar ao login
                              </CButton>
                            </div>
                          </CForm>
                        </motion.div>
                      )}


                      {mode === 'success' && (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, y: 20, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -20 }}
                          transition={{ duration: 0.6 }}
                          className="text-center"
                        >
                          {successMode === 'login' ? (
                            // 🔹 CASO LOGIN → mostra apenas o logo animado
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.8 }}
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                height: '100%',         // 🔹 ocupa toda a altura do card
                                minHeight: '300px',     // 🔹 altura mínima pra garantir centralização
                              }}
                            >
                              <LogoLoading />

                              <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1, duration: 0.6 }}
                                className="text-body-secondary mt-3"
                              >
                                Redirecionando para a plataforma...
                              </motion.p>
                            </motion.div>
                          ) : (
                            // 🔹 CASOS signup / recovery → mensagens visuais e botão
                            <>
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                                className="mb-4"
                              >
                                <div className="success-icon">
                                  <CheckCircle size={80} className="text-success" />
                                </div>
                              </motion.div>

                              <h5 className="mb-2">
                                {successMode === 'signup' && 'Conta criada com sucesso!'}
                                {successMode === 'recovery' && 'Senha alterada com sucesso!'}
                              </h5>

                              <p className="text-body-secondary mb-4">
                                {successMode === 'signup' &&
                                  'Sua conta foi criada e está pronta para usar'}
                                {successMode === 'recovery' &&
                                  'Sua senha foi alterada com segurança'}
                              </p>

                              <CButton
                                color="info"
                                className="w-100 text-white"
                                onClick={() => {
                                  const storedEmail = localStorage.getItem('user_email') || ''
                                  resetForm()
                                  setEmail(storedEmail)
                                  setMode('login')
                                }}
                              >
                                {successMode === 'signup' ? 'Fazer login' : 'Voltar ao Login'}
                              </CButton>
                            </>
                          )}
                        </motion.div>
                      )}


                    </AnimatePresence>
                  </CCardBody>
                </CCard>
              </motion.div>
            </CCol>
          </CRow>
        </CContainer>
      </div>
    </div>
  )
}

export default LoginFull
