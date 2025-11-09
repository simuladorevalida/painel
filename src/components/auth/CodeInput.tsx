import React, { useRef, useState } from 'react'
import './CodeInput.scss'

interface CodeInputProps {
  length?: number
  onComplete: (code: string) => void
  onCodeChange?: (code: string) => void
}

const CodeInput: React.FC<CodeInputProps> = ({ length = 6, onComplete, onCodeChange }) => {
  const [code, setCode] = useState<string[]>(Array(length).fill(''))
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, value: string) => {
    const numericValue = value.replace(/[^0-9]/g, '')

    // ✅ Caso o usuário cole o código inteiro de uma vez
    if (numericValue.length > 1) {
      const newCode = numericValue.split('').slice(0, length)
      setCode(newCode)
      onCodeChange?.(newCode.join(''))
      if (newCode.every((c) => c !== '')) onComplete(newCode.join(''))
      return
    }

    const newCode = [...code]
    newCode[index] = numericValue.slice(-1) // ✅ mantém o último dígito digitado
    setCode(newCode)
    onCodeChange?.(newCode.join(''))

    // ✅ Move o foco pro próximo campo
    if (numericValue && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }

    // ✅ Quando todos preenchidos, chama o onComplete
    if (newCode.every((c) => c !== '')) {
      onComplete(newCode.join(''))
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (code[index]) {
        const newCode = [...code]
        newCode[index] = ''
        setCode(newCode)
        onCodeChange?.(newCode.join(''))
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '')
    if (pastedData.length === 0) return

    const newCode = pastedData.split('').slice(0, length)
    setCode(newCode)
    onCodeChange?.(newCode.join(''))
    if (newCode.every((c) => c !== '')) onComplete(newCode.join(''))
  }

  return (
    <div className="code-input-container">
      <div className="code-inputs d-flex gap-2 justify-content-center">
        {Array(length)
          .fill(null)
          .map((_, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={code[index]}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              onFocus={(e) => e.target.select()} // ✅ seleciona o dígito ao focar (permite sobrescrever direto)
              className="code-input"
              placeholder="0"
            />
          ))}
      </div>
    </div>
  )
}

export default CodeInput
