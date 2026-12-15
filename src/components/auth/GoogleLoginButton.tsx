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

function LogoGoogle() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  )
}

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
  if (!process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim()) return null

  return (
    <>
      <div className="flex items-center gap-3 my-5" aria-hidden="true">
        <span className="h-px flex-1 bg-border-subtle" />
        <span className="text-xs text-text-muted">ou</span>
        <span className="h-px flex-1 bg-border-subtle" />
      </div>
      <div ref={containerRef} className="flex justify-center w-full min-h-10">
        {largura !== undefined && (
          // o botão oficial fica invisível por cima do nosso: o iframe do Google não aceita CSS,
          // e assim o clique e o ID token continuam vindo do fluxo oficial
          <div
            className="group relative h-10 rounded-[4px] focus-within:ring-2 focus-within:ring-accent"
            style={{ width: largura }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center gap-3 rounded-[4px] border border-border-subtle bg-black text-sm font-medium text-text-primary transition-colors group-hover:bg-white/10"
            >
              <LogoGoogle />
              {texto === 'signin_with' ? 'Entrar com Google' : 'Cadastrar com Google'}
            </div>
            <div className="absolute inset-0 opacity-[0.01]">
              <GoogleLogin
                onSuccess={({ credential }) => void entrar(credential)}
                onError={() => avisarFalha()}
                text={texto}
                theme="filled_black"
                shape="rectangular"
                size="large"
                width={largura}
              />
            </div>
          </div>
        )}
      </div>
    </>
  )
}
