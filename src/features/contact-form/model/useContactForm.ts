import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { sendContactMessage } from '@/shared/api/contactApi'

export type ContactFormData = {
  name: string
  email: string
  message: string
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

export const useContactForm = () => {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [feedback, setFeedback] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  })

  const submitHandler = handleSubmit(async (values) => {
    setStatus('loading')
    setFeedback('')

    try {
      const response = await sendContactMessage(values)
      setStatus('success')
      setFeedback(response.message)
      reset()
    } catch {
      setStatus('error')
      setFeedback('Nao foi possivel enviar. Tente novamente em alguns instantes.')
    }
  })

  return {
    register,
    errors,
    status,
    feedback,
    submitHandler,
  }
}
