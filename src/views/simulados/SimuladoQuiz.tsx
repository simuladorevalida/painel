import React, { useState, useEffect, useRef } from 'react'
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CProgress,
  CButton,
  CBadge,
  CDropdown,
  CDropdownMenu,
  CDropdownItem,
  CDropdownToggle,
  CModal,
  CModalHeader,
  CModalTitle,
  CModalBody,
  CTooltip,
  CToast,
  CToastBody,
  CNav,  
  CNavLink,
  CNavItem,  
  CTabContent,
  CTabPane,
} from '@coreui/react-pro'
import CIcon from '@coreui/icons-react'
import {
  cilArrowLeft,
  cilArrowRight,
  cilShareAlt,
  cilClock,
  cilHeart,
  cilVolumeHigh,
  cilVolumeOff,
  cilMenu,
  cilCopy,
  cibWhatsapp,
  cibTelegramPlane,
  cilVideo,
  cilCommentBubble,
  cilLightbulb,
  cilPenAlt,
  cilStar,
} from '@coreui/icons'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, Variants } from 'framer-motion'
import './simulados.scss'
import LogoLoading from '../../components/LogoLoading'
import StreakCelebration from '../../components/streak/StreakCelebration'
import { useStreak } from '../../components/streak/useStreak'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      delay: i * 0.1,
      ease: 'easeOut',
    },
  }),
}

export const DropdownShare = ({ handleShare }: { handleShare: (type: string) => void }) => {
  return (
    <CDropdown direction="dropend">
      <CDropdownToggle
        color="light"
        variant="ghost"
        className="btn-action-icon border-0 p-2 d-flex align-items-center justify-content-center rounded-circle"
        title="Compartilhar questão"
      >
        <CIcon icon={cilShareAlt} className="text-body-secondary h5 mb-0" />
      </CDropdownToggle>
      <CDropdownMenu className="shadow-sm">
        <CDropdownItem as="button" onClick={() => handleShare('copy')}>
          <CIcon icon={cilCopy} /> Copiar link
        </CDropdownItem>
        <CDropdownItem as="button" onClick={() => handleShare('whatsapp')}>
          <CIcon icon={cibWhatsapp} className="text-success"/> WhatsApp
        </CDropdownItem>
        <CDropdownItem as="button" onClick={() => handleShare('telegram')}>
          <CIcon icon={cibTelegramPlane} className="text-primary"/> Telegram
        </CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  )
}

// Estrutura base da questão
interface Alternative {
  id: number
  texto: string
}

interface Question {
  id: number
  dificuldade: string
  enunciado: string
  alternativas: Alternative[]
  correta: number
  comentario?: string
  videoUrl?: string
}

const mockQuestions: Question[] = [
  {
    id: 1,
    enunciado:
      'A médica de uma penitenciária avalia homem de 26 anos com prurido noturno há 2 dias. Foram identificadas pápulas eritematosas em prega de braços e joelhos. Qual a conduta adequada?',
    dificuldade: 'médio',
    alternativas: [
      { id: 1, texto: 'Aumentar tempo de banho de sol e usar fluconazol semanal' },
      { id: 2, texto: 'Restringir visitas e usar ivermectina 6mg, repetir em 15 dias' },
      { id: 3, texto: 'Higienizar roupas e usar ivermectina conforme peso, repetir em 15 dias' },
      { id: 4, texto: 'Isolar paciente e usar sprays inseticidas e fumigantes' },
    ],
    correta: 3,
    comentario:
      'A escabiose (sarna) é causada por Sarcoptes scabiei. O tratamento indicado é ivermectina oral 200 mcg/kg, repetir em 15 dias, e higienização das roupas e roupas de cama.',
    videoUrl: 'https://www.youtube.com/watch?v=ss_LXmnp3sE',
  },
  {
    id: 2,
    enunciado:
      ' Qual a conduta adequada?',
    dificuldade: 'difícil',
    alternativas: [
      { id: 1, texto: 'Aumentar tempo de banho de sol e usar fluconazol semanal' },
      { id: 2, texto: 'Restringir visitas e usar ivermectina 6mg, repetir em 15 dias' },
      { id: 3, texto: 'Higienizar roupas e usar ivermectina conforme peso, repetir em 15 dias' },
      { id: 4, texto: 'Isolar paciente e usar sprays inseticidas e fumigantes' },
    ],
    correta: 3,
    comentario:
      'A escabiose (sarna) é causada por Sarcoptes scabiei. O tratamento indicado é ivermectina oral 200 mcg/kg, repetir em 15 dias, e higienização das roupas e roupas de cama.',
    videoUrl: 'https://www.youtube.com/watch?v=ss_LXmnp3sE',
  },
  {
    id: 3,
    enunciado:
      ' Qual a conduta adequada?',
    dificuldade: 'fácil',
    alternativas: [
      { id: 1, texto: 'Aumentar tempo de banho de sol e usar fluconazol semanal' },
      { id: 2, texto: 'Restringir visitas e usar ivermectina 6mg, repetir em 15 dias' },
      { id: 3, texto: 'Higienizar roupas e usar ivermectina conforme peso, repetir em 15 dias' },
      { id: 4, texto: 'Isolar paciente e usar sprays inseticidas e fumigantes' },
    ],
    correta: 3,
    comentario:
      'A escabiose (sarna) é causada por Sarcoptes scabiei. O tratamento indicado é ivermectina oral 200 mcg/kg, repetir em 15 dias, e higienização das roupas e roupas de cama.',
    videoUrl: 'https://www.youtube.com/watch?v=ss_LXmnp3sE',
  },
  {
    id: 4,
    enunciado:
      ' Qual a conduta adequada?',
    dificuldade: 'médio',
    alternativas: [
      { id: 1, texto: 'Aumentar tempo de banho de sol e usar fluconazol semanal' },
      { id: 2, texto: 'Restringir visitas e usar ivermectina 6mg, repetir em 15 dias' },
      { id: 3, texto: 'Higienizar roupas e usar ivermectina conforme peso, repetir em 15 dias' },
      { id: 4, texto: 'Isolar paciente e usar sprays inseticidas e fumigantes' },
    ],
    correta: 3,
    comentario:
      'A escabiose (sarna) é causada por Sarcoptes scabiei. O tratamento indicado é ivermectina oral 200 mcg/kg, repetir em 15 dias, e higienização das roupas e roupas de cama.',
    videoUrl: 'https://www.youtube.com/watch?v=ss_LXmnp3sE',
  },
  {
    id: 5,
    enunciado:
      ' Qual a conduta adequada?',
    dificuldade: 'médio',
    alternativas: [
      { id: 1, texto: 'Aumentar tempo de banho de sol e usar fluconazol semanal' },
      { id: 2, texto: 'Restringir visitas e usar ivermectina 6mg, repetir em 15 dias' },
      { id: 3, texto: 'Higienizar roupas e usar ivermectina conforme peso, repetir em 15 dias' },
      { id: 4, texto: 'Isolar paciente e usar sprays inseticidas e fumigantes' },
    ],
    correta: 3,
    comentario:
      'A escabiose (sarna) é causada por Sarcoptes scabiei. O tratamento indicado é ivermectina oral 200 mcg/kg, repetir em 15 dias, e higienização das roupas e roupas de cama.',
    videoUrl: 'https://www.youtube.com/watch?v=ss_LXmnp3sE',
  },
  {
    id: 6,
    enunciado:
      ' Qual a conduta adequada?',
    dificuldade: 'fácil',
    alternativas: [
      { id: 1, texto: 'Aumentar tempo de banho de sol e usar fluconazol semanal' },
      { id: 2, texto: 'Restringir visitas e usar ivermectina 6mg, repetir em 15 dias' },
      { id: 3, texto: 'Higienizar roupas e usar ivermectina conforme peso, repetir em 15 dias' },
      { id: 4, texto: 'Isolar paciente e usar sprays inseticidas e fumigantes' },
    ],
    correta: 3,
    comentario:
      'A escabiose (sarna) é causada por Sarcoptes scabiei. O tratamento indicado é ivermectina oral 200 mcg/kg, repetir em 15 dias, e higienização das roupas e roupas de cama.',
    videoUrl: 'https://www.youtube.com/watch?v=ss_LXmnp3sE',
  },
]

