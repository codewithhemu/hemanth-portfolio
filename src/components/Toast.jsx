import React, { useEffect } from 'react'
import { CheckCircle } from 'lucide-react'

export default function Toast({ message, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [onClose])

  return (
    <div className="toast flex items-center gap-2">
      <CheckCircle size={15} className="text-emerald-400 shrink-0" />
      <span>{message}</span>
    </div>
  )
}
