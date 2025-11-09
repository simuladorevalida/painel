import React, { ReactNode } from 'react'
import { Translation } from 'react-i18next'
import ProtectedRoute from './components/auth/ProtectedRoute'

export type Route = {
  path?: string
  exact?: boolean
  name?: ReactNode
  element?: React.ComponentType<any> | React.ReactElement
  routes?: Route[]
}

const Dashboard = React.lazy(() => import('./views/dashboard/Dashboard'))
const Simulados = React.lazy(() => import('./views/simulados/Simulados'))
const SimuladoEspera = React.lazy(() => import('./views/simulados/SimuladoEspera'))
const SimuladoQuiz = React.lazy(() => import('./views/simulados/SimuladoQuiz'))
const SimuladoGabarito = React.lazy(() => import('./views/simulados/SimuladoGabarito'))
const BancoQuestoes = React.lazy(() => import('./views/banco-questoes/BancoQuestoes'))
const Leaderboard = React.lazy(() => import('./views/leaderboard/Leaderboard'))
const Login = React.lazy(() => import('./views/login/Login')) // 🔹 página pública de login

const routes: Route[] = [
  {
    path: '/', // Nova rota raiz para proteção
    exact: true,
    element: () => (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/login',
    name: 'Login',
    element: Login,
  },
  {
    path: '/simulados',
    name: <Translation>{(t) => t('Simulados')}</Translation>,
    element: () => (
      <ProtectedRoute>
        <Simulados />
      </ProtectedRoute>
    ),
  },
  {
    path: '/simulados/espera/:id',
    name: 'SimuladoEspera',
    element: () => (
      <ProtectedRoute>
        <SimuladoEspera />
      </ProtectedRoute>
    ),
  },
  {
    path: '/simulados/iniciar/:id',
    name: 'SimuladoQuiz',
    element: () => (
      <ProtectedRoute>
        <SimuladoQuiz />
      </ProtectedRoute>
    ),
  },
  {
    path: '/simulados/gabarito/:id',
    name: 'SimuladoGabarito',
    element: () => (
      <ProtectedRoute>
        <SimuladoGabarito />
      </ProtectedRoute>
    ),
  },
  {
    path: '/banco-questoes',
    name: <Translation>{(t) => t('Banco de Questões')}</Translation>,
    element: () => (
      <ProtectedRoute>
        <BancoQuestoes />
      </ProtectedRoute>
    ),
  },
  {
    path: '/leaderboard',
    name: <Translation>{(t) => t('Ranking')}</Translation>,
    element: () => (
      <ProtectedRoute>
        <Leaderboard />
      </ProtectedRoute>
    ),
  },
]

export default routes
