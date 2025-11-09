import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CAvatar,
  CBadge,
  CDropdown,
  CDropdownDivider,
  CDropdownHeader,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
} from '@coreui/react-pro'
import {
  cibCoderwall,
  cilCreditCard,
  cilStorage,
  cilMedicalCross,
  cilSettings,
  cilUser,
  cilAccountLogout,
  cilCalendar,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { useNavigate } from 'react-router-dom' // 👈 importa o hook

import avatar8 from 'src/assets/images/avatars/8.jpg'

const AppHeaderDropdown = () => {
  const { t } = useTranslation()
  const navigate = useNavigate() // 👈 inicializa
  const [visible, setVisible] = useState(false)

  const handleNavigate = (path: string) => {
    setVisible(false)
    setTimeout(() => navigate(path), 100) // pequeno delay opcional
  }
  return (
    <CDropdown variant="nav-item" alignment="end" visible={visible} onShow={() => setVisible(true)} onHide={() => setVisible(false)}>
      <CDropdownToggle className="py-0" caret={false}>
        <CAvatar src={avatar8} size="md" status="success" />
      </CDropdownToggle>
      <CDropdownMenu className="pt-0">
        <CDropdownHeader className="bg-body-secondary text-body-secondary fw-semibold rounded-top mb-2">
          {t('Principal')}
        </CDropdownHeader>
        <CDropdownItem as="button"
          onClick={() => handleNavigate('/simulados')}
        >
          <CIcon icon={cibCoderwall} className="me-2" />
          {t('Simulados')}
          <CBadge color="info-gradient" className="ms-2">
            1
          </CBadge>
        </CDropdownItem>
        <CDropdownItem href="#">
          <CIcon icon={cilMedicalCross} className="me-2" />
          {t('Hab Clínicas')}
          <CBadge color="success-gradient" className="ms-2">
            2
          </CBadge>
        </CDropdownItem>
        <CDropdownItem href="#">
          <CIcon icon={cilCalendar} className="me-2" />
          {t('Cronograma')}
          <CBadge color="danger-gradient" className="ms-2">
            1
          </CBadge>
        </CDropdownItem>
        <CDropdownItem href="#">
          <CIcon icon={cilStorage} className="me-2" />
          {t('Banco Questões')}
        </CDropdownItem>
        <CDropdownHeader className="bg-body-secondary text-body-secondary fw-semibold my-2">
          {t('settings')}
        </CDropdownHeader>
        <CDropdownItem href="#">
          <CIcon icon={cilUser} className="me-2" />
          {t('Conta')}
        </CDropdownItem>
        <CDropdownItem href="#">
          <CIcon icon={cilSettings} className="me-2" />
          {t('Configurações')}
        </CDropdownItem>
        <CDropdownItem href="#">
          <CIcon icon={cilCreditCard} className="me-2" />
          {t('Planos')}
        </CDropdownItem>
        <CDropdownDivider />
        <CDropdownItem
          href="#"
          onClick={async (e) => {
            e.preventDefault()

            const token = localStorage.getItem('auth_token')
            if (!token) {
              localStorage.clear()
              window.location.href = '/dashboard/login'
              return
            }

            try {
              const response = await fetch('https://simuladorevalida.com/api/v1/login/logout_user', {
                method: 'POST',
                headers: {
                  'Authorization': `Bearer ${token}`,
                },
              })

              const data = await response.json()

              // ✅ Sempre remove o token local
              localStorage.removeItem('auth_token')
              localStorage.removeItem('user_email')

              // ⚙️ Feedback opcional
              console.log('[Logout]', data.message)

              // Redireciona para login
              window.location.href = '/dashboard/login'
            } catch (err) {
              console.error('Erro ao sair:', err)
              localStorage.clear()
              window.location.href = '/dashboard//login'
            }
          }}
        >
          <CIcon icon={cilAccountLogout} className="me-2" />
          {t('logout')}
        </CDropdownItem>

      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
