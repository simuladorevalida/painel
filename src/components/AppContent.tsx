import React, { Suspense } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { CContainer } from '@coreui/react-pro'
import { motion } from 'framer-motion'
import LogoLoading from '../components/LogoLoading'
import routes from '../routes'

const AppContent = () => {
  const location = useLocation()

  return (
    <CContainer lg className="px-4">
      <Suspense
        fallback={
          <div
            className="d-flex flex-column align-items-center justify-content-center text-center"
            style={{ minHeight: '80vh', width: '100%' }}
          >
            <LogoLoading />
          </div>
        }
      >
        <Routes location={location}>
          {routes.map((route, idx) =>
            route.element ? (
              <Route
                key={idx}
                path={route.path}
                element={
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.25 }}
                  >
                    {typeof route.element === 'function'
                      ? React.createElement(route.element)
                      : route.element}
                  </motion.div>
                }
              />
            ) : null
          )}
          <Route path="/" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </Suspense>
    </CContainer>
  )
}

export default AppContent
