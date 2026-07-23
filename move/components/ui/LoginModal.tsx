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
        className="font-destaque font-bold uppercase block mb-2"
        style={{ fontSize: '10px', letterSpacing: '0.15em', color: 'rgba(255,255,255,0.35)' }}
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
          border: '1px solid rgba(255,255,255,0.07)',
          color: '#FFFFFF',
        }}
        onFocus={(e) => {
          e.target.style.borderColor = 'rgba(140, 198, 63, 0.45)';
          e.target.style.boxShadow = '0 0 0 3px rgba(140, 198, 63, 0.08)';
        }}
        onBlur={(e) => {
          e.target.style.borderColor = 'rgba(255,255,255,0.07)';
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
        <>
          {/* Overlay */}
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60]"
            style={{ backgroundColor: 'rgba(10, 10, 10, 0.75)', backdropFilter: 'blur(6px)' }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-label={activeTab === 'login' ? 'Login' : 'Criar Conta'}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-1/2 left-1/2 z-[70] w-[92%] max-w-md"
            style={{ transform: 'translate(-50%, -50%)' }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                backgroundColor: '#181818',
                boxShadow:
                  '0 0 0 1px rgba(140,198,63,0.12), 0 24px 64px rgba(0,0,0,0.55), 0 0 48px rgba(140,198,63,0.06)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-6 pb-4">
                <h2
                  className="font-titulo font-bold tracking-tight"
                  style={{ fontSize: '22px', color: '#FFFFFF' }}
                >
                  Minha Conta
                </h2>
                <button
                  onClick={onClose}
                  aria-label="Fechar modal"
                  className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200"
                  style={{ color: 'rgba(255,255,255,0.35)', backgroundColor: 'transparent' }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.85)';
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.07)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.35)';
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Tab Toggle */}
              <div className="px-6 pb-2">
                <div
                  className="flex gap-1 p-1 rounded-xl"
                  style={{ backgroundColor: '#252525' }}
                  role="tablist"
                >
                  {(['login', 'register'] as const).map((tab) => (
                    <button
                      key={tab}
                      role="tab"
                      aria-selected={activeTab === tab}
                      onClick={() => setActiveTab(tab)}
                      className="flex-1 py-2.5 rounded-lg font-destaque font-bold uppercase transition-all duration-200"
                      style={{
                        fontSize: '11px',
                        letterSpacing: '0.12em',
                        backgroundColor: activeTab === tab ? '#8CC63F' : 'transparent',
                        color: activeTab === tab ? '#1A1A1A' : 'rgba(255,255,255,0.4)',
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
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={(e) => e.preventDefault()}
                      className="space-y-4"
                      role="tabpanel"
                    >
                      <InputField label="E-mail" type="email" placeholder="seu@email.com" />
                      <InputField label="Senha" type="password" placeholder="••••••••" />

                      <div className="pt-1">
                        <button
                          type="submit"
                          className="w-full py-3.5 rounded-xl font-destaque font-bold uppercase transition-all duration-200"
                          style={{
                            fontSize: '12px',
                            letterSpacing: '0.12em',
                            backgroundColor: '#8CC63F',
                            color: '#1A1A1A',
                          }}
                          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#7AB52E')}
                          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#8CC63F')}
                        >
                          Entrar
                        </button>
                      </div>

                      <p
                        className="text-center font-corpo"
                        style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)' }}
                      >
                        Esqueceu sua senha?{' '}
                        <button
                          type="button"
                          className="underline transition-colors duration-200"
                          style={{ color: 'rgba(140,198,63,0.6)' }}
                          onMouseOver={(e) => (e.currentTarget.style.color = '#8CC63F')}
                          onMouseOut={(e) => (e.currentTarget.style.color = 'rgba(140,198,63,0.6)')}
                        >
                          Recuperar
                        </button>
                      </p>
                    </motion.form>
                  ) : (
                    <motion.form
                      key="register-form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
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
                          className="w-full py-3.5 rounded-xl font-destaque font-bold uppercase transition-all duration-200"
                          style={{
                            fontSize: '12px',
                            letterSpacing: '0.12em',
                            backgroundColor: '#8CC63F',
                            color: '#1A1A1A',
                          }}
                          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = '#7AB52E')}
                          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = '#8CC63F')}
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
        </>
      )}
    </AnimatePresence>
  );
}
