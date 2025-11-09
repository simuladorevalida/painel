import React, { useEffect, useState } from "react"
import Plasma from "./plasma"
import "./background.css"

const BackgroundPlasma: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768)
    checkMobile()
    window.addEventListener("resize", checkMobile)
    return () => window.removeEventListener("resize", checkMobile)
  }, [])

  // 🌌 Fallback animado em CSS para mobile
  if (isMobile) {
    return <div className="plasma-fallback" />
  }

  // 💫 Plasma real no desktop
  return (
    <div className="fixed inset-0 z-0 bg-black">
      <Plasma
        color="#8b5cf6"
        speed={0.7}
        direction="forward"
        scale={1.3}
        opacity={0.5}
        mouseInteractive
      />
    </div>
  )
}

export default BackgroundPlasma
