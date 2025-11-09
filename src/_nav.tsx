import { ElementType, JSX } from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilCalendar,
  cilHome,
  cilMedicalCross,
  cibSpreaker,
  cilStorage,
  cibCoderwall,
  cilChartLine,
  cilChart,
  cilUser,
  cilCreditCard,
  cilStar,
} from '@coreui/icons'
import { CNavItem, CNavTitle } from '@coreui/react-pro'
import { Translation } from 'react-i18next'


export type Badge = {
  color: string
  text: string
}

export type NavItem = {
  badge?: Badge
  component: string | ElementType
  href?: string
  icon?: string | JSX.Element
  items?: NavItem[]
  name: string | JSX.Element
  to?: string
}

const _nav: NavItem[] = [
  {
    component: CNavItem,
    name: <Translation>{(t) => t('Início')}</Translation>,
    to: '/',
    icon: <CIcon icon={cilHome} customClassName="nav-icon" />,
    badge: {
      color: 'info-gradient',
      text: 'NEW',
    },
  },
  {
    component: CNavTitle,
    name: <Translation>{(t) => t('simulados')}</Translation>,
  },
  {
    component: CNavItem,
    name: <Translation>{(t) => t('Simulados')}</Translation>,
    to: '/simulados',
     icon: <CIcon icon={cibCoderwall} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: <Translation>{(t) => t('Banco de Questões')}</Translation>,
    to: '/banco-questoes',
    icon: <CIcon icon={cilStorage} customClassName="nav-icon" />,
  },
    {
    component: CNavItem,
    name: <Translation>{(t) => t('Habilidades Clínicas')}</Translation>,
    to: '/banco-questoes',
    icon: <CIcon icon={cilMedicalCross} customClassName="nav-icon" />,
  },
  {
    component: CNavTitle,
    name: <Translation>{(t) => t('estatísticas')}</Translation>,
  },
  {
    component: CNavItem,
    name: <Translation>{(t) => t('Meu Desempenho')}</Translation>,
    to: '/theme/colors',
    icon: <CIcon icon={cilChartLine} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: <Translation>{(t) => t('Estatísticas Revalida')}</Translation>,
    to: '/theme/typography',
    icon: <CIcon icon={cilChart} customClassName="nav-icon" />,
  },
   {
    component: CNavItem,
    name: <Translation>{(t) => t('Ranking')}</Translation>,
    to: '/leaderboard',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
  },

  {
    component: CNavTitle,
    name: <Translation>{(t) => t('Organização dos Estudos')}</Translation>,
  },
  {
    component: CNavItem,
    name: <Translation>{(t) => t('Cronograma')}</Translation>,
    icon: <CIcon icon={cilCalendar} customClassName="nav-icon" />,
    badge: {
      color: 'danger-gradient',
      text: 'PRO',
    },
    to: '/plugins/full-calendar',
  },
  {
    component: CNavTitle,
    name: <Translation>{(t) => t('plugins')}</Translation>,
  },
  {
    component: CNavItem,
    name: <Translation>{(t) => t('Integração Anki')}</Translation>,
    icon: <CIcon icon={cibSpreaker} customClassName="nav-icon" />,
    badge: {
      color: 'warning-gradient',
      text: 'API',
    },
    to: '/plugins/anki',
  },
  {
    component: CNavTitle,
    name: <Translation>{(t) => t('configuração')}</Translation>,
  },
  {
    component: CNavItem,
    name: <Translation>{(t) => t('Conta')}</Translation>,
    icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    to: '/account',
  },
  {
    component: CNavTitle,
    name: <Translation>{(t) => t('financeiro')}</Translation>,
  },
  {
    component: CNavItem,
    name: <Translation>{(t) => t('Planos')}</Translation>,
    icon: <CIcon icon={cilCreditCard} customClassName="nav-icon" />,
    to: '/planos',
  },
]

export default _nav
