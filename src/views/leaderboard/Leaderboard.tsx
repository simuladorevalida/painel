import React, { useMemo, useRef, useState, useEffect } from 'react'
import {
  CRow,
  CCol,
  CCard,
  CCardBody,
  CCardHeader,
  CButton,
  CBadge,
  CNav,
  CNavItem,
  CNavLink,
  CTabContent,
  CTabPane,
} from '@coreui/react-pro'
import {
  Trophy,
  TrendingUp,
  Clock,
  Star,
  Crown,
  Medal,
  Zap,
  Award,
  BookOpen,
  ChartLine,
} from 'lucide-react'

import { motion, AnimatePresence } from 'framer-motion'
import './leaderboard.scss' // opcional: reaproveita estilos (cards, glass, etc.)

// ============================
// Mock leaderboard data (igual ao exemplo)
// ============================
const leaderboardData = {
  global: [
    { rank: 1, name: 'Alex Morgan', avatar: '/student-studying.png', points: 2450, level: 28, streak: 45, badges: 12, change: 0, country: 'USA' },
    { rank: 2, name: 'Sarah Johnson', avatar: '/diverse-student-studying.png', points: 2380, level: 27, streak: 32, badges: 10, change: 1, country: 'Canada' },
    { rank: 3, name: 'Mike Kim', avatar: '/diverse-students-studying.png', points: 2290, level: 26, streak: 28, badges: 9, change: -1, country: 'South Korea' },
    { rank: 4, name: 'Emma Wilson', avatar: '/student-avatar.png', points: 2180, level: 25, streak: 22, badges: 8, change: 2, country: 'UK' },
    { rank: 5, name: 'Carlos Rodriguez', avatar: '/student-studying.png', points: 2150, level: 24, streak: 19, badges: 7, change: -1, country: 'Spain' },
    { rank: 156, name: 'John Smith (You)', avatar: '/student-avatar.png', points: 1250, level: 18, streak: 12, badges: 4, change: 3, country: 'USA', isCurrentUser: true },
  ],
  weekly: [
    { rank: 1, name: 'Emma Wilson', avatar: '/student-avatar.png', points: 450, level: 25, streak: 7, badges: 2, change: 0, country: 'UK' },
    { rank: 2, name: 'Alex Morgan', avatar: '/student-studying.png', points: 420, level: 28, streak: 7, badges: 1, change: 1, country: 'USA' },
    { rank: 3, name: 'Sarah Johnson', avatar: '/diverse-student-studying.png', points: 380, level: 27, streak: 6, badges: 1, change: -1, country: 'Canada' },
    { rank: 42, name: 'John Smith (You)', avatar: '/student-avatar.png', points: 180, level: 18, streak: 5, badges: 1, change: 8, country: 'USA', isCurrentUser: true },
  ],
  subjects: {
    mathematics: [
      { rank: 1, name: 'Alex Morgan', avatar: '/student-studying.png', points: 890, accuracy: 94, quizzes: 45, change: 0, country: 'USA' },
      { rank: 2, name: 'Mike Kim', avatar: '/diverse-students-studying.png', points: 850, accuracy: 92, quizzes: 42, change: 1, country: 'South Korea' },
      { rank: 3, name: 'Sarah Johnson', avatar: '/diverse-student-studying.png', points: 820, accuracy: 89, quizzes: 38, change: -1, country: 'Canada' },
      { rank: 23, name: 'John Smith (You)', avatar: '/student-avatar.png', points: 420, accuracy: 87, quizzes: 24, change: 2, country: 'USA', isCurrentUser: true },
    ],
  },
} as const

// ============================
// Helpers UI (ícones, badges, variações CoreUI)
// ============================
const RankIcon: React.FC<{ rank: number }> = ({ rank }) => {
  if (rank === 1) return <Crown className="me-1" size={22} color="#eab308" />
  if (rank === 2) return <Medal className="me-1" size={20} color="#9ca3af" />
  if (rank === 3) return <Medal className="me-1" size={20} color="#b45309" />
  return (
    <div
      className="d-inline-flex align-items-center justify-content-center rounded-circle bg-body-secondary text-body fw-bold me-2"
      style={{ width: 32, height: 32, fontSize: 12 }}
    >
      {rank}
    </div>
  )
}

