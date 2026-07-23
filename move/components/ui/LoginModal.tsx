'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tab = 'login' | 'register';

function InputField({
  label,
  type,
  placeholder,
}: {
  label: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <label
        className="font-destaque uppercase block mb-2"
        style={{
          fontSize: '10px',
          letterSpacing: '0.18em',
          color: 'rgba(255,255,255,0.45)',
          fontWeight: 800,
        }}
      >
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        autoComplete="off"
        className="w-full px-4 py-3 rounded-xl font-corpo text-sm outline-none transition-all duration-200"
        style={{
          backgroundColor: '#252525',
          border: '1px solid rgba(255,255,255,0.08)',
          color: '#FFFFFF',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = 'rgba(141, 198, 63, 0.5)';
          e.target.style.boxShadow = '0 0 0 3px rgba(141, 198, 63, 0.09)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = 'rgba(255,255,255,0.08)';
          e.target.style.boxShadow = 'none';
        }}
      />
    </div>
  );
}

export default function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('login');

  return (
    <AnimatePresence>
      {isOpen && (
        /*
         * FIX: Use the overlay itself as the flex centering container.
         * This avoids Framer Motion's y-animation conflicting with
         * CSS transform: translate(-50%, -50%) — which caused off-center positioning.
         */
        <motion.div
          key="overlay"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          style={{
            backgroundColor: 'rgba(8, 8, 8, 0.78)',
            backdropFilter: 'blur(7px)',
            WebkitBackdropFilter: 'blur(7px)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          aria-label="Fechar modal"
        >
          {/* Modal panel — stop click from closing when clicking inside */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeTab === 'login' ? 'Login' : 'Criar Conta'}
            className="w-full max-w-md"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.30, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                backgroundColor: '#0D0D0D',
                boxShadow:
                  '0 0 0 1px rgba(141,198,63,0.14), 0 28px 72px rgba(0,0,0,0.65), 0 0 60px rgba(141,198,63,0.07)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-6 pb-4">
                <h2
                  className="font-titulo tracking-tight"
                  style={{ fontSize: '23px', color: '#FFFFFF', fontWeight: 800 }}
                >
                  Minha Conta
                </h2>
                <button
                  onClick={onClose}
                  aria-label="Fechar modal"
                  className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200"
                  style={{ color: 'rgba(255,255,255,0.35)', backgroundColor: 'transparent' }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.9)';
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.07)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.35)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <X size={18} strokeWidth={2} />
                </button>
              </div>

              {/* Tab Toggle */}
              <div className="px-6 pb-2">
                <div
                  className="flex gap-1 p-1 rounded-xl"
                  style={{ backgroundColor: '#1E1E1E' }}
                  role="tablist"
                >
                  {(['login', 'register'] as const).map((tab) => (
                    <button
                      key={tab}
                      role="tab"
                      aria-selected={activeTab === tab}
                      onClick={() => setActiveTab(tab)}
                      className="flex-1 py-2.5 rounded-lg font-destaque uppercase transition-all duration-200"
                      style={{
                        fontSize: '11px',
                        letterSpacing: '0.14em',
                        fontWeight: 800,
                        backgroundColor: activeTab === tab ? '#8DC63F' : 'transparent',
                        color: activeTab === tab ? '#111111' : 'rgba(255,255,255,0.38)',
                      }}
                    >
                      {tab === 'login' ? 'Login' : 'Criar Conta'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Forms */}
              <div className="px-6 pt-4 pb-6">
                <AnimatePresence mode="wait">
                  {activeTab === 'login' ? (
                    <motion.form
                      key="login-form"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={(e) => e.preventDefault()}
                      className="space-y-4"
                      role="tabpanel"
                    >
                      <InputField label="E-mail" type="email" placeholder="seu@email.com" />
                      <InputField label="Senha" type="password" placeholder="••••••••" />

                      <div className="pt-1">
                        <button
                          type="submit"
                          className="w-full py-3.5 rounded-xl font-destaque uppercase transition-all duration-200"
                          style={{
                            fontSize: '12px',
                            letterSpacing: '0.14em',
                            fontWeight: 800,
                            backgroundColor: '#8DC63F',
                            color: '#111111',
                          }}
                          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#7AB52E')}
                          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#8DC63F')}
                        >
                          Entrar
                        </button>
                      </div>

                      <p
                        className="text-center font-corpo"
                        style={{ fontSize: '12px', color: 'rgba(255,255,255,0.22)' }}
                      >
                        Esqueceu sua senha?{' '}
                        <button
                          type="button"
                          className="underline transition-colors duration-200"
                          style={{ color: 'rgba(141,198,63,0.65)', fontWeight: 600 }}
                          onMouseOver={(e) => (e.currentTarget.style.color = '#8DC63F')}
                          onMouseOut={(e) => (e.currentTarget.style.color = 'rgba(141,198,63,0.65)')}
                        >
                          Recuperar
                        </button>
                      </p>
                    </motion.form>
                  ) : (
                    <motion.form
                      key="register-form"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      onSubmit={(e) => e.preventDefault()}
                      className="space-y-4"
                      role="tabpanel"
                    >
                      <InputField label="Nome" type="text" placeholder="Seu nome completo" />
                      <InputField label="E-mail" type="email" placeholder="seu@email.com" />
                      <InputField label="Senha" type="password" placeholder="Mín. 8 caracteres" />

                      <div className="pt-1">
                        <button
                          type="submit"
                          className="w-full py-3.5 rounded-xl font-destaque uppercase transition-all duration-200"
                          style={{
                            fontSize: '12px',
                            letterSpacing: '0.14em',
                            fontWeight: 800,
                            backgroundColor: '#8DC63F',
                            color: '#111111',
                          }}
                          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#7AB52E')}
                          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#8DC63F')}
                        >
                          Criar Conta
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
