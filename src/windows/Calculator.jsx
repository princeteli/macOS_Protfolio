import { useCallback, useEffect, useState } from 'react'
import useThemeStore from '#store/theme'

const compute = (a, b, op) => {
  switch (op) {
    case '+':
      return a + b
    case '−':
      return a - b
    case '×':
      return a * b
    case '÷':
      return b === 0 ? 'Error' : a / b
    default:
      return b
  }
}

const formatResult = (val) => {
  if (val === 'Error' || Number.isNaN(val) || !Number.isFinite(val)) return 'Error'
  const rounded = Math.round(val * 1e10) / 1e10
  return String(rounded).slice(0, 12)
}

export default function CalculatorApp() {
  const [display, setDisplay] = useState('0')
  const [prevVal, setPrevVal] = useState(null)
  const [operator, setOperator] = useState(null)
  const [waitingNext, setWaitingNext] = useState(false)
  const { theme } = useThemeStore()
  const isDark = theme === 'dark'

  const inputDigit = useCallback(
    (digit) => {
      if (display === 'Error') {
        setDisplay(digit)
        setWaitingNext(false)
        return
      }
      if (waitingNext) {
        setDisplay(digit)
        setWaitingNext(false)
      } else {
        setDisplay((d) => (d === '0' ? digit : d.length < 12 ? d + digit : d))
      }
    },
    [display, waitingNext]
  )

  const inputDot = useCallback(() => {
    if (waitingNext) {
      setDisplay('0.')
      setWaitingNext(false)
      return
    }
    if (!display.includes('.')) {
      setDisplay((d) => d + '.')
    }
  }, [display, waitingNext])

  const clearAll = useCallback(() => {
    setDisplay('0')
    setPrevVal(null)
    setOperator(null)
    setWaitingNext(false)
  }, [])

  const toggleSign = useCallback(() => {
    if (display === '0' || display === 'Error') return
    setDisplay((d) => (d.startsWith('-') ? d.slice(1) : '-' + d))
  }, [display])

  const inputPercent = useCallback(() => {
    const num = parseFloat(display)
    if (Number.isNaN(num)) return
    setDisplay(formatResult(num / 100))
  }, [display])

  const handleOperator = useCallback(
    (nextOp) => {
      const current = parseFloat(display)
      if (Number.isNaN(current)) return

      if (prevVal === null) {
        setPrevVal(current)
      } else if (operator && !waitingNext) {
        const result = compute(prevVal, current, operator)
        setDisplay(formatResult(result))
        setPrevVal(result === 'Error' ? null : result)
      }
      setOperator(nextOp)
      setWaitingNext(true)
    },
    [display, prevVal, operator, waitingNext]
  )

  const handleEquals = useCallback(() => {
    if (operator === null || prevVal === null) return
    const current = parseFloat(display)
    const result = compute(prevVal, current, operator)
    setDisplay(formatResult(result))
    setPrevVal(null)
    setOperator(null)
    setWaitingNext(true)
  }, [display, prevVal, operator])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') inputDigit(e.key)
      else if (e.key === '.') inputDot()
      else if (e.key === '+') handleOperator('+')
      else if (e.key === '-') handleOperator('−')
      else if (e.key === '*') handleOperator('×')
      else if (e.key === '/') { e.preventDefault(); handleOperator('÷') }
      else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); handleEquals() }
      else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') clearAll()
      else if (e.key === 'Backspace') {
        setDisplay((d) => (d.length > 1 ? d.slice(0, -1) : '0'))
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [inputDigit, inputDot, handleOperator, handleEquals, clearAll])

  const grayBtn = `h-full min-h-11 sm:min-h-12 rounded-full text-lg sm:text-xl font-medium cursor-pointer transition ${
    isDark
      ? 'bg-[#a5a5a5] hover:brightness-110 active:brightness-90 text-black'
      : 'bg-[#d4d4d8] hover:brightness-95 active:brightness-90 text-slate-900'
  }`
  const darkBtn = `h-full min-h-11 sm:min-h-12 rounded-full text-lg sm:text-xl font-medium cursor-pointer transition ${
    isDark
      ? 'bg-[#333336] hover:bg-[#48484c] active:bg-[#5c5c60] text-white'
      : 'bg-white hover:bg-slate-50 active:bg-slate-200 text-slate-900 border border-slate-200/90 shadow-xs'
  }`
  const opBtn = (op) =>
    `h-full min-h-11 sm:min-h-12 rounded-full text-xl sm:text-2xl font-medium cursor-pointer transition ${
      operator === op && waitingNext
        ? 'bg-white text-[#ff9f0a] ring-1 ring-[#ff9f0a]'
        : 'bg-[#ff9f0a] hover:brightness-110 active:brightness-90 text-white'
    }`

  const fontSize =
    display.length > 9 ? 'text-2xl sm:text-3xl' : display.length > 6 ? 'text-3xl sm:text-4xl' : 'text-5xl sm:text-6xl'

  return (
    <div
      className={`p-4 pt-5 select-none flex flex-col flex-1 h-full min-h-0 transition-colors ${
        isDark ? 'bg-[#1c1c1e] text-white' : 'bg-[#f3f4f6] text-slate-900'
      }`}
    >
      {/* Display */}
      <div className="min-h-16 flex-shrink-0 flex items-end justify-end px-2 pb-3 overflow-hidden">
        <span className={`font-light tracking-tight leading-none ${fontSize}`}>
          {display}
        </span>
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-4 grid-rows-5 gap-2.5 flex-1 min-h-0">
        <button type="button" onClick={clearAll} className={grayBtn}>
          {display === '0' && prevVal === null ? 'AC' : 'C'}
        </button>
        <button type="button" onClick={toggleSign} className={grayBtn}>±</button>
        <button type="button" onClick={inputPercent} className={grayBtn}>%</button>
        <button type="button" onClick={() => handleOperator('÷')} className={opBtn('÷')}>÷</button>

        <button type="button" onClick={() => inputDigit('7')} className={darkBtn}>7</button>
        <button type="button" onClick={() => inputDigit('8')} className={darkBtn}>8</button>
        <button type="button" onClick={() => inputDigit('9')} className={darkBtn}>9</button>
        <button type="button" onClick={() => handleOperator('×')} className={opBtn('×')}>×</button>

        <button type="button" onClick={() => inputDigit('4')} className={darkBtn}>4</button>
        <button type="button" onClick={() => inputDigit('5')} className={darkBtn}>5</button>
        <button type="button" onClick={() => inputDigit('6')} className={darkBtn}>6</button>
        <button type="button" onClick={() => handleOperator('−')} className={opBtn('−')}>−</button>

        <button type="button" onClick={() => inputDigit('1')} className={darkBtn}>1</button>
        <button type="button" onClick={() => inputDigit('2')} className={darkBtn}>2</button>
        <button type="button" onClick={() => inputDigit('3')} className={darkBtn}>3</button>
        <button type="button" onClick={() => handleOperator('+')} className={opBtn('+')}>+</button>

        <button
          type="button"
          onClick={() => inputDigit('0')}
          className={`${darkBtn} col-span-2 text-left pl-5`}
        >
          0
        </button>
        <button type="button" onClick={inputDot} className={darkBtn}>.</button>
        <button type="button" onClick={handleEquals} className={opBtn('=')}>=</button>
      </div>
    </div>
  )
}