const ChangeIndicator: React.FC<{ change: number | undefined }> = ({ change }) => {
  if (!change) return <small className="text-body-secondary">-</small>
  if (change > 0)
    return (
      <small className="text-success d-inline-flex align-items-center">
        <TrendingUp size={14} className="me-1" />+{change}
      </small>
    )
  return (
    <small className="text-danger d-inline-flex align-items-center">
      <TrendingUp size={14} className="me-1 rotate-180" />
      {change}
    </small>
  )
}

const AvatarImg: React.FC<{ src?: string; name: string; size?: number; ringColor?: string }> = ({
  src,
  name,
  size = 48,
  ringColor,
}) => {
  const initials = useMemo(
    () =>
      name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
    [name],
  )

  return (
    <div
      className="rounded-circle position-relative overflow-hidden flex-shrink-0"
      style={{
        width: size,
        height: size,
        border: ringColor ? `3px solid ${ringColor}` : '1px solid var(--cui-border-color, #2f2f2f)',
      }}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} width={size} height={size} style={{ objectFit: 'cover' }} />
      ) : (
        <div className="w-100 h-100 d-flex align-items-center justify-content-center bg-body-secondary">
          <span className="fw-bold">{initials}</span>
        </div>
      )}
    </div>
  )
}

// ============================
// Componente principal
// ============================
const Leaderboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'global' | 'weekly' | 'subjects'>('global')
  const [selectedSubject, setSelectedSubject] = useState<'mathematics' | 'science' | 'history' | 'literature'>('mathematics')
  const clickAudio = useRef<HTMLAudioElement | null>(null)

  const currentUserGlobal = leaderboardData.global.find((u) => (u as any).isCurrentUser)
  const currentUserWeekly = leaderboardData.weekly.find((u) => (u as any).isCurrentUser)

  useEffect(() => {
    clickAudio.current = new Audio('/sounds/modern-click.wav')
    if (clickAudio.current) clickAudio.current.volume = 0.18
  }, [])
  const playClick = () => clickAudio.current?.play().catch(() => {})

  // ============================
  // Blocos visuais prontos
  // ============================
  

  const YourStats = () => (
    <CCard className="mb-4 border-info-subtle">
      <CCardHeader className="bg-transparent">
        <h6 className="fw-semibold mb-0">Sua posição</h6>
        <small className="text-body-secondary">Resumo nas principais categorias</small>
      </CCardHeader>
      <CCardBody>
        <CRow className="g-3">
          <CCol xs={12} md={4}>
            <div className="p-3 rounded border bg-body">
              <div className="fs-5 fw-bold text-info mb-1">#{currentUserGlobal?.rank ?? '-'}</div>
              <div className="small text-body-secondary mb-1">Ranking global</div>
              <ChangeIndicator change={currentUserGlobal?.change} />
            </div>
          </CCol>
          <CCol xs={12} md={4}>
            <div className="p-3 rounded border bg-body">
              <div className="fs-5 fw-bold text-primary mb-1">#{currentUserWeekly?.rank ?? '-'}</div>
              <div className="small text-body-secondary mb-1">Ranking semanal</div>
              <ChangeIndicator change={currentUserWeekly?.change} />
            </div>
          </CCol>
          <CCol xs={12} md={4}>
            <div className="p-3 rounded border bg-body">
              <div className="fs-5 fw-bold text-success mb-1">{currentUserGlobal?.points ?? '-'}</div>
              <div className="small text-body-secondary mb-1">Pontos totais</div>
              <small className="text-body-secondary">Nível {currentUserGlobal?.level ?? '-'}</small>
            </div>
          </CCol>
        </CRow>
      </CCardBody>
    </CCard>
  )

  const Podium = () => (
    <div className="p-4 mb-3 rounded border" style={{ background: 'linear-gradient(90deg, #fef9c3, #ffedd5)' }}>
      <CRow className="g-4 align-items-end text-center">
        {leaderboardData.global.slice(0, 3).map((user, index) => {
          const isFirst = index === 0
          const isSecond = index === 1
          const ring = isFirst ? '#f59e0b' : isSecond ? '#d1d5db' : '#b45309'
          return (
            <CCol key={user.rank} xs={4} className={isFirst ? 'order-2' : isSecond ? 'order-1' : 'order-3'}>
              <div className={`mb-2 ${isFirst ? 'scale-110' : ''}`} style={{ transformOrigin: 'bottom center' }}>
                <div className="position-relative d-inline-block">
                  <AvatarImg src={user.avatar} name={user.name} size={isFirst ? 84 : 68} ringColor={ring} />
                  <div
                    className="position-absolute d-flex align-items-center justify-content-center rounded-circle"
                    style={{
                      width: 28,
                      height: 28,
                      top: -10,
                      right: -10,
                      background: isFirst ? '#eab308' : isSecond ? '#9ca3af' : '#b45309',
                    }}
                  >
                    {isFirst ? <Crown size={16} color="#fff" /> : <Medal size={16} color="#fff" />}
                  </div>
                </div>
              </div>
              <div className="fw-semibold small">{user.name}</div>
              <div className="fw-bold text-primary">{user.points.toLocaleString()}</div>
              <small className="text-body-secondary">Nível {user.level}</small>
            </CCol>
          )
        })}
      </CRow>
    </div>
  )

  const GlobalList = () => (
    <div className="d-flex flex-column gap-3">
      {leaderboardData.global.slice(3).map((user) => (
        <motion.div key={user.rank} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <div
            className={`d-flex align-items-center justify-content-between p-3 rounded border ${
              (user as any).isCurrentUser ? 'border-info bg-info bg-opacity-10 shadow-sm' : 'bg-body'
            }`}
          >
            <div className="d-flex align-items-center gap-3">
              <RankIcon rank={user.rank} />
              <AvatarImg src={user.avatar} name={user.name} size={48} />
              <div>
                <div className="d-flex align-items-center gap-2">
                  <span className={`fw-semibold ${((user as any).isCurrentUser && 'text-info') || ''}`}>{user.name}</span>
                  {(user as any).isCurrentUser && <CBadge color="secondary">Você</CBadge>}
                </div>
                <div className="d-flex align-items-center gap-3 small text-body-secondary">
                  <span>Nível {user.level}</span>
                  <span className="d-inline-flex align-items-center gap-1">
                    <Zap size={14} /> {user.streak} dias de streak
                  </span>
                  <span className="d-inline-flex align-items-center gap-1">
                    <Award size={14} /> {user.badges} badges
                  </span>
                </div>
              </div>
            </div>
            <div className="text-end">
              <div className="fs-5 fw-bold text-primary">{user.points.toLocaleString()}</div>
              <small className="text-body-secondary d-block">pontos</small>
              <ChangeIndicator change={user.change} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )

  const WeeklyList = () => (
    <div className="d-flex flex-column gap-3">
      {leaderboardData.weekly.map((user) => (
        <motion.div key={user.rank} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
          <div
            className={`d-flex align-items-center justify-content-between p-3 rounded border ${
              (user as any).isCurrentUser ? 'border-info bg-info bg-opacity-10 shadow-sm' : 'bg-body'
            }`}
          >
            <div className="d-flex align-items-center gap-3">
              <RankIcon rank={user.rank} />
              <AvatarImg src={user.avatar} name={user.name} size={48} />
              <div>
                <div className="d-flex align-items-center gap-2">
                  <span className={`fw-semibold ${((user as any).isCurrentUser && 'text-info') || ''}`}>{user.name}</span>
                  {(user as any).isCurrentUser && <CBadge color="secondary">Você</CBadge>}
                </div>
                <div className="d-flex align-items-center gap-3 small text-body-secondary">
                  <span>Nível {user.level}</span>
                  <span className="d-inline-flex align-items-center gap-1">
                    <Zap size={14} /> {user.streak}/7 dias
                  </span>
                  <span className="d-inline-flex align-items-center gap-1">
                    <Award size={14} /> {user.badges} novos badges
                  </span>
                </div>
              </div>
            </div>
            <div className="text-end">
              <div className="fs-5 fw-bold text-success">{user.points}</div>
              <small className="text-body-secondary d-block">pontos semanais</small>
              <ChangeIndicator change={user.change} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )

  const SubjectToolbar = () => (
    <div className="d-flex flex-wrap gap-2 mb-3">
      {(['mathematics', 'science', 'history', 'literature'] as const).map((s) => (
        <CButton
          key={s}
          color={selectedSubject === s ? 'info' : 'outline-info'}
          size="sm"
          onClick={() => {
            setSelectedSubject(s)
            playClick()
          }}
        >
          {s === 'mathematics' && 'Matemática'}
          {s === 'science' && 'Ciências'}
          {s === 'history' && 'História'}
          {s === 'literature' && 'Literatura'}
        </CButton>
      ))}
    </div>
  )

  const SubjectList = () => {
    const list = leaderboardData.subjects.mathematics // mock único (igual ao exemplo)
    return (
      <div className="d-flex flex-column gap-3">
        {list.map((user) => (
          <motion.div key={user.rank} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            <div
              className={`d-flex align-items-center justify-content-between p-3 rounded border ${
                (user as any).isCurrentUser ? 'border-info bg-info bg-opacity-10 shadow-sm' : 'bg-body'
              }`}
            >
              <div className="d-flex align-items-center gap-3">
                <RankIcon rank={user.rank} />
                <AvatarImg src={user.avatar} name={user.name} size={48} />
                <div>
                  <div className="d-flex align-items-center gap-2">
                    <span className={`fw-semibold ${((user as any).isCurrentUser && 'text-info') || ''}`}>{user.name}</span>
                    {(user as any).isCurrentUser && <CBadge color="secondary">Você</CBadge>}
                  </div>
                  <div className="d-flex align-items-center gap-3 small text-body-secondary">
                    <span>{user.accuracy}% de acerto</span>
                    <span className="d-inline-flex align-items-center gap-1">
                      <BookOpen size={14} /> {user.quizzes} quizzes
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-end">
                <div className="fs-5 fw-bold text-primary">{user.points}</div>
                <small className="text-body-secondary d-block">pontos no tema</small>
                <ChangeIndicator change={user.change} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <>
      
      {/* Estatísticas do usuário */}
      <YourStats />

      {/* Tabs estilo CoreUI (CNav / CTabPane) */}
      <CRow className="mb-3">
        <CCol>
          <CNav variant="tabs" role="tablist">
            <CNavItem>
              <CNavLink
                active={activeTab === 'global'}
                onClick={() => {
                  setActiveTab('global')
                  playClick()
                }}
                role="tab"
              >
                <Trophy size={18} className="me-2" />
                Global
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeTab === 'weekly'}
                onClick={() => {
                  setActiveTab('weekly')
                  playClick()
                }}
                role="tab"
              >
                <Clock size={18} />
                Semanal
              </CNavLink>
            </CNavItem>
            <CNavItem>
              <CNavLink
                active={activeTab === 'subjects'}
                onClick={() => {
                  setActiveTab('subjects')
                  playClick()
                }}
                role="tab"
              >
                <Star size={18} />
                Especialidades
              </CNavLink>
            </CNavItem>
          </CNav>
        </CCol>
      </CRow>

      <CTabContent>
        <AnimatePresence mode="wait">
          {activeTab === 'global' && (
            <CTabPane visible role="tabpanel">
              <CCard className="mb-4">
                <CCardHeader className="bg-transparent d-flex align-items-center justify-content-between">
                  <div>
                    <h6 className="fw-semibold mb-0">Ranking Global</h6>
                    <small className="text-body-secondary">Top de todos os tempos</small>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <ChartLine size={18} />
                    <small className="fw-medium">All time</small>
                  </div>
                </CCardHeader>
                <CCardBody>
                  <Podium />
                  <GlobalList />
                </CCardBody>
              </CCard>
            </CTabPane>
          )}

          {activeTab === 'weekly' && (
            <CTabPane visible role="tabpanel">
              <CCard className="mb-4">
                <CCardHeader className="bg-transparent d-flex align-items-center justify-content-between">
                  <div>
                    <h6 className="fw-semibold mb-0">Ranking Semanal</h6>
                    <small className="text-body-secondary">Quem mais pontuou nesta semana</small>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <TrendingUp size={18} className="text-primary" />
                    <small className="fw-medium">This week</small>
                  </div>
                </CCardHeader>
                <CCardBody>
                  <WeeklyList />
                </CCardBody>
              </CCard>
            </CTabPane>
          )}

          {activeTab === 'subjects' && (
            <CTabPane visible role="tabpanel">
              <CCard className="mb-4">
                <CCardHeader className="bg-transparent d-flex align-items-center justify-content-between">
                  <div>
                    <h6 className="fw-semibold mb-0 text-capitalize">{selectedSubject} • Leaderboard</h6>
                    <small className="text-body-secondary">Top do tema selecionado</small>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <BookOpen size={18} className="text-info" />
                    <small className="fw-medium text-capitalize">{selectedSubject}</small>
                  </div>
                </CCardHeader>
                <CCardBody>
                  <SubjectToolbar />
                  <SubjectList />
                </CCardBody>
              </CCard>
            </CTabPane>
          )}
        </AnimatePresence>
      </CTabContent>
    </>
  )
}

export default Leaderboard
