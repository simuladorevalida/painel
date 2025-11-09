import React, { useEffect, useState, useRef } from 'react'
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CButton,
  CBadge,
} from '@coreui/react-pro'
import CIcon from '@coreui/icons-react'
import {
  cilArrowLeft,
  cilClock,
  cilFile,
  cilSpeedometer,
  cilUser,
  cilLightbulb,
  cilCheckCircle,
} from '@coreui/icons'
import { motion, Variants } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import LogoLoading from '../../components/LogoLoading'

interface SimuladoInfo {
  id: string
  specialty: string
  totalQuestions: number
  durationMinutes: number
  timePerQuestion: number
  difficulty: string
  exams: string[]
  areas: string[]
  conditions: string[]
  mode: string
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1], // curva "easeOut" equivalente
    },
  },
}


const SimuladoEspera: React.FC = () => {
  const { id } = useParams<{ id?: string }>()
  const navigate = useNavigate()
  const [simulado, setSimulado] = useState<SimuladoInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const clickAudio = useRef<HTMLAudioElement | null>(null)
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

  useEffect(() => {
    setTimeout(() => {
      setSimulado({
        id: id || '1',
        specialty: 'Pediatria',
        totalQuestions: 8,
        durationMinutes: 60,
        timePerQuestion: 3,
        difficulty: 'Média',
        exams: [
          'Revalida 2014-1',
          'Revalida 2015-1',
          'Revalida 2016-1',
          'Revalida 2020-2',
          'Revalida 2023-1',
          'Revalida 2025-1',
        ],
        areas: ['Doenças respiratórias'],
        conditions: ['Asma'],
        mode: 'Solo Personalizado',
      })
      setLoading(false)
    }, 2500)
  }, [id])

  useEffect(() => {
      clickAudio.current = new Audio('./sounds/modern-click.wav')
      clickAudio.current.volume = 0.2
    }, [])

  const playClickSound = () => {
    if (isMobile || !clickAudio.current) return // 🚫 não toca no mobile
    clickAudio.current.currentTime = 0
    clickAudio.current.play().catch(() => {})
  }

  if (loading || !simulado) {
    return (
      <div
        className="d-flex flex-column align-items-center justify-content-center"
        style={{
          minHeight: '80vh',
          width: '100%',
          textAlign: 'center',
        }}
      >
        <LogoLoading />

        <motion.h5
          className="text-body-secondary mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
        >
          Preparando seu simulado...
        </motion.h5>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="p-3 p-md-4"
    >
      {/* Cabeçalho */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="d-flex align-items-center mb-4"
      >
        <CButton color="info" variant="outline" className="me-3" onClick={() => { playClickSound(), navigate(-1)}}>
          <CIcon icon={cilArrowLeft} />
        </CButton>
        <div>
          <h3 className="mb-0 fw-semibold">Simulado Personalizado - {simulado.specialty}</h3>
          <small className="text-body-secondary">
            Preparação para o simulado personalizado
          </small>
        </div>
      </motion.div>

      <CRow className="g-4">
        {/* Coluna esquerda */}
        <CCol lg={8}>
          {/* Informações do Exame */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
            <CCard className="shadow-sm mb-4 card-animate">
              <CCardBody>
                <h5 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                  <CIcon icon={cilFile} className="text-info" />
                  Informações do Exame
                </h5>
                <CRow className="text-center">
                  <CCol xs={6} md={3}>
                    <h4 className="fw-bold mb-0">{simulado.totalQuestions}</h4>
                    <small className="text-body-secondary">Questões</small>
                  </CCol>
                  <CCol xs={6} md={3}>
                    <h4 className="fw-bold mb-0">{Math.floor(simulado.durationMinutes / 60)}h</h4>
                    <small className="text-body-secondary">Duração Total</small>
                  </CCol>
                  <CCol xs={6} md={3}>
                    <h4 className="fw-bold mb-0">{simulado.timePerQuestion}min</h4>
                    <small className="text-body-secondary">Por Questão</small>
                  </CCol>
                  <CCol xs={6} md={3}>
                    <h4 className="fw-bold mb-0">—</h4>
                    <small className="text-body-secondary">Dificuldade</small>
                  </CCol>
                </CRow>
              </CCardBody>
            </CCard>
          </motion.div>

          {/* Pronto para Começar (Mobile) */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1}>
            <CCard className="shadow-sm mb-4 d-lg-none card-animate">
              <CCardBody>
                <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                  <CIcon icon={cilUser} className="text-info" />
                  Pronto para Começar?
                </h6>
                <p className="text-body-secondary small mb-4">
                  Você está prestes a iniciar o Simulado Personalizado - {simulado.specialty}.
                </p>
                <motion.div whileTap={{ scale: 0.97 }}>
                  <CButton
                    color="info"
                    size="lg"
                    className="w-100 text-white mb-2"
                    onClick={() => navigate(`/simulados/iniciar/${simulado.id}`)}
                  >
                    <CIcon icon={cilCheckCircle} className="me-2" />
                    Iniciar Simulado
                  </CButton>
                </motion.div>
                <CButton
                  color="info"
                  variant="outline"
                  className="w-100"
                  onClick={() => navigate(-1)}
                >
                  Cancelar
                </CButton>
              </CCardBody>
            </CCard>
          </motion.div>

          {/* Configuração do Simulado */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}>
            <CCard className="shadow-sm card-animate">
              <CCardBody>
                <h5 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                  <CIcon icon={cilSpeedometer} className="text-info" />
                  Configuração do Simulado
                </h5>
                <p className="text-body-secondary mb-4">
                  Este simulado foi <strong>personalizado</strong> com base nas informações
                  selecionadas abaixo.
                </p>

                <div className="mb-3">
                  <h6 className="fw-semibold mb-2 text-body">Exames das Provas</h6>
                  <div className="d-flex flex-wrap gap-2">
                    {simulado.exams.map((exam, i) => (
                      <CBadge key={i} color="light" textColor="dark">
                        {exam}
                      </CBadge>
                    ))}
                  </div>
                </div>

                <div className="mb-3">
                  <h6 className="fw-semibold mb-2 text-body">Especialidades</h6>
                  <CBadge color="info" className="text-white">{simulado.specialty}</CBadge>
                </div>

                <div className="mb-3">
                  <h6 className="fw-semibold mb-2 text-body">Áreas</h6>
                  {simulado.areas.map((a, i) => (
                    <CBadge key={i} color="light" textColor="dark">
                      {a}
                    </CBadge>
                  ))}
                </div>

                <div>
                  <h6 className="fw-semibold mb-2 text-body">Condições</h6>
                  {simulado.conditions.map((c, i) => (
                    <CBadge key={i} color="light" textColor="dark">
                      {c}
                    </CBadge>
                  ))}
                </div>
              </CCardBody>
            </CCard>
          </motion.div>
        </CCol>

        {/* Coluna direita */}
        <CCol lg={4}>
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}>
            <CCard className="shadow-sm mb-4 card-animate">
              <CCardBody>
                <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                  <CIcon icon={cilClock} className="text-info" />
                  Tempo de Prova
                </h6>
                <div className="text-center mb-3">
                  <h2 className="fw-bold text-info mb-0">00:24:00</h2>
                  <small className="text-body-secondary">Tempo Total</small>
                </div>
                <ul className="list-unstyled mb-0 text-body-secondary small">
                  <li>Por questão: {simulado.timePerQuestion} minutos</li>
                  <li>Questões: {simulado.totalQuestions}</li>
                  <li>Modalidade: {simulado.mode}</li>
                </ul>
              </CCardBody>
            </CCard>
          </motion.div>

          {/* Pronto para Começar (Desktop) */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}>
            <CCard className="shadow-sm mb-4 d-none d-lg-block card-animate">
              <CCardBody>
                <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                  <CIcon icon={cilUser} className="text-info" />
                  Pronto para Começar?
                </h6>
                <p className="text-body-secondary small mb-4">
                  Você está prestes a iniciar o Simulado Personalizado - {simulado.specialty}.
                </p>
                <motion.div whileTap={{ scale: 0.97 }}>
                  <CButton
                    color="info"
                    size="lg"
                    className="w-100 text-white mb-2"
                    onClick={() => { playClickSound(), navigate(`/simulados/iniciar/${simulado.id}`)}}
                  >
                    <CIcon icon={cilCheckCircle} className="me-2" />
                    Iniciar Simulado
                  </CButton>
                </motion.div>
                <CButton
                  color="info"
                  variant="outline"
                  className="w-100"
                  onClick={() => navigate(-1)}
                >
                  Cancelar
                </CButton>
              </CCardBody>
            </CCard>
          </motion.div>

          {/* Dicas */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={5}>
            <CCard className="shadow-sm card-animate">
              <CCardBody>
                <h6 className="fw-semibold mb-3 d-flex align-items-center gap-2">
                  <CIcon icon={cilLightbulb} className="text-warning" />
                  Dicas Importantes
                </h6>
                <ul className="text-body-secondary small mb-0 ps-3">
                  <li>Leia cada questão com atenção</li>
                  <li>Gerencie bem o seu tempo</li>
                  <li>Não deixe questões em branco</li>
                  <li>Mantenha a calma e o foco</li>
                </ul>
              </CCardBody>
            </CCard>
          </motion.div>
        </CCol>
      </CRow>
    </motion.div>
  )
}

export default SimuladoEspera
