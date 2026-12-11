'use client'

import { useEffect, useRef, useState } from 'react'
import { GoogleLogin } from '@react-oauth/google'
import { useRouter } from 'next/navigation'
import { api } from '@/lib/api'
import { toast } from '@/hooks/useToast'
import { useAuthStore, type RespostaAuth } from '@/stores/authStore'

interface GoogleLoginButtonProps {
  texto: 'signin_with' | 'signup_with'
}

// largura máxima aceita pelo Google Identity Services
const LARGURA_MAXIMA = 400

export function GoogleLoginButton({ texto }: GoogleLoginButtonProps) {
  const router = useRouter()
  const setAuth = useAuthStore((s) => s.setAuth)
  const containerRef = useRef<HTMLDivElement>(null)
  const [largura, setLargura] = useState<number>()

  useEffect(() => {
    function medir() {
      if (containerRef.current) {
        setLargura(Math.min(containerRef.current.offsetWidth, LARGURA_MAXIMA))
      }
    }
    medir()
    window.addEventListener('resize', medir)
    return () => window.removeEventListener('resize', medir)
  }, [])

  function avisarFalha(descricao?: string) {
    toast({ variant: 'destructive', title: 'Erro ao entrar com Google', description: descricao })
  }

  async function entrar(credential: string | undefined) {
    if (!credential) return avisarFalha()
    try {
      const data = await api.post<RespostaAuth>('/auth/google', { credential })
      setAuth(data.token, data.user)
      router.push('/catalog')
    } catch (erro) {
      avisarFalha(erro instanceof Error ? erro.message : undefined)
    }
  }

  // sem Client ID configurado, a tela segue só com email e senha
  if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID) return null

  return (
    <>
      <div className="flex items-center gap-3 my-5" aria-hidden="true">
        <span className="h-px flex-1 bg-border-subtle" />
        <span className="text-xs text-text-muted">ou</span>
        <span className="h-px flex-1 bg-border-subtle" />
      </div>
      <div ref={containerRef} className="flex justify-center w-full min-h-10">
        {largura !== undefined && (
          <GoogleLogin
            onSuccess={({ credential }) => void entrar(credential)}
            onError={() => avisarFalha()}
            text={texto}
            theme="filled_black"
            shape="rectangular"
            size="large"
            width={largura}
          />
        )}
      </div>
    </>
  )
}
