import React, { useState, useRef, useEffect } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CBadge,
  CProgress,
  CButton,
  CFormSelect,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CButtonGroup,
} from '@coreui/react-pro'
import CIcon from '@coreui/icons-react'
import {
  cilReload,
  cilPlaylistAdd,
  cilCheckCircle,
  cilFile,
  cilClock,
  cilPeople,
  cilChart,
  cilPlus,
  cilHistory,
  cilFolderOpen,
} from '@coreui/icons'
import './simulados.scss'
import { useNavigate } from 'react-router-dom'

interface Quiz {
  id: string
  year: number
  edition: string
  date: string
  totalQuestions: number
  durationMinutes: number
  candidates: number
  difficulty: 'Média' | 'Alta' | 'Muito Alta'
  status: 'completed' | 'available' | 'in_progress'
  userScore?: number
  averageScore?: number
  scoreComparison?: string
  topics: string[]
  progress?: number
}

const quizzes: Quiz[] = [
  {
    id: '1',
    year: 2024,
    edition: '1ª Edição',
    date: '15 de Setembro de 2024',
    totalQuestions: 100,
    durationMinutes: 300,
    candidates: 15420,
    difficulty: 'Alta',
    status: 'completed',
    userScore: 82,
    averageScore: 68,
    scoreComparison: '+14 pontos',
    topics: ['Clínica Médica', 'Cirurgia', 'Pediatria'],
  },
  {
    id: '2',
    year: 2024,
    edition: '2ª Edição',
    date: '20 de Outubro de 2024',
    totalQuestions: 100,
    durationMinutes: 300,
    candidates: 14890,
    difficulty: 'Muito Alta',
    status: 'available',
    topics: ['Neurologia', 'Cardiologia', 'Pneumologia'],
  },
  {
    id: '3',
    year: 2023,
    edition: '1ª Edição',
    date: '10 de Setembro de 2023',
    totalQuestions: 100,
    durationMinutes: 300,
    candidates: 16200,
    difficulty: 'Alta',
    status: 'completed',
    userScore: 75,
    averageScore: 70,
    scoreComparison: '+5 pontos',
    topics: ['Clínica Médica', 'Cirurgia', 'Pediatria'],
  },
  {
    id: '4',
    year: 2023,
    edition: '2ª Edição',
    date: '15 de Outubro de 2023',
    totalQuestions: 100,
    durationMinutes: 300,
    candidates: 15800,
    difficulty: 'Média',
    status: 'in_progress',
    progress: 45,
    topics: ['Ortopedia', 'Oftalmologia', 'Otorrinolaringologia'],
  },
  {
    id: '5',
    year: 2022,
    edition: '1ª Edição',
    date: '18 de Setembro de 2022',
    totalQuestions: 100,
    durationMinutes: 300,
    candidates: 17500,
    difficulty: 'Alta',
    status: 'available',
    topics: ['Medicina Interna', 'Cirurgia Geral', 'Ginecologia'],
  },
  {
    id: '6',
    year: 2022,
    edition: '2ª Edição',
    date: '23 de Outubro de 2022',
    totalQuestions: 100,
    durationMinutes: 300,
    candidates: 16900,
    difficulty: 'Muito Alta',
    status: 'completed',
    userScore: 78,
    averageScore: 64,
    scoreComparison: '+14 pontos',
    topics: ['Emergência', 'UTI', 'Infectologia'],
  },
  {
    id: '7',
    year: 2022,
    edition: '2ª Edição',
    date: '23 de Outubro de 2022',
    totalQuestions: 100,
    durationMinutes: 300,
    candidates: 16900,
    difficulty: 'Muito Alta',
    status: 'completed',
    userScore: 78,
    averageScore: 64,
    scoreComparison: '+14 pontos',
    topics: ['Emergência', 'UTI', 'Infectologia'],
  },
]

const examEditions = [
  { id: '1', label: 'Revalida INEP 2024-1' },
  { id: '2', label: 'Revalida INEP 2024-2' },
  { id: '3', label: 'Revalida INEP 2023-1' },
  { id: '4', label: 'Revalida INEP 2023-2' },
  { id: '5', label: 'Revalida INEP 2022-1' },
  { id: '6', label: 'Revalida INEP 2022-2' },
]

