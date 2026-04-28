import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

type LocationState = {
  from?: {
    pathname?: string
  }
}

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const { signIn, user, isLoading, errorMessage, clearError } = useAuthStore()

  useEffect(() => {
    clearError()
  }, [clearError])

  useEffect(() => {
    if (user) {
      const destination = (location.state as LocationState)?.from?.pathname ?? '/dashboard'
      navigate(destination, { replace: true })
    }
  }, [user, navigate, location.state])

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setValidationError('Email and password are required.')
      return
    }

    setValidationError(null)
    await signIn(email, password)
  }

  return (
    <div className='login-layout'>
      <form className='login-card' onSubmit={handleSubmit}>
        <h1>CareOps Cloud</h1>
        <p className='muted'>Sign in to continue to your healthcare workspace.</p>

        <label htmlFor='email'>Email</label>
        <input
          id='email'
          type='email'
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder='doctor@careops.com'
        />

        <label htmlFor='password'>Password</label>
        <input
          id='password'
          type='password'
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder='Enter your password'
        />

        {(validationError || errorMessage) && <p className='error'>{validationError ?? errorMessage}</p>}

        <button className='primary-btn' type='submit' disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Login'}
        </button>
      </form>
    </div>
  )
}
