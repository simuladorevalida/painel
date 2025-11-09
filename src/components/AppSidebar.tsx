import { NavLink } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'

import {
  CCloseButton,
  CSidebar,
  CSidebarBrand,
  CSidebarHeader,
  CSidebarToggler,
} from '@coreui/react-pro'

import { AppSidebarNav } from './AppSidebarNav'

// ✅ agora usando SVGs diretos
import Logo from '../assets/brand/logo.svg'
import Revalida from '../assets/brand/revalida-icon.svg'

// sidebar nav config
import navigation from '../_nav'

import type { State } from '../store'

const AppSidebar = () => {
  const dispatch = useDispatch()
  const unfoldable = useSelector((state: State) => state.sidebarUnfoldable)
  const sidebarShow = useSelector((state: State) => state.sidebarShow)

  return (
    <CSidebar
      className="bg-dark-gradient border-end"
      colorScheme="dark"
      position="fixed"
      unfoldable={unfoldable}
      visible={sidebarShow}
      onVisibleChange={(visible) => {
        dispatch({ type: 'set', sidebarShow: visible })
      }}
    >
      <CSidebarHeader className="border-bottom">
        <CSidebarBrand as={NavLink} to="/" className="flex items-center gap-2">
          {/* Logo completo (versão grande) */}
          <img
            src={Logo}
            alt="Revalida Logo"
            className="sidebar-brand-full"
            style={{ height: 32 }}
          />

          {/* Ícone reduzido (quando sidebar recolhe) */}
          <img
            src={Revalida}
            alt="Revalida"
            className="sidebar-brand-narrow"
            style={{ height: 32 }}
          />
        </CSidebarBrand>

        <CCloseButton
          className="d-lg-none"
          dark
          onClick={() => dispatch({ type: 'set', sidebarShow: false })}
        />
        <CSidebarToggler
          onClick={() => dispatch({ type: 'set', sidebarUnfoldable: !unfoldable })}
        />
      </CSidebarHeader>

      <AppSidebarNav items={navigation} />
    </CSidebar>
  )
}

export default AppSidebar