const Simulados: React.FC = () => {
  const [activeTab, setActiveTab] = useState('create')
  const [simulationMode, setSimulationMode] = useState<'solo' | 'group'>('solo')
  const [selectedExam, setSelectedExam] = useState(examEditions[0].id)
  const clickAudio = useRef<HTMLAudioElement | null>(null)
  const [visibleCount, setVisibleCount] = useState(3)
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)


  const completedQuizzes = quizzes.filter((q) => q.status === 'completed')
  const availableQuizzes = quizzes.filter((q) => q.status === 'available')
  const inProgressQuizzes = quizzes.filter((q) => q.status === 'in_progress')

  const totalQuizzes = quizzes.length
  const completedCount = completedQuizzes.length
  const completedPercentage = Math.round((completedCount / totalQuizzes) * 100)
  const averageUserScore =
    completedQuizzes.reduce((acc, q) => acc + (q.userScore || 0), 0) / completedCount
  const availableCount = availableQuizzes.length
  const navigate = useNavigate()

  useEffect(() => {
    clickAudio.current = new Audio('./sounds/modern-click.wav')
    clickAudio.current.volume = 0.2
  }, [])

  const playHoverSound = () => {
    if (isMobile) return // 🚫 não toca no mobile
    const hoverAudio = new Audio(
      'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBTGH0fPTgjMGHm7A7+OZUQ0PVKzn7KxgGgo+ltzy0H4pBSl+zPLaizsIGGS57OihUgwOUKni8LRnHwU2jdXzzIIuBSJ0xPDcjUELElyx6OyrWxgKQ5zd8sFuJAUuhM/z1YU1BxxqvO7mnFINC1Kp5O+wZB4FN47W88yALgUhccPw3Y9CDBJcsejsq1sYCkOc3fLBbiQFLoTP89WFNQc='
    )
    hoverAudio.volume = 0.1
    hoverAudio.play().catch(() => {})
  }

  const playClickSound = () => {
    if (isMobile || !clickAudio.current) return // 🚫 não toca no mobile
    clickAudio.current.currentTime = 0
    clickAudio.current.play().catch(() => {})
  }


  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Média':
        return 'info'
      case 'Alta':
        return 'danger'
      case 'Muito Alta':
        return 'info'
      default:
        return 'secondary'
    }
  }

  const handleCreateQuiz = () => {
    const exam = examEditions.find((e) => e.id === selectedExam)
    navigate(`/simulados/espera/${exam?.id}`)
  }

  return (
    <>
      <CRow className="mb-4">
        <CCol>
          <div className="text-center">
            <h1 className="display-5 mb-2">Simulados Revalida</h1>
            <p className="text-body-secondary">
              Pratique com provas oficiais do Revalida. Acompanhe seu desempenho e evolução.
            </p>
          </div>
        </CCol>
      </CRow>

      <CRow className="g-3 mb-4">
        <CCol xs={6} md={3}>
          <CCard className="stats-mini-card">
            <CCardBody>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="text-body-secondary small">Total de Simulados</span>
                <CIcon icon={cilFile} className="text-body-secondary" />
              </div>
              <h3 className="mb-1">{totalQuizzes}</h3>
              <small className="text-body-secondary">Últimos 3 anos</small>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol xs={6} md={3}>
          <CCard className="stats-mini-card">
            <CCardBody>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="text-body-secondary small">Concluídos</span>
                <CIcon icon={cilCheckCircle} className="text-success" />
              </div>
              <h3 className="mb-1">{completedCount}</h3>
              <small className="text-body-secondary">{completedPercentage}% do total</small>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol xs={6} md={3}>
          <CCard className="stats-mini-card">
            <CCardBody>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="text-body-secondary small">Média Geral</span>
                <CIcon icon={cilChart} className="text-primary" />
              </div>
              <h3 className="mb-1">{Math.round(averageUserScore)}%</h3>
              <small className="text-body-secondary">Suas notas</small>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol xs={6} md={3}>
          <CCard className="stats-mini-card">
            <CCardBody>
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="text-body-secondary small">Disponíveis</span>
                <CIcon icon={cilPlaylistAdd} className="text-info" />
              </div>
              <h3 className="mb-1">{availableCount}</h3>
              <small className="text-body-secondary">Para fazer</small>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <CRow className="mb-4">
        <CCol>
          <CCard className="tabs-card">
            <CCardHeader className="border-0 p-0">
              <CNav variant="tabs" role="tablist" className="custom-tabs">
                <CNavItem>
                  <CNavLink
                    active={activeTab === 'create'}
                    onClick={() => setActiveTab('create')}
                  >
                    <CIcon icon={cilPlus} className="me-1" />
                    Simulados
                  </CNavLink>
                </CNavItem>

                <CNavItem>
                  <CNavLink
                    active={activeTab === 'history'}
                    onClick={() => setActiveTab('history')}
                  >
                    <CIcon icon={cilHistory} className="me-1" />
                    Histórico
                  </CNavLink>
                </CNavItem>

                <CNavItem>
                  <CNavLink
                    active={activeTab === 'archived'}
                    onClick={() => setActiveTab('archived')}
                  >
                    <CIcon icon={cilFolderOpen} className="me-1" />
                    Arquivados
                  </CNavLink>
                </CNavItem>
              </CNav>
            </CCardHeader>



            <CCardBody>
              <CTabContent>
                <CTabPane visible={activeTab === 'create'}>
                  <div className="create-quiz-container">
                    <div className="section-header mb-4">
                      <CIcon icon={cilPlaylistAdd} className="me-2" size="xl" />
                      <h4 className="mb-0">Novo Simulado</h4>
                    </div>

                    <div className="form-section">
                      <h5 className="mb-3">Selecione o tipo de simulado</h5>
                      <p className="text-body-secondary mb-4">
                        Escolha se deseja praticar sozinho ou em grupo
                      </p>

                      {/* Botões Solo / Grupo */}
                      <div className="mb-4">
                        <CButtonGroup role="group" className="w-100 mode-buttons">
                          <CButton
                            color={simulationMode === 'solo' ? 'info' : 'outline-info'}
                            onClick={() => { playClickSound(), setSimulationMode('solo')}}
                            className={`d-flex align-items-center justify-content-center gap-2 ${
                              simulationMode === 'solo' ? 'text-white' : ''
                            }`}
                          >
                            <CIcon icon={cilPlaylistAdd} />
                            Solo
                          </CButton>
                          <CButton
                            color={simulationMode === 'group' ? 'info' : 'outline-info'}
                            onClick={() => { playClickSound(), setSimulationMode('group')}}
                            className={`d-flex align-items-center justify-content-center gap-2 ${
                              simulationMode === 'group' ? 'text-white' : ''
                            }`}
                          >
                            <CIcon icon={cilPeople} />
                            Grupo
                          </CButton>
                        </CButtonGroup>
                      </div>

                      {/* Select de prova */}
                      <div className="mb-4">
                        <label className="form-label fw-semibold">Selecione o Simulado</label>
                        <CFormSelect
                          size="lg"
                          value={selectedExam}
                          onChange={(e) => setSelectedExam(e.target.value)}
                        >
                          <option disabled>Escolha o simulado...</option>
                          {examEditions.map((exam) => (
                            <option key={exam.id} value={exam.id}>
                              {exam.label}
                            </option>
                          ))}
                        </CFormSelect>
                      </div>

                      {/* Exibe informações do simulado selecionado */}
                      {selectedExam && (
                        <CCard className="quiz-info-card mb-4">
                          <CCardBody>
                            {(() => {
                              const quiz = quizzes.find((q) => q.id === selectedExam)
                              if (!quiz) return null
                              return (
                                <>
                                  <div className="d-flex justify-content-between align-items-start mb-3">
                                    <div>
                                      <h5 className="mb-1">Revalida {quiz.year}</h5>
                                      <small className="text-body-secondary">
                                        {quiz.edition} • {quiz.date}
                                      </small>
                                    </div>
                                    <CBadge color={getDifficultyColor(quiz.difficulty)}>
                                      {quiz.difficulty}
                                    </CBadge>
                                  </div>

                                  <div className="quiz-info mb-2">
                                    <div className="info-row">
                                      <CIcon icon={cilFile} className="text-info" size="sm" />
                                      <span>{quiz.totalQuestions} questões</span>
                                    </div>
                                    <div className="info-row">
                                      <CIcon icon={cilClock} className="text-info" size="sm" />
                                      <span>{quiz.durationMinutes} min</span>
                                    </div>
                                    <div className="info-row">
                                      <CIcon icon={cilPeople} className="text-info" size="sm" />
                                      <span>{quiz.candidates.toLocaleString()} candidatos</span>
                                    </div>
                                  </div>
                                </>
                              )
                            })()}
                          </CCardBody>
                        </CCard>
                      )}

                      <CButton
                        color="info"
                        size="lg"
                        className="w-100 create-button text-white"
                        onClick={() => { playClickSound(), handleCreateQuiz()}}
                      >
                        <CIcon icon={cilPlaylistAdd} className="me-2" />
                        Criar Simulado
                      </CButton>
                    </div>
                  </div>
                </CTabPane>


                <CTabPane visible={activeTab === 'history'}>
                  {completedQuizzes.length === 0 ? (
                    <div className="text-center py-5">
                      <CIcon icon={cilHistory} size="xxl" className="text-body-secondary mb-3" />
                      <h5 className="text-body-secondary">Nenhum simulado concluído</h5>
                      <p className="text-body-secondary">
                        Complete simulados para ver seu histórico aqui
                      </p>
                    </div>
                  ) : (
                    <>
                      <CRow className="g-4">
                        {completedQuizzes.slice(0, visibleCount).map((quiz) => (
                          <CCol xs={12} md={6} lg={4} key={quiz.id}>
                            <CCard
                              className="quiz-card h-100"
                              onMouseEnter={playHoverSound}
                            >
                              <CCardBody>
                                <div className="d-flex justify-content-between align-items-start mb-3">
                                  <div>
                                    <h5 className="mb-1">Revalida {quiz.year}</h5>
                                    <small className="text-body-secondary">
                                      {quiz.edition} • {quiz.date}
                                    </small>
                                  </div>
                                  <CBadge color="success" className="pulse-badge">
                                    Concluído
                                  </CBadge>
                                </div>

                                <div className="quiz-info mb-3">
                                  <div className="info-row">
                                    <CIcon icon={cilFile} className="text-info" size="sm" />
                                    <span>{quiz.totalQuestions} questões</span>
                                  </div>
                                  <div className="info-row">
                                    <CIcon icon={cilClock} className="text-info" size="sm" />
                                    <span>{quiz.durationMinutes} min</span>
                                  </div>
                                  <div className="info-row">
                                    <CIcon icon={cilPeople} className="text-info" size="sm" />
                                    <span>{quiz.candidates.toLocaleString()} candidatos</span>
                                  </div>
                                  <div className="info-row">
                                    <CBadge className="text-white" color={getDifficultyColor(quiz.difficulty)}>
                                      {quiz.difficulty}
                                    </CBadge>
                                  </div>
                                </div>

                                {quiz.userScore !== undefined && (
                                  <div className="score-section purple-score mb-3">
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                      <span className="text-body-secondary small">Sua nota</span>
                                      <span className="text-purple small fw-semibold">
                                        {quiz.userScore}
                                      </span>
                                    </div>
                                    <CProgress
                                      height={10}
                                      color="info"
                                      value={quiz.userScore}
                                      animated
                                      className="animated-progress purple-progress mb-2"
                                    />

                                    <div className="d-flex justify-content-between">
                                      <small className="text-body-secondary">
                                        Média geral: {quiz.averageScore}%
                                      </small>
                                      <small className="fw-semibold text-purple">
                                        {quiz.scoreComparison}
                                      </small>
                                    </div>
                                  </div>
                                )}

                                <div className="mb-3">
                                  <div className="text-body-secondary small mb-2">Principais temas:</div>
                                  <div className="d-flex flex-wrap gap-2">
                                    {quiz.topics.slice(0, 3).map((topic, idx) => (
                                      <CBadge key={idx} color="info" className="topic-badge">
                                        {topic}
                                      </CBadge>
                                    ))}
                                  </div>
                                </div>

                                <div className="d-flex gap-2">
                                  <CButton
                                    color="outline-info"
                                    className="flex-fill d-flex align-items-center justify-content-center gap-2"
                                    onClick={() => {
                                      playClickSound()
                                      alert(`Refazer: ${quiz.year} ${quiz.edition}`)
                                    }}
                                  >
                                    <CIcon icon={cilReload} className="me-2" />
                                    Refazer
                                  </CButton>
                                  <CButton
                                    color="info"
                                    className="flex-fill text-white"
                                    onClick={() => {
                                      playClickSound()
                                      alert(`Ver resultado: ${quiz.year} ${quiz.edition}`)
                                    }}
                                  >
                                    Ver Resultado
                                  </CButton>
                                </div>
                              </CCardBody>
                            </CCard>
                          </CCol>
                        ))}
                      </CRow>

                      {visibleCount < completedQuizzes.length && (
                        <div className="text-center mt-4">
                          <CButton
                            color="outline-info"
                            size="lg"
                            onClick={() => { playClickSound(), setVisibleCount((prev) => prev + 3)}}
                          >
                            Carregar mais
                          </CButton>
                        </div>
                      )}
                    </>
                  )}
                </CTabPane>


                <CTabPane visible={activeTab === 'archived'}>
                  <div className="text-center py-5">
                    <CIcon icon={cilFolderOpen} size="xxl" className="text-body-secondary mb-3" />
                    <h5 className="text-body-secondary">Nenhum simulado arquivado</h5>
                    <p className="text-body-secondary">Os simulados finalizados aparecerão aqui</p>
                  </div>
                </CTabPane>
              </CTabContent>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {inProgressQuizzes.length > 0 && (
        <>
          <CRow className="mb-3 align-items-center">
            <CCol>
              <div className="d-flex align-items-center gap-2 section-title">
                <CIcon icon={cilClock} size="lg" className="text-info" />
                <h4 className="mb-0 fw-semibold">Simulados em Andamento</h4>
              </div>
              <small className="text-body-secondary ms-4">Continue de onde parou</small>
            </CCol>
          </CRow>


          <CRow className="g-4 mb-5 align-items-center justify-content-center">
            {inProgressQuizzes.length === 1 ? (
              <>
                {/* Coluna da ilustração à esquerda */}
                <CCol
                  xs={12}
                  md={6}
                  lg={4}
                  className="d-flex align-items-center justify-content-end"
                >
                  <div className="simulado-placeholder text-center">
                    <img
                      src="./src/assets/brand/logo.svg"
                      alt="Simulado em andamento"
                      className="placeholder-animado"
                    />
                  </div>
                </CCol>

                {/* Coluna do card à direita */}
                <CCol
                  xs={12}
                  md={6}
                  lg={4}
                  className="d-flex align-items-center justify-content-start"
                >
                  <CCard
                    className="quiz-card h-100"
                    onMouseEnter={playHoverSound}
                  >
                    <CCardBody>
                      {(() => {
                        const quiz = inProgressQuizzes[0]
                        return (
                          <>
                            <div className="d-flex justify-content-between align-items-start mb-3">
                              <div>
                                <h5 className="mb-1">Revalida {quiz.year}</h5>
                                <small className="text-body-secondary">
                                  {quiz.edition} • {quiz.date}
                                </small>
                              </div>
                              <CBadge color="info" className="pulse-badge">
                                Em andamento
                              </CBadge>
                            </div>

                            <div className="quiz-info mb-3">
                              <div className="info-row">
                                <CIcon icon={cilFile} className="text-info" size="sm" />
                                <span>{quiz.totalQuestions} questões</span>
                              </div>
                              <div className="info-row">
                                <CIcon icon={cilClock} className="text-info" size="sm" />
                                <span>{quiz.durationMinutes} min</span>
                              </div>
                              <div className="info-row">
                                <CIcon icon={cilPeople} className="text-info" size="sm" />
                                <span>{quiz.candidates.toLocaleString()} candidatos</span>
                              </div>
                              <div className="info-row">
                                <CBadge
                                  className="text-white"
                                  color={getDifficultyColor(quiz.difficulty)}
                                >
                                  {quiz.difficulty}
                                </CBadge>
                              </div>
                            </div>

                            {quiz.progress !== undefined && (
                              <div className="mb-3">
                                <div className="d-flex justify-content-between mb-2">
                                  <small className="text-body-secondary">Progresso</small>
                                  <small className="fw-semibold">{quiz.progress}%</small>
                                </div>
                                <CProgress
                                  value={quiz.progress}
                                  height={8}
                                  animated
                                  className="animated-progress"
                                />
                              </div>
                            )}

                            <div className="mb-3">
                              <div className="text-body-secondary small mb-2">
                                Principais temas:
                              </div>
                              <div className="d-flex flex-wrap gap-2">
                                {quiz.topics.slice(0, 3).map((topic, idx) => (
                                  <CBadge key={idx} color="info" className="topic-badge">
                                    {topic}
                                  </CBadge>
                                ))}
                              </div>
                            </div>

                            <CButton
                              color="info"
                              className="w-100 text-white"
                              onClick={() => {
                                playClickSound()
                                alert(`Continuar: ${quiz.year} ${quiz.edition}`)
                              }}
                            >
                              <CIcon icon={cilReload} className="me-2" />
                              Continuar
                            </CButton>
                          </>
                        )
                      })()}
                    </CCardBody>
                  </CCard>
                </CCol>
              </>
            ) : (
              inProgressQuizzes.map((quiz) => (
                <CCol xs={12} md={6} lg={4} key={quiz.id}>
                  <CCard
                    className="quiz-card h-100"
                    onMouseEnter={playHoverSound}
                  >
                    <CCardBody>
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="mb-1">Revalida {quiz.year}</h5>
                          <small className="text-body-secondary">
                            {quiz.edition} • {quiz.date}
                          </small>
                        </div>
                        <CBadge color="info" className="pulse-badge">
                          Em andamento
                        </CBadge>
                      </div>

                      <div className="quiz-info mb-3">
                        <div className="info-row">
                          <CIcon icon={cilFile} className="text-info" size="sm" />
                          <span>{quiz.totalQuestions} questões</span>
                        </div>
                        <div className="info-row">
                          <CIcon icon={cilClock} className="text-info" size="sm" />
                          <span>{quiz.durationMinutes} min</span>
                        </div>
                        <div className="info-row">
                          <CIcon icon={cilPeople} className="text-info" size="sm" />
                          <span>{quiz.candidates.toLocaleString()} candidatos</span>
                        </div>
                        <div className="info-row">
                          <CBadge
                            className="text-white"
                            color={getDifficultyColor(quiz.difficulty)}
                          >
                            {quiz.difficulty}
                          </CBadge>
                        </div>
                      </div>

                      {quiz.progress !== undefined && (
                        <div className="mb-3">
                          <div className="d-flex justify-content-between mb-2">
                            <small className="text-body-secondary">Progresso</small>
                            <small className="fw-semibold">{quiz.progress}%</small>
                          </div>
                          <CProgress
                            value={quiz.progress}
                            height={8}
                            animated
                            className="animated-progress"
                          />
                        </div>
                      )}

                      <div className="mb-3">
                        <div className="text-body-secondary small mb-2">
                          Principais temas:
                        </div>
                        <div className="d-flex flex-wrap gap-2">
                          {quiz.topics.slice(0, 3).map((topic, idx) => (
                            <CBadge key={idx} color="info" className="topic-badge">
                              {topic}
                            </CBadge>
                          ))}
                        </div>
                      </div>

                      <CButton
                        color="info"
                        className="w-100 text-white"
                        onClick={() => {
                          playClickSound()
                          alert(`Continuar: ${quiz.year} ${quiz.edition}`)
                        }}
                      >
                        <CIcon icon={cilReload} className="me-2" />
                        Continuar
                      </CButton>
                    </CCardBody>
                  </CCard>
                </CCol>
              ))
            )}
          </CRow>
        </>
      )}

    </>
  )
}

export default Simulados
