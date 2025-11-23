import React, { useState, useEffect } from 'react'
import { Button, Card, AnimatedIcon, ChatIcon } from '../ui'
import { useInView } from '../../hooks'

const ChatbotSection = () => {
  const { elementRef, hasBeenInView } = useInView()
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(false)

  const chatMessages = [
    {
      type: 'user',
      message: 'Olá! Preciso entender melhor o fluxo de caixa da minha empresa.',
      time: '14:30'
    },
    {
      type: 'bot',
      message: 'Olá! Sou o Eco, seu assistente financeiro. Posso te ajudar com análise de fluxo de caixa. Que tipo de negócio você tem?',
      time: '14:31'
    },
    {
      type: 'user',
      message: 'Tenho uma empresa de e-commerce no segmento de moda.',
      time: '14:32'
    },
    {
      type: 'bot',
      message: 'Perfeito! Para e-commerce de moda, é essencial monitorar sazonalidades. Vou te mostrar os principais indicadores que você deve acompanhar...',
      time: '14:33'
    }
  ]

  useEffect(() => {
    if (!hasBeenInView) return

    const interval = setInterval(() => {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setCurrentMessageIndex((prev) => {
          if (prev < chatMessages.length - 1) {
            return prev + 1
          }
          return 0 // Reset animation
        })
      }, 1500)
    }, 3000)

    return () => clearInterval(interval)
  }, [hasBeenInView, chatMessages.length])

  const BotAvatar = () => (
    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center shadow-lg">
      <AnimatedIcon 
        icon={<ChatIcon />}
        size="sm"
        color="white"
        animation="pulse"
      />
    </div>
  )

  const UserAvatar = () => (
    <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center">
      <span className="text-white text-sm font-medium">U</span>
    </div>
  )

  const TypingIndicator = () => (
    <div className="flex space-x-1 p-3">
      <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"></div>
      <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce animation-delay-200"></div>
      <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce animation-delay-400"></div>
    </div>
  )

  const ChatMessage = ({ message, isVisible }) => (
    <div 
      className={`flex gap-3 mb-4 transform transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'
      } ${message.type === 'user' ? 'flex-row-reverse' : ''}`}
    >
      {message.type === 'bot' ? <BotAvatar /> : <UserAvatar />}
      <div className="flex-1 max-w-xs">
        <div 
          className={`rounded-2xl px-4 py-3 ${
            message.type === 'bot' 
              ? 'bg-white dark:bg-dark-700 border border-gray-200 dark:border-gray-600 shadow-sm' 
              : 'bg-gradient-to-br from-primary-500 to-primary-600 text-white'
          }`}
        >
          <p className="text-sm leading-relaxed dark:text-gray-100">{message.message}</p>
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-500 mt-1 block px-1">
          {message.time}
        </span>
      </div>
    </div>
  )

  const features = [
    {
      title: 'Respostas Instantâneas',
      description: 'Obtenha insights financeiros em tempo real, 24 horas por dia',
      icon: '⚡'
    },
    {
      title: 'Disponível 24/7',
      description: 'Suporte contínuo para suas dúvidas financeiras, quando precisar',
      icon: '🕐'
    },
    {
      title: 'Integração com Equipe',
      description: 'Conecte-se diretamente com nossos especialistas quando necessário',
      icon: '🤝'
    }
  ]

  return (
    <section 
      id="chatbot" 
      ref={elementRef}
      className="py-20 bg-white dark:bg-dark-950"
    >
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Conteúdo Textual */}
          <div 
            className={`transform transition-all duration-1000 ${
              hasBeenInView 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="mb-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
                <span className="mr-2">🤖</span>
                Inteligência Artificial
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-6">
                Conheça o{' '}
                <span className="gradient-text">Eco</span>{' '}
                – seu consultor digital 24/7
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Nosso assistente especializado em finanças está sempre disponível 
                para tirar suas dúvidas, fornecer insights e conectar você com nossa 
                equipe quando necessário.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6 mb-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className={`flex items-start space-x-4 transform transition-all duration-700 ${
                    hasBeenInView 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${(index + 2) * 200}ms` }}
                >
                  <div className="text-2xl">{feature.icon}</div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div 
              className={`transform transition-all duration-1000 delay-1000 ${
                hasBeenInView 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-4'
              }`}
            >
            </div>
          </div>

          {/* Chat Mockup */}
          <div 
            className={`transform transition-all duration-1000 delay-300 ${
              hasBeenInView 
                ? 'opacity-100 translate-x-0 scale-100' 
                : 'opacity-0 translate-x-8 scale-95'
            }`}
          >
            <Card className="p-6 shadow-2xl border border-gray-100 dark:border-gray-700 dark:bg-dark-800 relative overflow-hidden">
              {/* Chat Header */}
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <BotAvatar />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100">Eco</h3>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-gray-500 dark:text-gray-400">Online</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="py-4 h-80 overflow-y-auto">
                {chatMessages.slice(0, currentMessageIndex + 1).map((message, index) => (
                  <ChatMessage 
                    key={index} 
                    message={message} 
                    isVisible={index <= currentMessageIndex}
                  />
                ))}
                
                {isTyping && (
                  <div className="flex gap-3">
                    <BotAvatar />
                    <div className="bg-white dark:bg-dark-700 border border-gray-200 dark:border-gray-600 rounded-2xl shadow-sm">
                      <TypingIndicator />
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center space-x-3">
                  <input 
                    type="text" 
                    placeholder="Digite sua mensagem..."
                    className="flex-1 px-4 py-2 border border-gray-200 dark:border-gray-600 dark:bg-dark-700 dark:text-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    disabled
                  />
                  <button className="w-10 h-10 bg-primary-500 text-white rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors duration-200">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M2 12l20-10-20 10 7 4 13-6-13 6-7 4z"/>
                    </svg>
                  </button>
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 to-primary-700/20 rounded-xl blur opacity-75 animate-glow"></div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ChatbotSection