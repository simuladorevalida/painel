import React, { useEffect, useState } from 'react'
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CButton,
  CModal,
  CModalHeader,
  CModalBody,
  CModalTitle,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
  CBadge,
  CProgress,
  CTooltip,
} from '@coreui/react-pro'
import CIcon from '@coreui/icons-react'
import {
  cilArrowLeft,
  cilCheckCircle,
  cilXCircle,
  cilVideo,
  cilCommentBubble,
  cilHeart,
  cilClock,
  cilChart,
} from '@coreui/icons'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  Heart,
  Brain,
  Baby,
  Eye,
  Bone,
  Stethoscope,
} from 'lucide-react'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from 'recharts'

import './simulados.scss'

interface Alternative {
  id: number
  texto: string
}

interface Question {
  id: number
  enunciado: string
  alternativas: Alternative[]
  correta: number
  respostaUsuario: number
  comentario?: string
  videoUrl?: string
}

const specialties = [
  {
    name: 'Cardiologia',
    progress: 85,
    icon: Heart,
    questions: 120,
    correct: 102,
    status: 'excellent',
  },
  {
    name: 'Neurologia',
    progress: 72,
    icon: Brain,
    questions: 95,
    correct: 68,
    status: 'good',
  },
  {
    name: 'Pediatria',
    progress: 68,
    icon: Baby,
    questions: 80,
    correct: 54,
    status: 'good',
  },
  {
    name: 'Oftalmologia',
    progress: 45,
    icon: Eye,
    questions: 60,
    correct: 27,
    status: 'needs-improvement',
  },
  {
    name: 'Ortopedia',
    progress: 58,
    icon: Bone,
    questions: 70,
    correct: 41,
    status: 'average',
  },
  {
    name: 'Clínica Médica',
    progress: 78,
    icon: Stethoscope,
    questions: 150,
    correct: 117,
    status: 'good',
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'excellent':
      return 'bg-success-gradient text-white'
    case 'good':
      return 'bg-info-gradient text-white'
    case 'average':
      return 'bg-warning-gradient text-dark'
    case 'needs-improvement':
      return 'bg-danger-gradient text-white'
    default:
      return 'bg-secondary text-white'
  }
}

const getStatusText = (status: string) => {
  switch (status) {
    case 'excellent':
      return 'Excelente'
    case 'good':
      return 'Bom'
    case 'average':
      return 'Regular'
    case 'needs-improvement':
      return 'Precisa melhorar'
    default:
      return 'N/A'
  }
}