const SimuladoQuiz: React.FC = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [questions, setQuestions] = useState<Question[]>([])
  const [current, setCurrent] = useState(0)
  const q = questions[current] || null
  const [selected, setSelected] = useState<number | null>(null)
  const [confirmed, setConfirmed] = useState(false)
  const [feedback, setFeedback] = useState<string | null>(null)
  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [timeLeft, setTimeLeft] = useState(60 * 60) // 1h de simulado
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const [showNavModal, setShowNavModal] = useState(false)
  const [position, setPosition] = useState({ 
    x: window.innerWidth - 80, // canto direito (com margem)
    y: window.innerHeight - 100 // parte inferior (com margem)
  })
  const [dragging, setDragging] = useState(false)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const clickAudio = useRef<HTMLAudioElement | null>(null)
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)
  const [showToast, setShowToast] = useState(false)
  const [showAnalysisModal, setShowAnalysisModal] = useState(false)
  const [_selectedConfidence, setSelectedConfidence] = useState<'certain' | 'doubt' | 'intuition' | null>(null)
  const [activeTab, setActiveTab] = useState<'comentario' | 'video'>('comentario')
  const MySwal = withReactContent(Swal)

  // 🧩 atualizar comentario da pergunta
  const [showCommentModal, setShowCommentModal] = useState(false)
  const [userSuggestion, setUserSuggestion] = useState('')

  // 🧩 comentarios dos usuarios
  const [comments, setComments] = useState<any[]>([])
  const [newComment, setNewComment] = useState('')
  const userAvatar = localStorage.getItem('avatar') || ''
  const [userId] = useState(localStorage.getItem('user_id') || 'anon')
  const userName = localStorage.getItem('user_name') || 'Usuário'

  
  // 🧩 novo estado para guardar feedback e comentários
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({})
  const [questionFeedback, setQuestionFeedback] = useState<
    Record<number, { feedback: string; comentario?: string }>
  >({})

  // 🎮 Gamificação
  const [points, setPoints] = useState(0)
  const { streak, showCelebration, onCorrectAnswer, onIncorrectAnswer, hideCelebration } = useStreak()


  useEffect(() => {
    // restaura pontuação salva
    const savedPoints = localStorage.getItem('quizPoints')
    if (savedPoints) setPoints(Number(savedPoints))
  }, [])

  useEffect(() => {
    // salva pontuação sempre que muda
    localStorage.setItem('quizPoints', String(points))
  }, [points])




  // Controle de tamanho da fonte (com persistência no localStorage)
  const [fontScale, setFontScale] = useState(() => {
    const saved = localStorage.getItem('fontScale')
    return saved ? parseFloat(saved) : 1 // padrão 1rem
  })

  useEffect(() => {
        clickAudio.current = new Audio('./sounds/modern-click.wav')
        clickAudio.current.volume = 0.2
      }, [])

  const playClickSound = () => {
    if (isMobile || !clickAudio.current) return // 🚫 não toca no mobile
    clickAudio.current.currentTime = 0
    clickAudio.current.play().catch(() => {})
  }

  const playSound = (type: 'correct' | 'incorrect' | 'click' | 'favorite') => {
    if (!soundEnabled || isMobile) return // 🚫 bloqueia som em mobile

    try {
      // @ts-expect-error - webkitAudioContext para compatibilidade com Safari
      const audioContext = new (window.AudioContext || window.webkitAudioContext)()
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()

      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)

      switch (type) {
        case 'correct':
          oscillator.frequency.setValueAtTime(800, audioContext.currentTime)
          oscillator.frequency.setValueAtTime(1000, audioContext.currentTime + 0.1)
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
          oscillator.start(audioContext.currentTime)
          oscillator.stop(audioContext.currentTime + 0.3)
          break
        case 'incorrect':
          oscillator.frequency.setValueAtTime(300, audioContext.currentTime)
          oscillator.frequency.setValueAtTime(200, audioContext.currentTime + 0.1)
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4)
          oscillator.start(audioContext.currentTime)
          oscillator.stop(audioContext.currentTime + 0.4)
          break
        case 'click':
          oscillator.frequency.setValueAtTime(600, audioContext.currentTime)
          gainNode.gain.setValueAtTime(0.2, audioContext.currentTime)
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
          oscillator.start(audioContext.currentTime)
          oscillator.stop(audioContext.currentTime + 0.1)
          break
        case 'favorite':
          oscillator.frequency.setValueAtTime(900, audioContext.currentTime)
          oscillator.frequency.setValueAtTime(1200, audioContext.currentTime + 0.05)
          gainNode.gain.setValueAtTime(0.2, audioContext.currentTime)
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2)
          oscillator.start(audioContext.currentTime)
          oscillator.stop(audioContext.currentTime + 0.2)
          break
      }
    } catch (error) {
      console.log('Som não disponível neste navegador')
    }
  }


  // Salva sempre que o usuário altera
  useEffect(() => {
    localStorage.setItem('fontScale', fontScale.toString())
  }, [fontScale])

  // Funções de ajuste
  const increaseFont = () => setFontScale((prev) => Math.min(prev + 0.1, 1.5))
  const decreaseFont = () => setFontScale((prev) => Math.max(prev - 0.1, 0.7))  


  // Inicia o arrasto
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setDragging(true)
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    setOffset({
        x: clientX - position.x,
        y: clientY - position.y,
    })
  }
  
  const [answered, setAnswered] = useState<Set<number>>(new Set())
  
  // 🧩 Atualiza o getStatus (sem mudanças)
  const getStatus = (i: number): 'current' | 'answered' | 'unanswered' => {
    if (i === current) return 'current'
    if (answered.has(i)) return 'answered'
    return 'unanswered'
  }

  // Move o botão conforme o arrasto
  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!dragging) return
    // 🚫 Evita o erro "Unable to preventDefault inside passive event listener"
    // e mantém o arraste funcional
    if ('touches' in e) {
      e.stopPropagation() // evita conflito com rolagem
    }
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY

    setPosition({
      x: Math.max(0, Math.min(window.innerWidth - 70, clientX - offset.x)),
      y: Math.max(0, Math.min(window.innerHeight - 70, clientY - offset.y)),
    })
  }
   // Finaliza o arrasto
  const handleTouchEnd = () => setDragging(false)

  // salva posição ao soltar
  useEffect(() => {
    if (!dragging) {
      localStorage.setItem('quizNavPos', JSON.stringify(position))
    }
  }, [dragging])
  // Assim o botão sempre “se adapta” se o usuário girar o celular.
  useEffect(() => {
    const saved = localStorage.getItem('quizNavPos')
    if (saved) {
      const pos = JSON.parse(saved)
      // garante que o botão nunca fique fora da tela
      setPosition({
        x: Math.min(pos.x, window.innerWidth - 70),
        y: Math.min(pos.y, window.innerHeight - 70),
      })
    }
  }, [])

  useEffect(() => {
    const handleResize = () => {
      setPosition((p) => ({
        x: Math.min(p.x, window.innerWidth - 70),
        y: Math.min(p.y, window.innerHeight - 70),
      }))
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])



  // carregar questões simuladas
  useEffect(() => {
    // Espera tempo suficiente para o LogoLoading terminar (2.5s)
    const timer = setTimeout(() => setQuestions(mockQuestions), 2500)
    return () => clearTimeout(timer)
  }, [])

  // Timer
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => Math.max(t - 1, 0))
    }, 1000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [])

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h > 0 ? `${h}:` : ''}${m.toString().padStart(2, '0')}:${s
      .toString()
      .padStart(2, '0')}`
  }

  // 🚫 Impede responder novamente
  const handleSelect = (id: number) => {
    if (answered.has(current)) return
    if (!confirmed) {
      setSelected(id)
      playSound('click')
    }
  }


  // 🧠 Confirma resposta
  const handleConfirm = () => {
    if (!selected) return
    const correct = questions[current].correta
    const acertou = selected === correct
    const feedbackMsg = acertou ? 'Correto!' : 'Incorreto!'
    const comentario = questions[current].comentario

    setConfirmed(true)
    setFeedback(feedbackMsg)
    setAnswered((prev) => new Set(prev).add(current))
    setUserAnswers((prev) => ({ ...prev, [current]: selected })) // ✅ salva resposta
    setQuestionFeedback((prev) => ({
      ...prev,
      [current]: { feedback: feedbackMsg, comentario },
    })) // ✅ salva feedback e comentário

    playSound(acertou ? 'correct' : 'incorrect')
    
    // 🎮 Atualiza pontuação e streak
    if (acertou) {
      setPoints((p) => p + 10)
      onCorrectAnswer()  // ativa streak
    } else {
      setPoints((p) => Math.max(p - 2, 0))
      onIncorrectAnswer() // reseta streak
    }

  }


  // 🧩 Quando muda de questão
  useEffect(() => {
    if (answered.has(current)) {
      setSelected(userAnswers[current])
      setConfirmed(true)

      const saved = questionFeedback[current]
      if (saved) {
        setFeedback(saved.feedback)
      }
    } else {
      setSelected(null)
      setConfirmed(false)
      setFeedback(null)
    }
  }, [current])


  const handleAnalysisConfirm = (confidence: 'certain' | 'doubt' | 'intuition') => {
    setSelectedConfidence(confidence)
    setShowAnalysisModal(false)

    // ✅ Aqui podemos registrar o nível de confiança do usuário
    console.log('Confiança selecionada:', confidence)
    
    // Agora confirma a resposta normalmente
    handleConfirm()
  }




  const handleNext = () => {
    if (answered.size === questions.length) return // tudo respondido

    // Encontra o índice da próxima questão não respondida
    let nextIndex = current
    for (let i = 1; i <= questions.length; i++) {
      const candidate = (current + i) % questions.length
      if (!answered.has(candidate)) {
        nextIndex = candidate
        break
      }
    }

    // Atualiza a questão atual
    setCurrent(nextIndex)

    // Se a nova questão já tiver feedback salvo (ex: usuário voltou antes)
    if (answered.has(nextIndex)) {
      const saved = questionFeedback[nextIndex]
      if (saved) {
        setSelected(userAnswers[nextIndex])
        setConfirmed(true)
        setFeedback(saved.feedback)
      }
    } else {
      setSelected(null)
      setConfirmed(false)
      setFeedback(null)
    }
  }
  

  const toggleFavorite = (id: number) => {
    const newFav = new Set(favorites)
    newFav.has(id) ? newFav.delete(id) : newFav.add(id)
    setFavorites(newFav)
    playSound('favorite')
  }
  const handleShare = (type: string) => {
    if (!q) return
    const shareUrl = `${window.location.origin}/questao-compartilhada?question_id=${q.id}`

    switch (type) {
      case 'copy':
        navigator.clipboard.writeText(shareUrl)
        setShowToast(true)
        break


      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(shareUrl)}`, '_blank')
        break

      case 'telegram':
        window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}`, '_blank')
        break

      default:
        break
    }
  }

  const handleSendSuggestion = async () => {
    if (!q) return
    try {
      await fetch('https://seusite.com/api/submit_suggestion.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question_id: q.id,
          suggestion: userSuggestion,
          user_id: localStorage.getItem('user_id') || 'anon',
        }),
      })
      setShowCommentModal(false)
      setUserSuggestion('')
      alert('Sugestão enviada com sucesso! Será revisada pela equipe.')
    } catch (error) {
      console.error(error)
      alert('Erro ao enviar sugestão.')
    }
  }

  
  // controla progresso e animação suave da barra
  const [animatedProgress, setAnimatedProgress] = useState(0)
  const progress = (answered.size / questions.length) * 100

  useEffect(() => {
    const start = animatedProgress
    const end = progress
    const duration = 400 // duração em ms
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const t = Math.min(elapsed / duration, 1)
      const newValue = start + (end - start) * t
      setAnimatedProgress(newValue)
      if (t < 1) requestAnimationFrame(animate)
    }

    requestAnimationFrame(animate)
  }, [progress])


  // Buscar comentários ao abrir a questão
  useEffect(() => {
    if (!q) return
    fetch(`https://seusite.com/api/get_comments.php?question_id=${q.id}`)
      .then((res) => res.json())
      .then(setComments)
  }, [q])

  // Enviar novo comentário
  const handlePostComment = async () => {
    if (!q) return
    const payload = {
      question_id: q.id,
      user_id: userId,
      comment: newComment.trim(),
    }
    await fetch('https://seusite.com/api/post_comment.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    setNewComment('')
    // Atualiza lista
    const res = await fetch(`https://seusite.com/api/get_comments.php?question_id=${q.id}`)
    setComments(await res.json())
  }

  // Curtir comentário
  const handleLike = async (commentId: number) => {
    if (!commentId) return
    await fetch(`https://seusite.com/api/like_comment.php?id=${commentId}`, { method: 'POST' })
    setComments((prev) =>
      prev.map((c) => (c.id === commentId ? { ...c, likes: c.likes + 1 } : c))
    )
  }



  
  if (questions.length === 0) {
    return (
      <div
        className="d-flex flex-column align-items-center justify-content-center text-center"
        style={{
          minHeight: '70vh',
          width: '100%',
        }}
      >
        <LogoLoading /> {/* 👈 substitui o spinner */}

        <motion.h5
          className="text-body-secondary mt-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
        >
          Carregando simulado...
        </motion.h5>
      </div>
    )
  }

  if (!q) return null
  return (
    <>
      {/* Componente de celebração de streak (sempre sobreposto) */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 9999, pointerEvents: 'none' }}>
        <StreakCelebration
          streak={streak}
          isVisible={showCelebration}
          onHide={hideCelebration}
        />
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="quiz-container p-3 p-md-4"
      >
      {/* Cabeçalho */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="d-flex align-items-center justify-content-between mb-4"
      >
        <div className="d-flex align-items-center">
          <CButton
            color="info"
            variant="outline"
            className="me-3"
            onClick={() => {
              playClickSound()
              navigate(-1)
            }}
          >
            <CIcon icon={cilArrowLeft} />
          </CButton>
          <div>
            <h5 className="fw-semibold mb-0">Revalida - 2025-{id}</h5>
            <small className="text-body-secondary">
              Questão {current + 1} de {questions.length}
            </small>
          </div>
        </div>

        <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="d-flex align-items-center gap-3"
          >
            <div className="d-flex align-items-center gap-2">
              <CIcon icon={cilClock} className="text-info" />
              <span className="fw-semibold text-info">{formatTime(timeLeft)}</span>
            </div>
            {/* Pontuação e streak */}
            <div className="d-flex align-items-center gap-3 ms-3">
              <CBadge className="badge bg-warning-gradient">
                <CIcon icon={cilStar} className="me-2" />{points} pts
              </CBadge>
            </div>
            <CButton
              color="light"
              size="sm"
              className="border-0 rounded-circle"
              title={soundEnabled ? 'Desativar som' : 'Ativar som'}
              onClick={() => setSoundEnabled(!soundEnabled)}
            >
              <CIcon icon={soundEnabled ? cilVolumeHigh : cilVolumeOff} />
            </CButton>
          </motion.div>
        </motion.div>


        {/* Botão flutuante para abrir o menu no mobile */}
        <CButton
            color="info"
            className="d-lg-none rounded-circle shadow-sm quiz-nav-btn"
            onClick={() => setShowNavModal(true)}
            style={{
                left: position.x,
                top: position.y,
                position: 'fixed',
                touchAction: 'none',
            }}
            onMouseDown={handleTouchStart}
            onMouseMove={handleTouchMove}
            onMouseUp={handleTouchEnd}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            >
            <CIcon icon={cilMenu} className="text-white" size="lg" />
        </CButton>



        <CModal visible={showNavModal} onClose={() => setShowNavModal(false)} alignment="center">
            <CModalHeader>
                <CModalTitle>Navegação das Questões</CModalTitle>              
            </CModalHeader>
            <CModalBody>
              <div className="quiz-nav-grid">
                {questions.map((_, i) => (
                  <button
                    key={i}
                    className={`nav-qbtn ${getStatus(i)}`}
                    onClick={() => {
                      playSound('click')

                      // Atualiza questão atual
                      setCurrent(i)

                      // Só limpa os estados se for uma nova questão ainda não respondida
                      if (!answered.has(i)) {
                        setSelected(null)
                        setConfirmed(false)
                        setFeedback(null)
                      } else {
                        // Caso a questão já tenha sido respondida, restaura o feedback salvo
                        const saved = questionFeedback[i]
                        if (saved) {
                          setSelected(userAnswers[i])
                          setConfirmed(true)
                          setFeedback(saved.feedback)
                        }
                      }

                      setShowNavModal(false)
                    }}

                  >
                    {i + 1}
                  </button>
                ))}
              </div>

              <div className="quiz-nav-legend mt-3 d-flex justify-content-between flex-wrap text-center" style={{ gap: '0.5rem' }}>
                <div><span className="dot current" /> Atual</div>
                <div><span className="dot answered" /> Respondida</div>
                <div><span className="dot unanswered" /> Não respondida</div>
              </div>
              <div className="d-flex justify-content-center mt-3">              
                <CButton
                  color="danger"
                  className="text-white"
                  onClick={() => {
                    playClickSound()
                    MySwal.fire({
                      title: 'Deseja finalizar o simulado?',
                      text: 'Você não poderá alterar suas respostas depois de finalizar.',
                      icon: 'warning',
                      showCancelButton: true,
                      confirmButtonColor: '#3085d6',
                      cancelButtonColor: '#d33',
                      confirmButtonText: 'Sim, finalizar!',
                      cancelButtonText: 'Cancelar',
                    }).then((result) => {
                      if (result.isConfirmed) {
                        // 🔹 Calcula streaks e monta o objeto
                        const streakHistory: { start: number; end: number; length: number }[] = []
                        let currentStreak = 0
                        let startIndex = 0

                        questions.forEach((q, i) => {
                          const acertou = userAnswers[i] === q.correta
                          if (acertou) {
                            if (currentStreak === 0) startIndex = i
                            currentStreak++
                          } else {
                            if (currentStreak > 0) {
                              streakHistory.push({ start: startIndex, end: i - 1, length: currentStreak })
                              currentStreak = 0
                            }
                          }
                        })
                        if (currentStreak > 0) {
                          streakHistory.push({ start: startIndex, end: questions.length - 1, length: currentStreak })
                        }

                        // 🔹 Salva gabarito e navega
                        const gabaritoData = {
                          questions: questions.map((q, index) => ({
                            ...q,
                            respostaUsuario: userAnswers[index] || 0,
                          })),
                          streakHistory,
                        }
                        localStorage.setItem('quizAnswers', JSON.stringify(gabaritoData))
                        navigate(`/simulados/gabarito/${id}`)
                      }
                    })
                  }}

                >
                  Finalizar
                  <CIcon icon={cilArrowRight} className="ms-2" />
                </CButton>
              </div>
            </CModalBody>

        </CModal>
      
        {/* Progresso do Simulado */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.2}>
          <CCard className="shadow-sm mb-4">
            <CCardBody>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h6 className="fw-semibold mb-0">Progresso do Simulado</h6>
                <small className="text-body-secondary">
                  {answered.size}/{questions.length} respondidas
                </small>
              </div>

              <CProgress
                value={progress}
                height={8}
                animated
                className="animated-progress"
              />
            </CCardBody>
          </CCard>
        </motion.div>



        <CRow>
          <CCol lg={9} md={8}>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.3}>
            <CCard className="shadow-sm">
              <CCardBody>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <CBadge color="info" className="text-white">
                      Questão {current + 1}
                    </CBadge>
                    {/* Badge de dificuldade */}
                    <CTooltip
                      content="Dificuldade da questão"
                      placement="top"
                      style={
                        {
                          '--cui-tooltip-bg': 'var(--cui-info)',     // cor de fundo azul
                          '--cui-tooltip-color': '#fff',             // texto branco
                        } as React.CSSProperties
                      }
                    >
                      <CBadge
                        color={
                          q.dificuldade === 'fácil'
                            ? 'success'
                            : q.dificuldade === 'médio'
                            ? 'warning'
                            : 'danger'
                        }
                        className="text-white"
                        style={{ cursor: 'help' }}
                      >
                        {q.dificuldade.charAt(0).toUpperCase() + q.dificuldade.slice(1)}
                      </CBadge>
                    </CTooltip>

                  </div>
                  {/* Controles de fonte */}
                  <div className="d-flex align-items-center gap-2">
                    <CButton size="sm" color="light" onClick={decreaseFont}>
                      A−
                    </CButton>
                    <CButton size="sm" color="light" onClick={increaseFont}>
                      A+
                    </CButton>
                  </div>
                  {/* Linha inferior: controles de fonte à esquerda e ícones à direita */}
                  <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                    {/* Ícones e contador */}
                    <div className="d-flex align-items-center gap-2">
                      {/* Botão Favorito */}
                      <CButton
                        color="light"
                        variant="ghost"
                        className="btn-action-icon border-0 p-2 d-flex align-items-center justify-content-center rounded-circle"
                        title="Adicionar aos favoritos"
                        onClick={() => {
                          toggleFavorite(q.id)
                          playSound('favorite')
                        }}
                      >
                        {favorites.has(q.id) ? (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            fill="#dc3545"
                            viewBox="0 0 16 16"
                          >
                            <path d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z" />
                          </svg>
                        ) : (
                          <CIcon icon={cilHeart} className="text-body-secondary h5 mb-0" />
                        )}
                      </CButton>

                      {/* Compartilhar */}
                      <DropdownShare handleShare={handleShare} />
                    </div>
                  </div>
                </div>


                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="mb-4" style={{ fontSize: `${fontScale}rem` }}>
                    {q.enunciado}
                  </p>

                  <div className="d-flex flex-column gap-3">
                    {q.alternativas.map((alt, index) => (
                      <motion.div
                        key={alt.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`quiz-option ${
                          confirmed
                            ? alt.id === q.correta
                              ? 'correct'
                              : alt.id === selected
                              ? 'wrong'
                              : ''
                            : selected === alt.id
                            ? 'selected'
                            : ''
                        }`}
                        onClick={() => handleSelect(alt.id)}
                      >
                        <div className="option-letter">{String.fromCharCode(65 + index)}</div>
                        <div className="option-text" style={{ fontSize: `${fontScale}rem` }}>
                          {alt.texto}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Botões de controle */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mt-4 d-flex justify-content-center"              >

                  {!confirmed ? (
                    selected && (
                      <CButton
                        color="info"
                        size="lg"
                        className="text-white px-4"
                        onClick={() => setShowAnalysisModal(true)}
                      >
                        Confirmar Resposta
                      </CButton>
                    )
                  ) : answered.size === questions.length ? (
                    <CButton
                      color="success"
                      size="lg"
                      className="text-white px-4"
                      onClick={() => {
                        // 🔹 Monta o gabarito final
                        const streakHistory: { start: number; end: number; length: number }[] = []
                        let currentStreak = 0
                        let startIndex = 0

                        questions.forEach((q, i) => {
                          const acertou = userAnswers[i] === q.correta
                          if (acertou) {
                            if (currentStreak === 0) startIndex = i
                            currentStreak++
                          } else {
                            if (currentStreak > 0) {
                              streakHistory.push({ start: startIndex, end: i - 1, length: currentStreak })
                              currentStreak = 0
                            }
                          }
                        })
                        if (currentStreak > 0) {
                          streakHistory.push({ start: startIndex, end: questions.length - 1, length: currentStreak })
                        }

                        const gabaritoData = {
                          questions: questions.map((q, index) => ({
                            ...q,
                            respostaUsuario: userAnswers[index] || 0,
                          })),
                          streakHistory,
                        }

                        localStorage.setItem('quizAnswers', JSON.stringify(gabaritoData))
                        navigate(`/simulados/gabarito/${id}`)
                      }}
                    >
                      Ver Gabarito
                    </CButton>
                  ) : (
                    <CButton color="info" variant="outline" size="lg" onClick={handleNext}>
                      Próxima
                    </CButton>
                  )}
                </motion.div>

                {/* 🔹 Bloco de feedback customizado */}
                {feedback && (
                  <div
                    className={`quiz-feedback mt-5 ${
                      feedback === 'Correto!' ? 'success' : 'error'
                    }`}
                  >
                    <strong>{feedback}</strong>

                    {/* 🔹 Exibe abas de comentário e vídeo (para ambos os casos) */}
                    {(q.comentario || q.videoUrl) && (
                      <div className="quiz-tabs mt-3">
                        <CNav variant="enclosed-pills" className="mb-3">
                          <CNavItem>
                            <CNavLink
                              active={activeTab === 'comentario'}
                              onClick={() => setActiveTab('comentario')}
                              style={{ cursor: 'pointer' }}
                            >
                              <CIcon icon={cilCommentBubble} className="ms-2" /> Comentário
                            </CNavLink>
                          </CNavItem>

                          {q.videoUrl && (
                            <CNavItem>
                              <CNavLink
                                active={activeTab === 'video'}
                                onClick={() => setActiveTab('video')}
                                style={{ cursor: 'pointer' }}
                              >
                                <CIcon icon={cilVideo} className="ms-2" /> Vídeo
                              </CNavLink>
                            </CNavItem>
                          )}
                        </CNav>

                        <CTabContent>
                          <CTabPane visible={activeTab === 'comentario'}>
                            {q.comentario ? (
                              <p
                                className="mb-0 text-body-secondary"
                                style={{ fontSize: `${fontScale}rem` }}
                              >
                                {q.comentario}
                              </p>
                            ) : (
                              <p className="small text-body-secondary">
                                <CIcon icon={cilCommentBubble} className="ms-2" /> Comentário ainda
                                não disponível.
                              </p>
                            )}
                          </CTabPane>

                          {q.videoUrl && (
                            <CTabPane visible={activeTab === 'video'}>
                              <div className="ratio ratio-16x9 video-embed">
                                <iframe
                                  src={q.videoUrl.replace('watch?v=', 'embed/')}
                                  title="Comentário em vídeo"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                ></iframe>
                              </div>
                            </CTabPane>
                          )}
                        </CTabContent>
                      </div>
                    )}
                  </div>
                )}



                {feedback && (
                <>
                  <div className="text-center mt-3">
                    <CButton
                      color="info"
                      size="sm"
                      variant="outline"
                      onClick={() => setShowCommentModal(true)}
                      className="d-inline-flex align-items-center gap-2"
                    >
                      <CIcon icon={cilPenAlt} className="me-1" />
                      Sugerir atualização do comentário
                    </CButton>
                  </div>

                  <CModal
                    visible={showCommentModal}
                    onClose={() => setShowCommentModal(false)}
                    alignment="center"
                  >
                    <CModalHeader>
                      <CModalTitle>Sugerir atualização da explicação</CModalTitle>
                    </CModalHeader>
                    <CModalBody>
                      <p className="small text-body-secondary">
                        Caso algum <strong>protocolo, norma ou conduta</strong> tenha mudado, descreva abaixo
                        para que nossa equipe possa revisar e atualizar o conteúdo.
                      </p>

                      <p className="small text-body-secondary mt-2 d-flex align-items-center gap-2">
                        <CIcon icon={cilLightbulb} className="text-warning" />
                        <span>
                          Se preferir, você também pode <strong>explicar de forma didática</strong> como chegou à
                          resposta correta ou o raciocínio clínico por trás da questão — isso ajuda outros colegas
                          a aprenderem junto com você.
                        </span>
                      </p>

                      <textarea
                        className="form-control mb-3"
                        rows={4}
                        placeholder="Descreva sua sugestão aqui..."
                        value={userSuggestion}
                        onChange={(e) => setUserSuggestion(e.target.value)}
                      />

                      <CButton
                        color="info"
                        className="text-white w-100"
                        disabled={!userSuggestion.trim()}
                        onClick={handleSendSuggestion}
                      >
                        Enviar sugestão
                      </CButton>
                    </CModalBody>
                  </CModal>
                </>
              )}


                {/* 💬 Seção de comentários da questão */}
                {confirmed && (
                  <div className="question-comments mt-4">
                    <h6 className="fw-semibold mb-3">Comentários da Comunidade</h6>

                    {/* Campo de novo comentário */}
                    <div className="d-flex align-items-start mb-3">
                      <img
                        src={userAvatar || '/dashboard/src/assets/images/avatars/2.jpg'}
                        alt="Avatar"
                        className="rounded-circle me-2"
                        style={{ width: 40, height: 40 }}
                      />
                      <div className="flex-grow-1">
                        <textarea
                          className="form-control mb-2"
                          rows={2}
                          placeholder="Deixe seu comentário..."
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                        />
                        <div className="text-end">
                          <CButton
                            color="info"
                            size="sm"
                            className="text-white"
                            disabled={!newComment.trim()}
                            onClick={handlePostComment}
                          >
                            Publicar
                          </CButton>
                        </div>
                      </div>
                    </div>

                    {/* Lista de comentários */}
                    <div className="comment-list">
                      {comments.length === 0 ? (
                        <p className="text-body-secondary small text-center">
                          Nenhum comentário ainda. Seja o primeiro!
                        </p>
                      ) : (
                        comments.map((c) => (
                          <div key={c.id} className="d-flex align-items-start mb-3">
                            <img
                              src={c.user_avatar || '/default-avatar.png'}
                              alt={c.user_name || userName}
                              className="rounded-circle me-2"
                              style={{ width: 38, height: 38 }}
                            />
                            <div>
                              <div className="bg-light p-2 rounded-3">
                                <strong>{c.user_name || userName}</strong>
                                <p className="mb-1 small">{c.comment}</p>
                              </div>
                              <div className="d-flex gap-3 mt-1 small text-muted">
                                <span>{new Date(c.created_at).toLocaleString()}</span>
                                <span
                                  style={{ cursor: 'pointer' }}
                                  onClick={() => handleLike(c.id)}
                                >
                                  ❤️ {c.likes}
                                </span>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}


              </CCardBody>
            </CCard>
            </motion.div>
            
          </CCol>

          {/* Navegação lateral */}
          <CCol lg={3} md={4} className="d-none d-lg-block">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0.4}>
              <CCard className="shadow-sm quiz-nav-card">
                <CCardBody>
                  <h6 className="fw-semibold mb-3">Navegação</h6>

                  <div className="quiz-nav-grid">
                    {questions.map((_, i) => (
                      <button
                        key={i}
                        className={`nav-qbtn ${getStatus(i)}`}
                        onClick={() => {
                          playSound('click')

                          // Atualiza questão atual
                          setCurrent(i)

                          // Só limpa os estados se for uma nova questão ainda não respondida
                          if (!answered.has(i)) {
                            setSelected(null)
                            setConfirmed(false)
                            setFeedback(null)
                          } else {
                            // Caso a questão já tenha sido respondida, restaura o feedback salvo
                            const saved = questionFeedback[i]
                            if (saved) {
                              setSelected(userAnswers[i])
                              setConfirmed(true)
                              setFeedback(saved.feedback)
                            }
                          }
                        }}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>

                  <div className="quiz-nav-legend mt-3 d-flex justify-content-between flex-wrap text-center" style={{ gap: '0.5rem' }}>
                    <div><span className="dot current" /> Atual</div>
                    <div><span className="dot answered" /> Respondida</div>
                    <div><span className="dot unanswered" /> Não respondida</div>
                  </div>
                </CCardBody>
              </CCard>
              <div className="d-flex justify-content-end mt-3">              
                <CButton
                  color="danger"
                  className="text-white"
                  onClick={() => {
                    playClickSound()
                    MySwal.fire({
                      title: 'Deseja finalizar o simulado?',
                      text: 'Você não poderá alterar suas respostas depois de finalizar.',
                      icon: 'warning',
                      showCancelButton: true,
                      confirmButtonColor: '#5b73ff',
                      cancelButtonColor: '#e64072',
                      confirmButtonText: 'Sim, finalizar!',
                      cancelButtonText: 'Cancelar',
                    }).then((result) => {
                      if (result.isConfirmed) {
                        // 🔹 Calcula streaks e monta o objeto
                        const streakHistory: { start: number; end: number; length: number }[] = []
                        let currentStreak = 0
                        let startIndex = 0

                        questions.forEach((q, i) => {
                          const acertou = userAnswers[i] === q.correta
                          if (acertou) {
                            if (currentStreak === 0) startIndex = i
                            currentStreak++
                          } else {
                            if (currentStreak > 0) {
                              streakHistory.push({ start: startIndex, end: i - 1, length: currentStreak })
                              currentStreak = 0
                            }
                          }
                        })
                        if (currentStreak > 0) {
                          streakHistory.push({ start: startIndex, end: questions.length - 1, length: currentStreak })
                        }

                        // 🔹 Salva gabarito e navega
                        const gabaritoData = {
                          questions: questions.map((q, index) => ({
                            ...q,
                            respostaUsuario: userAnswers[index] || 0,
                          })),
                          streakHistory,
                        }
                        localStorage.setItem('quizAnswers', JSON.stringify(gabaritoData))
                        navigate(`/simulados/gabarito/${id}`)
                      }
                    })
                  }}

                >
                  Finalizar
                  <CIcon icon={cilArrowRight} className="ms-2" />
                </CButton>
              </div>
            </motion.div>
          </CCol>
        </CRow>
        <CToast
          visible={showToast}
          autohide={true}
          delay={2000} // 2 segundos
          color="info"
          className="text-white position-fixed shadow toast-responsive"
          onClose={() => setShowToast(false)}
        >
          <CToastBody className="text-center fw-semibold">
            🔗 Link copiado para a área de transferência!
          </CToastBody>
        </CToast>

        {/* Modal de Análise da Resposta */}
        {showAnalysisModal && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
            style={{
              zIndex: 1050,
              backdropFilter: 'blur(2px)',
              backgroundColor: 'rgba(0,0,0,0.4)',
            }}
            onClick={() => setShowAnalysisModal(false)} // 👉 clicar fora fecha o modal
          >
            {/* Conteúdo animado do modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="rounded shadow-lg p-4"
              style={{
                maxWidth: 400,
                width: '90%',
                backgroundColor: 'var(--cui-body-bg)',
                color: 'var(--cui-body-color)',
                border: '1px solid var(--cui-border-color)',
              }}
              onClick={(e) => e.stopPropagation()} // ❌ impede clique dentro de fechar
            >
              <h5 className="fw-semibold mb-3 text-center">Análise da Escolha</h5>
              <p className="text-body-secondary small text-center mb-4">
                Como você se sente em relação à sua resposta?
              </p>

              <div className="d-flex flex-column gap-3">
                {/* Opção: Certeza */}
                <CButton
                  variant="outline"
                  className="w-100 text-start d-flex align-items-center gap-3 p-3 border-success-subtle"
                  style={{
                    backgroundColor: 'transparent',
                    color: 'var(--cui-body-color)',
                  }}
                  onClick={() => handleAnalysisConfirm('certain')}
                >
                  <div className="rounded-circle bg-success flex-shrink-0" style={{ width: 14, height: 14 }} />
                  <div>
                    <div className="fw-semibold text-success">Certeza</div>
                    <small className="text-body-secondary">Tenho confiança na minha resposta</small>
                  </div>
                </CButton>

                {/* Opção: Dúvida */}
                <CButton
                  variant="outline"
                  className="w-100 text-start d-flex align-items-center gap-3 p-3 border-warning-subtle"
                  style={{
                    backgroundColor: 'transparent',
                    color: 'var(--cui-body-color)',
                  }}
                  onClick={() => handleAnalysisConfirm('doubt')}
                >
                  <div className="rounded-circle bg-warning flex-shrink-0" style={{ width: 14, height: 14 }} />
                  <div>
                    <div className="fw-semibold text-warning">Dúvida</div>
                    <small className="text-body-secondary">Não tenho certeza absoluta</small>
                  </div>
                </CButton>

                {/* Opção: Intuição */}
                <CButton
                  variant="outline"
                  className="w-100 text-start d-flex align-items-center gap-3 p-3 border-danger-subtle"
                  style={{
                    backgroundColor: 'transparent',
                    color: 'var(--cui-body-color)',
                  }}
                  onClick={() => handleAnalysisConfirm('intuition')}
                >
                  <div className="rounded-circle bg-danger flex-shrink-0" style={{ width: 14, height: 14 }} />
                  <div>
                    <div className="fw-semibold text-danger">Intuição</div>
                    <small className="text-body-secondary">Respondi no "chute" ou por intuição</small>
                  </div>
                </CButton>
              </div>
            </motion.div>
          </div>
        )}

        {/* Modal de resultado final */}
        {answered.size === questions.length && (
          <CModal visible alignment="center">
            <CModalHeader>
              <CModalTitle>Resultado Final</CModalTitle>
            </CModalHeader>
            <CModalBody className="text-center">
              <h3 className="fw-bold mb-3">🏆 Parabéns!</h3>
              <p>Você concluiu o simulado com <strong>{points}</strong> pontos!</p>
              <p>
                Nível: <CBadge color="info">{Math.floor(points / 50) + 1}</CBadge>
              </p>
              <CButton
                color="info"
                className="text-white mt-3"
                onClick={() => {
                  playClickSound()

                  // 🔹 Calcular streaks
                  const streakHistory: { start: number; end: number; length: number }[] = []
                  let currentStreak = 0
                  let startIndex = 0

                  questions.forEach((q, i) => {
                    const acertou = userAnswers[i] === q.correta
                    if (acertou) {
                      if (currentStreak === 0) startIndex = i
                      currentStreak++
                    } else {
                      if (currentStreak > 0) {
                        streakHistory.push({ start: startIndex, end: i - 1, length: currentStreak })
                        currentStreak = 0
                      }
                    }
                  })
                  if (currentStreak > 0) {
                    streakHistory.push({ start: startIndex, end: questions.length - 1, length: currentStreak })
                  }

                  // 🔹 Monta o objeto completo para o gabarito
                  const gabaritoData = {
                    questions: questions.map((q, index) => ({
                      ...q,
                      respostaUsuario: userAnswers[index] || 0,
                    })),
                    streakHistory,
                  }

                  // 🔹 Salva no localStorage
                  localStorage.setItem('quizAnswers', JSON.stringify(gabaritoData))

                  // 🔹 Navega
                  navigate(`/simulados/gabarito/${id}`)
                }}
              >
                Ver Gabarito
              </CButton>


            </CModalBody>
          </CModal>
        )}
        
      </motion.div>
    </>
  )
}

export default SimuladoQuiz
