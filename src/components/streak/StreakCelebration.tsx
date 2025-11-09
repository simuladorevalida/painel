import React, { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CModal, CModalBody } from "@coreui/react-pro"
import { Trophy, Star, Zap, Target, Flame } from "lucide-react"
import SpotlightCard from "./SpotlightCard"

type Props = {
  streak: number
  isVisible: boolean
  onHide: () => void
}

const getStreakData = (streak: number) => {
  if (streak >= 15) {
    return {
      icon: Trophy,
      message: "LENDÁRIO! 🏅",
      subMessage: `${streak} acertos seguidos — você atingiu o nível máximo!`,
      color: "linear-gradient(135deg,#facc15,#f97316,#ef4444)",
      particleColor: "#facc15",
    }
  } else if (streak >= 10) {
    return {
      icon: Trophy,
      message: "INCRÍVEL! 🏆",
      subMessage: `${streak} acertos seguidos! Você é imparável!`,
      color: "linear-gradient(135deg,#fbbf24,#f59e0b)",
      particleColor: "#fbbf24",
    }
  } else if (streak >= 7) {
    return {
      icon: Flame,
      message: "EM CHAMAS! 🔥",
      subMessage: `${streak} acertos consecutivos! Continue assim!`,
      color: "linear-gradient(135deg,#f87171,#ef4444)",
      particleColor: "#f87171",
    }
  } else if (streak >= 5) {
    return {
      icon: Zap,
      message: "EXCELENTE! ⚡",
      subMessage: `${streak} em sequência! Você está voando!`,
      color: "linear-gradient(135deg,#60a5fa,#8b5cf6)",
      particleColor: "#60a5fa",
    }
  } else if (streak >= 3) {
    return {
      icon: Target,
      message: "MUITO BOM! 🎯",
      subMessage: `${streak} acertos seguidos! Continue focado!`,
      color: "linear-gradient(135deg,#22c55e,#3b82f6)",
      particleColor: "#22c55e",
    }
  }
  return null
}

const StreakCelebration: React.FC<Props> = ({ streak, isVisible, onHide }) => {
  const data = getStreakData(streak)
  if (!data) return null
  const Icon = data.icon

  useEffect(() => {
    if (!isVisible) return
    const t = setTimeout(onHide, 2500)
    return () => clearTimeout(t)
  }, [isVisible, onHide])

  return (
    <CModal
      visible={isVisible}
      onClose={onHide}
      fullscreen
      backdrop={false}
      portal={false}
      className="streak-modal"
    >
      <CModalBody className="p-0">
        {/* Overlay transparente com blur leve */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.25)", // transparência leve
            backdropFilter: "blur(6px)", // blur bonito
            WebkitBackdropFilter: "blur(6px)",
            zIndex: 2000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={onHide}
        >
          <AnimatePresence>
            {isVisible && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.85, y: -20 }}
                transition={{ duration: 0.28 }}
              >
                <SpotlightCard
                  spotlightColor="rgba(255,255,255,0.2)"
                  background={data.color} // 🎨 muda o fundo conforme o nível
                >
                  <div className="flex flex-col items-center text-center text-white space-y-3">
                    <Icon size={72} className="drop-shadow-lg" />
                    <h2 className="text-4xl font-extrabold">{data.message}</h2>
                    <p className="opacity-90">{data.subMessage}</p>
                    <div className="inline-flex items-center justify-center gap-2 bg-white/20 rounded-full px-4 py-2">
                      <Star className="w-5 h-5" fill="currentColor" />
                      <span className="font-bold text-lg">{streak}x</span>
                    </div>
                  </div>
                </SpotlightCard>

              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CModalBody>
    </CModal>
  )
}

export default StreakCelebration