const SimuladoGabarito: React.FC = () => {
  const navigate = useNavigate()
  const [questions, setQuestions] = useState<Question[]>([])
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null)
  const [activeTab, setActiveTab] = useState<'comentario' | 'video'>('comentario')
  const [streakHistory, setStreakHistory] = useState<
    { start: number; end: number; length: number }[]
  >([])

  const [fontScale, setFontScale] = useState(1)
  const [favoriteQuestions, setFavoriteQuestions] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavoriteQuestions((prev) =>
      prev.includes(id) ? prev.filter((q) => q !== id) : [...prev, id]
    )
  }


  useEffect(() => {
    const saved = localStorage.getItem('quizAnswers')
    if (saved) {
      const data = JSON.parse(saved)
      setQuestions(data.questions)
      setStreakHistory(data.streakHistory || [])
    }
  }, [])

  if (questions.length === 0) {
    return (
      <div className="text-center py-5">
        <h5 className="text-body-secondary">Carregando gabarito...</h5>
      </div>
    )
  }

  const total = questions.length
  const acertos = questions.filter((q) => q.respostaUsuario === q.correta).length
  const erros = total - acertos
  const score = ((acertos / total) * 100).toFixed(1)

  const handleQuestionClick = (q: Question) => {
    setSelectedQuestion(q)
    setActiveTab('comentario')
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-3 p-md-4"
    >
      {/* Cabeçalho */}
      <div className="d-flex align-items-center mb-4">
        <CButton
          color="info"
          variant="outline"
          className="me-3"
          onClick={() => navigate('/simulados')}
        >
          <CIcon icon={cilArrowLeft} />
        </CButton>
        <div>
          <h3 className="fw-semibold mb-0">Simulado Revalida INEP 2025-1</h3>
          <small className="text-body-secondary">Veja seu desempenho</small>
        </div>
      </div>

      <CRow className="g-4">
        {/* Coluna esquerda */}
        <CCol lg={8}>
          {/* Resultado Geral */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <CCard className="shadow-sm card-animate mb-4">
              <CCardBody className="text-center">
                <h5 className="fw-semibold text-body-secondary mb-2">Resultado do Simulado</h5>
                <h1 className="fw-bold text-info mb-3">
                  {acertos}/{total}
                </h1>
                <p className="text-body-secondary mb-4">
                  Você acertou {acertos} de {total} questões
                </p>

                <div className="d-flex flex-wrap justify-content-center align-items-center gap-4 mb-4">
                  <div className="text-center" style={{ minWidth: '90px' }}>
                    <h4 className="text-success fw-bold mb-0">{acertos}</h4>
                    <small className="text-body-secondary">Acertos</small>
                  </div>

                  <div className="text-center" style={{ minWidth: '90px' }}>
                    <h4 className="text-danger fw-bold mb-0">{erros}</h4>
                    <small className="text-body-secondary">Erros</small>
                  </div>

                  <div className="text-center" style={{ minWidth: '90px' }}>
                    <h4 className="text-info fw-bold mb-0">{score}%</h4>
                    <small className="text-body-secondary">Aproveitamento</small>
                  </div>
                </div>


                {streakHistory.length > 0 && (
                  <div className="mt-4 text-center mb-3">
                    <h6 className="text-warning fw-semibold">
                      🔥 Maior streak: {Math.max(...streakHistory.map((s) => s.length))} acertos
                      seguidos!
                    </h6>
                    <small className="text-body-secondary">
                      Você teve {streakHistory.length} sequência(s) de streak durante o simulado.
                    </small>
                  </div>
                )}
              </CCardBody>
            </CCard>
          </motion.div>

          {/* Gabarito Detalhado */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <CCard className="shadow-sm card-animate">
              <CCardBody>
                <h5 className="fw-semibold mb-3">Gabarito Detalhado</h5>

                <div
                  className="gabarito-detalhado d-grid"
                  style={{
                    gridTemplateColumns: 'repeat(auto-fill, minmax(48px, 1fr))',
                    gap: '10px',
                  }}
                >
                  {questions.map((q, i) => {
                    const acertou = q.respostaUsuario === q.correta
                    const naoRespondeu = !q.respostaUsuario
                    const colorClass = acertou
                      ? 'border-success text-success bg-success-outline'
                      : naoRespondeu
                      ? 'border-secondary text-secondary bg-secondary-subtle'
                      : 'border-danger text-danger bg-danger-outline'

                    return (
                      <motion.div
                        key={q.id}
                        onClick={() => handleQuestionClick(q)}
                        className={`gabarito-card border text-center fw-semibold position-relative ${colorClass}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: i * 0.01 }}
                        whileHover={{ scale: 1.05 }}
                        style={{
                          height: '48px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.9rem',
                          cursor: 'pointer',
                        }}
                      >
                        {i + 1}
                        {acertou ? (
                          <CIcon
                            icon={cilCheckCircle}
                            className="position-absolute top-0 end-0 m-1 text-success"
                            size="sm"
                          />
                        ) : !naoRespondeu ? (
                          <CIcon
                            icon={cilXCircle}
                            className="position-absolute top-0 end-0 m-1 text-danger"
                            size="sm"
                          />
                        ) : null}
                      </motion.div>
                    )
                  })}
                </div>

                <div className="d-flex justify-content-center gap-4 mt-4 small text-body-secondary">
                  <div>
                    <span className="badge bg-success me-2"> </span> Corretas
                  </div>
                  <div>
                    <span className="badge bg-danger me-2"> </span> Incorretas
                  </div>
                  <div>
                    <span className="badge bg-secondary me-2"> </span> Não respondidas
                  </div>
                </div>
              </CCardBody>
            </CCard>
          </motion.div>
        </CCol>

        {/* Coluna direita */}
        <CCol lg={4}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <CCard className="shadow-sm card-animate">
              <CCardBody>
                <h5 className="fw-semibold mb-3">Análise Detalhada por Especialidade</h5>
                <p className="text-body-secondary small mb-4">
                  Visualize seu desempenho nas principais áreas médicas.
                </p>

                <div className="space-y-3">
                  {specialties.map((s) => (
                    <div key={s.name} className="mb-3">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <div className="d-flex align-items-center gap-2">
                          <s.icon size={16} className="text-info" />
                          <span className="fw-semibold small">{s.name}</span>
                        </div>
                        <CBadge className={getStatusColor(s.status)}>
                          {getStatusText(s.status)}
                        </CBadge>
                      </div>

                      <CProgress
                        value={s.progress}
                        color={
                          s.status === 'excellent'
                            ? 'success'
                            : s.status === 'good'
                            ? 'info'
                            : s.status === 'average'
                            ? 'warning'
                            : 'danger'
                        }
                        height={8}
                        className="mb-1"
                      />
                      <div className="d-flex justify-content-between small text-body-secondary">
                        <span>
                          {s.correct}/{s.questions} acertos
                        </span>
                        <span>{s.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CCardBody>
            </CCard>
          </motion.div>
        </CCol>
        {/* Coluna direita - Tópicos mais difíceis + gráfico de especialidade */}
        <CCol lg={8}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <CCard className="shadow-sm card-animate">
              <CCardBody>
                <h5 className="fw-semibold mb-3">Distribuição por Especialidade</h5>
                <p className="text-body-secondary small mb-4">
                  Percentual de participação de cada área médica neste simulado.
                </p>

                {/* Gráfico em pizza (usando Recharts) */}
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Clínica Médica', value: 28 },
                        { name: 'Pediatria', value: 21 },
                        { name: 'Cirurgia', value: 19 },
                        { name: 'Ginecologia', value: 16 },
                        { name: 'Saúde Coletiva', value: 10 },
                        { name: 'Outras', value: 6 },
                      ]}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(props) => {
                        // destructure apenas o que o Recharts garante
                        const { name, percent } = props as { name?: string; percent?: number }
                        return `${name}: ${(percent ? percent * 100 : 0).toFixed(0)}%`
                      }}
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {['#0dcaf0', '#198754', '#ffc107', '#dc3545', '#6f42c1', '#20c997'].map(
                        (color, index) => (
                          <Cell key={`cell-${index}`} fill={color} />
                        )
                      )}
                    </Pie>
                    <RechartsTooltip
                      formatter={(value: number, name: string) => [`${value}%`, name]}
                      contentStyle={{
                        backgroundColor: 'var(--cui-body-bg)',
                        border: '1px solid var(--cui-border-color)',
                        borderRadius: '8px',
                      }}
                    />

                  </PieChart>
                </ResponsiveContainer>
              </CCardBody>
            </CCard>
          </motion.div>
        </CCol>
        {/* Coluna direita */}
        <CCol lg={4}>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <CCard className="shadow-sm card-animate mb-4">
              <CCardBody>
                <h5 className="fw-semibold mb-3">Tópicos Mais Difíceis</h5>
                <p className="text-body-secondary small mb-4">
                  Áreas com menor taxa de acerto entre os candidatos neste simulado.
                </p>

                {[
                  { topic: 'Arritmias Cardíacas', score: 42, color: 'danger' },
                  { topic: 'Doenças Infecciosas', score: 48, color: 'danger' },
                  { topic: 'Neurologia Pediátrica', score: 52, color: 'warning' },
                  { topic: 'Emergências Obstétricas', score: 55, color: 'warning' },
                  { topic: 'Farmacologia Clínica', score: 58, color: 'info' },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="border rounded p-3 mb-3 bg-body-tertiary"
                    style={{ borderLeft: `4px solid var(--cui-${item.color})` }}
                  >
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <strong className="text-body">{item.topic}</strong>
                      <span className={`text-${item.color} fw-semibold`}>{item.score}%</span>
                    </div>
                    <CProgress
                      value={item.score}
                      color={item.color}
                      height={6}
                      className="progress-thin"
                    />
                  </div>
                ))}
              </CCardBody>
            </CCard>
          </motion.div>
        </CCol>
        

      </CRow>

      {/* Modal - Questão Detalhada (layout igual ao SimuladoQuiz) */}
      <CModal visible={!!selectedQuestion} onClose={() => setSelectedQuestion(null)} size="lg">
        {selectedQuestion && (
          <>
            <CModalHeader className="border-0 pb-0">
              <CModalTitle className="fw-semibold d-flex flex-column w-100">

                {/* 🔹 Linha superior — Badges, A+/A-, Favorito */}
                <div className="d-flex align-items-center justify-content-between w-100">
                  <div className="d-flex align-items-center gap-2">
                    <CBadge color="info" className="text-uppercase">
                      Questão {selectedQuestion.id}
                    </CBadge>
                    {selectedQuestion.respostaUsuario === selectedQuestion.correta ? (
                      <CBadge color="success">Correta</CBadge>
                    ) : (
                      <CBadge color="danger">Incorreta</CBadge>
                    )}
                  </div>

                  {/* 🔹 Controles de fonte e favorito */}
                  <div className="d-flex align-items-center gap-2 justify-content-center flex-grow-1">
                    <CButton
                      color="light"
                      variant="outline"
                      size="sm"
                      className="fw-semibold shadow-sm"
                      style={{
                        color: '#111',
                        backgroundColor: '#fff',
                        width: '42px',
                        textAlign: 'center',
                      }}
                      onClick={() => setFontScale((prev) => Math.max(0.8, prev - 0.1))}
                    >
                      A-
                    </CButton>

                    <CButton
                      color="light"
                      variant="outline"
                      size="sm"
                      className="fw-semibold shadow-sm"
                      style={{
                        color: '#111',
                        backgroundColor: '#fff',
                        width: '42px',
                        textAlign: 'center',
                      }}
                      onClick={() => setFontScale((prev) => Math.min(1.4, prev + 0.1))}
                    >
                      A+
                    </CButton>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <CTooltip
                      content={
                        favoriteQuestions.includes(selectedQuestion.id)
                          ? 'Remover dos favoritos'
                          : 'Adicionar aos favoritos'
                      }
                    >
                      <CButton
                        color="danger"
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFavorite(selectedQuestion.id)}
                        style={{
                          background: 'transparent',
                          border: 'none',
                          padding: '6px 8px',
                        }}
                      >
                        <CIcon
                          icon={cilHeart}
                          className={
                            favoriteQuestions.includes(selectedQuestion.id)
                              ? 'text-danger'
                              : 'text-secondary opacity-75'
                          }
                          size="lg"
                          style={{
                            transition: 'transform 0.2s ease, color 0.2s ease',
                            transform: favoriteQuestions.includes(selectedQuestion.id)
                              ? 'scale(1.2)'
                              : 'scale(1)',
                          }}
                        />
                      </CButton>
                    </CTooltip>
                  </div>
                </div>

                {/* 🔹 Linha inferior — Tempo individual e tempo médio */}
                <div
                  className="d-flex justify-content-center align-items-center gap-3 mt-2 pt-2 border-top border-secondary-subtle text-body-secondary small"
                  style={{ fontSize: '0.85rem' }}
                >
                  <div className="d-flex align-items-center gap-1">
                    <CIcon icon={cilClock} className="text-info" />
                    <span>
                      <strong>Seu tempo:</strong> 1m 42s
                    </span>
                  </div>

                  <div className="vr" style={{ opacity: 0.3, height: '14px' }}></div>

                  <div className="d-flex align-items-center gap-1">
                    <CIcon icon={cilChart} className="text-warning" />
                    <span>
                      <strong>Média da plataforma:</strong> 2m 05s
                    </span>
                  </div>
                </div>
              </CModalTitle>
            </CModalHeader>



            <CModalBody>
              {/* Enunciado */}
              <p className="fw-semibold mb-4" style={{ fontSize: `${fontScale}rem` }}>
                {selectedQuestion.enunciado}
              </p>

              {/* Alternativas */}
              <div className="d-flex flex-column gap-3">
                {selectedQuestion.alternativas.map((alt, index) => {
                  const isCorrect = alt.id === selectedQuestion.correta
                  const isUser = alt.id === selectedQuestion.respostaUsuario

                  let optionClass = 'quiz-option'
                  if (isCorrect) optionClass += ' correct'
                  else if (isUser) optionClass += ' wrong'

                  return (
                    <motion.div
                      key={alt.id}
                      className={`${optionClass} d-flex align-items-center justify-content-between`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      style={{ fontSize: `${fontScale}rem` }}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <div className="option-letter">{String.fromCharCode(65 + index)}</div>
                        <div className="option-text" style={{ fontSize: `${fontScale}rem` }}>{alt.texto}</div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>

              {/* 🔹 Bloco de feedback igual ao SimuladoQuiz */}
              <div
                className={`quiz-feedback mt-5 ${
                  selectedQuestion.respostaUsuario === selectedQuestion.correta
                    ? 'success'
                    : 'error'
                }`}
              >
                <strong>
                  {selectedQuestion.respostaUsuario === selectedQuestion.correta
                    ? 'Correto!'
                    : 'Incorreto!'}
                </strong>

                {/* 🔹 Abas de comentário e vídeo (mesma estrutura do SimuladoQuiz) */}
                {(selectedQuestion.comentario || selectedQuestion.videoUrl) && (
                  <div className="quiz-tabs mt-3">
                    <CNav variant="enclosed-pills" className="mb-3">
                      <CNavItem>
                        <CNavLink
                          active={activeTab === 'comentario'}
                          onClick={() => setActiveTab('comentario')}
                          style={{ cursor: 'pointer' }}
                        >
                          <CIcon icon={cilCommentBubble} className="me-2" />
                          Comentário
                        </CNavLink>
                      </CNavItem>

                      {selectedQuestion.videoUrl && (
                        <CNavItem>
                          <CNavLink
                            active={activeTab === 'video'}
                            onClick={() => setActiveTab('video')}
                            style={{ cursor: 'pointer' }}
                          >
                            <CIcon icon={cilVideo} className="me-2" />
                            Vídeo
                          </CNavLink>
                        </CNavItem>
                      )}
                    </CNav>

                    <CTabContent>
                      <CTabPane visible={activeTab === 'comentario'}>
                        <p className="mt-2 text-body-secondary" style={{ fontSize: `${fontScale}rem` }}>
                          {selectedQuestion.comentario || 'Comentário ainda não disponível.'}
                        </p>
                      </CTabPane>

                      {selectedQuestion.videoUrl && (
                        <CTabPane visible={activeTab === 'video'}>
                          <div className="ratio ratio-16x9">
                            <iframe
                              src={selectedQuestion.videoUrl.replace('watch?v=', 'embed/')}
                              title="Comentário em vídeo"
                              allowFullScreen
                            ></iframe>
                          </div>
                        </CTabPane>
                      )}
                    </CTabContent>
                  </div>
                )}

                {/* 🔹 Botão de sugestão (igual ao quiz) */}
                <div className="text-center mt-3">
                  <CButton
                    color="info"
                    size="sm"
                    variant="outline"
                    onClick={() => console.log('Sugerir atualização')}
                  >
                    <CIcon icon={cilCommentBubble} className="me-2" />
                    Sugerir atualização da explicação
                  </CButton>
                </div>
              </div>
            </CModalBody>
          </>
        )}
      </CModal>



    </motion.div>
  )
}

export default SimuladoGabarito
