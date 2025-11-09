import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CSpinner,
  CAlert,
  CFormSelect,
  CBadge,
  CInputGroup,
  CInputGroupText,
  CFormInput,
} from '@coreui/react-pro'
import CIcon from '@coreui/icons-react'
import { cilSearch, cilFilter } from '@coreui/icons'
import { supabase, ExamEdition, Question } from '../../lib/supabase'
import './banco-questoes.scss'

const BancoQuestoes: React.FC = () => {
  const [examEditions, setExamEditions] = useState<ExamEdition[]>([])
  const [questions, setQuestions] = useState<Question[]>([])
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedExam, setSelectedExam] = useState<string>('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [selectedTopic, setSelectedTopic] = useState('')

  useEffect(() => {
    fetchExamEditions()
  }, [])

  useEffect(() => {
    if (selectedExam) {
      fetchQuestions(selectedExam)
    }
  }, [selectedExam])

  useEffect(() => {
    filterQuestions()
  }, [questions, searchTerm, selectedDifficulty, selectedTopic])

  const fetchExamEditions = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('exam_editions')
        .select('*')
        .order('year', { ascending: false })

      if (error) throw error
      setExamEditions(data || [])
      if (data && data.length > 0) {
        setSelectedExam(data[0].id)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load exams')
    } finally {
      setLoading(false)
    }
  }

  const fetchQuestions = async (examId: string) => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('questions')
        .select('*')
        .eq('exam_edition_id', examId)
        .order('question_number', { ascending: true })

      if (error) throw error
      setQuestions(data || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load questions')
    } finally {
      setLoading(false)
    }
  }

  const filterQuestions = () => {
    let filtered = [...questions]

    if (searchTerm) {
      filtered = filtered.filter((q) =>
        q.question_text.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (selectedDifficulty) {
      filtered = filtered.filter((q) => q.difficulty === selectedDifficulty)
    }

    if (selectedTopic) {
      filtered = filtered.filter((q) => q.topic === selectedTopic)
    }

    setFilteredQuestions(filtered)
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'success'
      case 'medium':
        return 'warning'
      case 'hard':
        return 'danger'
      default:
        return 'secondary'
    }
  }

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'Fácil'
      case 'medium':
        return 'Médio'
      case 'hard':
        return 'Difícil'
      default:
        return difficulty
    }
  }

  const uniqueTopics = Array.from(new Set(questions.map((q) => q.topic).filter(Boolean)))
  const selectedExamData = examEditions.find((e) => e.id === selectedExam)

  if (loading && examEditions.length === 0) {
    return (
      <CRow>
        <CCol xs={12} className="text-center py-5">
          <CSpinner color="primary" />
        </CCol>
      </CRow>
    )
  }

  if (error) {
    return (
      <CRow>
        <CCol xs={12}>
          <CAlert color="danger">{error}</CAlert>
        </CCol>
      </CRow>
    )
  }

  return (
    <>
      <CRow className="mb-4">
        <CCol>
          <h1 className="display-5 mb-2">Banco de Questões</h1>
          <p className="text-body-secondary">
            Explore questões de edições anteriores do Revalida INEP
          </p>
        </CCol>
      </CRow>

      <CRow className="mb-4">
        <CCol>
          <CCard>
            <CCardHeader>
              <div className="d-flex align-items-center gap-2">
                <CIcon icon={cilFilter} />
                <strong>Filtros</strong>
              </div>
            </CCardHeader>
            <CCardBody>
              <CRow className="g-3">
                <CCol xs={12} md={6} lg={3}>
                  <label className="form-label small fw-semibold">Edição da Prova</label>
                  <CFormSelect
                    value={selectedExam}
                    onChange={(e) => setSelectedExam(e.target.value)}
                  >
                    {examEditions.map((exam) => (
                      <option key={exam.id} value={exam.id}>
                        {exam.year} - {exam.edition}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>

                <CCol xs={12} md={6} lg={3}>
                  <label className="form-label small fw-semibold">Dificuldade</label>
                  <CFormSelect
                    value={selectedDifficulty}
                    onChange={(e) => setSelectedDifficulty(e.target.value)}
                  >
                    <option value="">Todas</option>
                    <option value="easy">Fácil</option>
                    <option value="medium">Médio</option>
                    <option value="hard">Difícil</option>
                  </CFormSelect>
                </CCol>

                <CCol xs={12} md={6} lg={3}>
                  <label className="form-label small fw-semibold">Tópico</label>
                  <CFormSelect
                    value={selectedTopic}
                    onChange={(e) => setSelectedTopic(e.target.value)}
                  >
                    <option value="">Todos</option>
                    {uniqueTopics.map((topic) => (
                      <option key={topic} value={topic || ''}>
                        {topic}
                      </option>
                    ))}
                  </CFormSelect>
                </CCol>

                <CCol xs={12} md={6} lg={3}>
                  <label className="form-label small fw-semibold">Buscar</label>
                  <CInputGroup>
                    <CInputGroupText>
                      <CIcon icon={cilSearch} />
                    </CInputGroupText>
                    <CFormInput
                      placeholder="Buscar questão..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </CInputGroup>
                </CCol>
              </CRow>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {selectedExamData && (
        <CRow className="mb-4">
          <CCol>
            <CCard className="bg-primary-gradient text-white">
              <CCardBody>
                <CRow className="align-items-center">
                  <CCol xs={12} md={8}>
                    <h4 className="mb-2">
                      Revalida {selectedExamData.year} - {selectedExamData.edition}
                    </h4>
                    <p className="mb-0 opacity-75">
                      {filteredQuestions.length} de {questions.length} questões
                    </p>
                  </CCol>
                  <CCol xs={12} md={4} className="text-md-end mt-3 mt-md-0">
                    <div className="d-inline-flex gap-3">
                      <div>
                        <div className="fs-3 fw-bold">{selectedExamData.total_questions}</div>
                        <small className="opacity-75">Total</small>
                      </div>
                      <div>
                        <div className="fs-3 fw-bold">{selectedExamData.duration_minutes}min</div>
                        <small className="opacity-75">Duração</small>
                      </div>
                    </div>
                  </CCol>
                </CRow>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      )}

      {loading ? (
        <CRow>
          <CCol xs={12} className="text-center py-5">
            <CSpinner color="primary" />
            <p className="mt-3 text-body-secondary">Carregando questões...</p>
          </CCol>
        </CRow>
      ) : filteredQuestions.length === 0 ? (
        <CRow>
          <CCol xs={12}>
            <CAlert color="info">
              <h5 className="alert-heading">Nenhuma questão encontrada</h5>
              <p className="mb-0">
                {questions.length === 0
                  ? 'Esta edição ainda não possui questões cadastradas.'
                  : 'Nenhuma questão corresponde aos filtros selecionados. Tente ajustar os filtros.'}
              </p>
            </CAlert>
          </CCol>
        </CRow>
      ) : (
        <CRow className="g-4">
          {filteredQuestions.map((question) => (
            <CCol xs={12} key={question.id}>
              <CCard className="question-card h-100">
                <CCardBody>
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex gap-2 align-items-center">
                      <CBadge color="primary" className="question-number">
                        Questão {question.question_number}
                      </CBadge>
                      <CBadge color={getDifficultyColor(question.difficulty)}>
                        {getDifficultyLabel(question.difficulty)}
                      </CBadge>
                      {question.topic && <CBadge color="info">{question.topic}</CBadge>}
                    </div>
                  </div>

                  <div className="question-text mb-4">
                    <p className="mb-0">{question.question_text}</p>
                  </div>

                  <div className="options-list">
                    {['a', 'b', 'c', 'd', 'e'].map((letter) => {
                      const optionKey = `option_${letter}` as keyof Question
                      const optionText = question[optionKey]
                      if (!optionText) return null

                      const isCorrect = question.correct_answer.toLowerCase() === letter

                      return (
                        <div
                          key={letter}
                          className={`option-item ${isCorrect ? 'correct-option' : ''}`}
                        >
                          <div className="option-letter">{letter.toUpperCase()}</div>
                          <div className="option-text">{optionText}</div>
                          {isCorrect && <div className="correct-badge">✓ Correta</div>}
                        </div>
                      )
                    })}
                  </div>

                  {question.explanation && (
                    <div className="explanation-box mt-4">
                      <h6 className="mb-2">
                        <span className="me-2">💡</span>Explicação
                      </h6>
                      <p className="mb-0">{question.explanation}</p>
                    </div>
                  )}
                </CCardBody>
              </CCard>
            </CCol>
          ))}
        </CRow>
      )}
    </>
  )
}

export default BancoQuestoes
