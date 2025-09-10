import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { Star, Phone, ChevronDown, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import './App.css'

// Importando as imagens
import parte1 from './assets/parte1semfundo.png'
import parte2 from './assets/parte2semfundo.png'
import parte3 from './assets/parte3semfundo.png'
import parte4 from './assets/parte4semfundo.png'
import parte6 from './assets/parte6semfundo.png'
import maxgrowLogo from './assets/maxgrow-logo.png'
import gonzagaVideo from './assets/gonzaga-feedback.mp4'








function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentSection, setCurrentSection] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  // Função para enviar mensagem via WhatsApp
  const sendWhatsAppMessage = (packageType, packageDetails) => {
    const phoneNumber = '5511963260700' // Número do WhatsApp
    let message = `Olá! Tenho interesse no *${packageType}*.\n\n`
    
    if (packageDetails) {
      message += `*Detalhes do pacote:*\n${packageDetails.join('\n')}\n\n`
    }
    
    message += 'Gostaria de mais informações sobre valores e como começar.'
    
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  // Função para contato geral
  const sendGeneralContact = () => {
    const phoneNumber = '5511963260700'
    const message = 'Olá! Gostaria de saber mais sobre os serviços da Maxgrow e como vocês podem me ajudar.'
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  const sections = [
    {
      id: 'hero',
      title: 'No digital, o silêncio te apaga',
      subtitle: 'Transforme sua presença digital em resultados reais',
      image: parte1,
      bgColor: 'from-gray-900 via-gray-800 to-black'
    },
    {
      id: 'valorize',
      title: 'Aprenda a valorizar sua marca',
      subtitle: 'Fortaleça sua presença, conquiste a confiança do público e veja sua marca gerar valor todos os dias.',
      image: parte2,
      bgColor: 'from-yellow-600 via-yellow-700 to-gray-900'
    },
    {
      id: 'posicione',
      title: 'Posicione sua empresa',
      subtitle: 'De maneira clara e objetiva',
      image: parte3,
      bgColor: 'from-gray-900 via-gray-800 to-black'
    },
    {
      id: 'engajamento',
      title: 'Gere maior engajamento',
      subtitle: 'Conecte-se com seu público e transforme visitantes em clientes fiéis',
      image: parte4,
      bgColor: 'from-gray-900 via-gray-800 to-black'
    },
    {
      id: 'valor',
      title: 'Não confunda brilho com valor',
      subtitle: 'Um site bem feito e campanhas de Google Ads geram clientes reais, não só cliques ou curtidas.',
      image: parte6,
      bgColor: 'from-gray-900 via-gray-800 to-black'
    }
  ]

  const testimonials = [
    {
      name: 'Cléber Tattoo',
      rating: 5,
      text: 'Antes só recebia clientes por indicação, hoje conseguimos novos clientes constantemente e mantemos o estúdio sempre em movimento, sou super grato com esse processo!'
    },
    {
      name: 'Mari Planejados',
      rating: 5,
      text: 'Além de atrair mais clientes, percebi que minha marca ficou muito mais profissional e organizada. Hoje passo mais confiança para quem chega até mim.'
    },
{
  name: 'Luciana Estética',
  rating: 5,
  text: 'Eu dependia apenas de indicações, mas com o trabalho digital comecei a receber clientes novos toda semana. Hoje consigo ter estabilidade e pensar em expandir.'
}

  ]

  useEffect(() => {
    if (!autoPlay) return
    
    const interval = setInterval(() => {
      setCurrentSection((prev) => (prev + 1) % sections.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [sections.length, autoPlay])

  const handleManualSectionChange = (index) => {
    setAutoPlay(false)
    setCurrentSection(index)
    // Reativar autoplay após 15 segundos
    setTimeout(() => setAutoPlay(true), 15000)
  }

  const currentSectionData = sections[currentSection]

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
              <img 
                src={maxgrowLogo} 
                alt="Maxgrow Logo" 
                className="h-8 w-auto mr-3"
              />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                MAXGROW
              </h1>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#home" className="hover:text-yellow-400 transition-colors">Início</a>
                <a href="#services" className="hover:text-yellow-400 transition-colors">Serviços</a>
                <a href="#packages" className="hover:text-yellow-400 transition-colors">Pacotes</a>
                <a href="#testimonials" className="hover:text-yellow-400 transition-colors">Depoimentos</a>
                <a href="#contact" className="hover:text-yellow-400 transition-colors">Contato</a>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-black/95 backdrop-blur-md"
            >
              <div className="px-2 pt-2 pb-3 space-y-1">
                <a href="#home" className="block px-3 py-2 hover:text-yellow-400 transition-colors">Início</a>
                <a href="#services" className="block px-3 py-2 hover:text-yellow-400 transition-colors">Serviços</a>
                <a href="#packages" className="block px-3 py-2 hover:text-yellow-400 transition-colors">Pacotes</a>
                <a href="#testimonials" className="block px-3 py-2 hover:text-yellow-400 transition-colors">Depoimentos</a>
                <a href="#contact" className="block px-3 py-2 hover:text-yellow-400 transition-colors">Contato</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section with Carousel */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 2 }}
            className={`absolute inset-0 bg-gradient-to-br ${currentSectionData.bgColor}`}
          >
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center w-full">

                <motion.div
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 1.8 }}
                  className="text-center lg:text-left order-2 lg:order-1"
                >
                  <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 lg:mb-6 leading-tight">
                    {currentSectionData.title.split(' ').map((word, index) => (
                      <span key={index} className={word === 'apaga' || word === 'valorizar' || word === 'empresa' || word === 'engajamento' || word === 'valor' ? 'text-yellow-400' : ''}>
                        {word}{' '}
                      </span>
                    ))}
                  </h1>
                  <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 lg:mb-8">
                    {currentSectionData.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <Button 
                      onClick={sendGeneralContact}
                      className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 text-lg"
                    >
                      <Phone className="mr-2" size={20} />
                      Entre em contato
                    </Button>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 1.8 }}
                  className="flex justify-center lg:justify-end order-1 lg:order-2"
                >
                  <img 
                    src={currentSectionData.image} 
                    alt={currentSectionData.title}
                    className="w-full max-w-sm lg:max-w-full h-auto object-contain rounded-lg"
                  />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Section Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
          {sections.map((_, index) => (
            <button
              key={index}
              onClick={() => handleManualSectionChange(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSection ? 'bg-yellow-400 w-8' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Nossos <span className="text-yellow-400">Serviços</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Oferecemos soluções completas para transformar sua presença digital em resultados concretos
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Gestão de Tráfego',
                description: 'Aumente sua visibilidade online com estratégias de gestão de tráfego.',
                icon: '🚀'
              },
              {
                title: 'Desenvolvimento de Sites',
                description: 'Sites profissionais, responsivos e otimizados para conversão.',
                icon: '💻'
              },
              {
                title: 'Marketing Digital',
                description: 'Estratégias completas para fortalecer sua marca no ambiente digital.',
                icon: '📈'
              },
              {
                title: 'SEO e Otimização',
                description: 'Melhore seu posicionamento nos mecanismos de busca.',
                icon: '🔍'
              },
              {
                title: 'Consultoria Digital',
                description: 'Orientação especializada para maximizar seus resultados online nas redes sociais!',
                icon: '💡'
              },
              {
                title: 'Análise de Dados',
                description: 'Relatórios detalhados para tomada de decisões estratégicas',
                icon: '📊'
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="group"
              >
                <Card className="bg-gray-800 border-transparent hover:border-transparent transition-all duration-300 h-full shadow-lg hover:shadow-xl">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-yellow-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-300">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Nossos <span className="text-yellow-400">Pacotes</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Escolha o pacote ideal para o seu negócio e comece a transformar sua presença digital hoje mesmo
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pacote Básico */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="group"
            >
              <Card className="bg-gray-900 border-transparent hover:border-transparent transition-all duration-300 h-full relative overflow-hidden shadow-lg hover:shadow-xl">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-yellow-600"></div>
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-4">🔸</div>
                    <h3 className="text-2xl font-bold text-white mb-2">Pacote Básico</h3>
                    <p className="text-yellow-400 font-semibold text-lg">(Presença Digital)</p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Google Meu Negócio otimizado</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">1 Landing page simples</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Logo</p>
                    </div>
                  </div>

                  <Button 
                    onClick={() => sendWhatsAppMessage('Pacote Básico - Presença Digital', [
                      '• Google Meu Negócio otimizado',
                      '• 1 Landing page simples',
                      '• Logo'
                    ])}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"
                  >
                    Escolher Básico
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Pacote Intermediário */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="group"
            >
              <Card className="bg-gray-900 border-transparent hover:border-transparent transition-all duration-300 h-full relative overflow-hidden transform scale-105 shadow-lg hover:shadow-xl">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-yellow-600"></div>
                <div className="absolute -top+1 left-1/2 transform -translate-x-1/2">
                  <div className="bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-bold">
                    MAIS POPULAR
                  </div>
                </div>
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-4">🔸</div>
                    <h3 className="text-2xl font-bold text-white mb-2">Pacote Intermediário</h3>
                    <p className="text-yellow-400 font-semibold text-lg">(Venda Local e Digital)</p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Pacote básico +</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Gestão de tráfego pago (Meta Ads)</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Landing page de conversão estratégica</p>
                    </div>
                      <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Logos + Nova identidade visual</p>
                    </div>
                  </div>

                  <Button 
                    onClick={() => sendWhatsAppMessage('Pacote Intermediário - Venda Local e Digital', [
                      '• Pacote básico +',
                      '• Gestão de tráfego pago (Meta Ads)',
                      '• Landing page de conversão estratégica',
                      '• Logos + Nova identidade visual'
                    ])}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"
                  >
                    Escolher Intermediário
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            {/* Pacote Premium */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="group"
            >
              <Card className="bg-gray-900 border-transparent hover:border-transparent transition-all duration-300 h-full relative overflow-hidden shadow-lg hover:shadow-xl">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-yellow-600"></div>
                <CardContent className="p-8">
                  <div className="text-center mb-6">
                    <div className="text-4xl mb-4">🔸</div>
                    <h3 className="text-2xl font-bold text-white mb-2">Pacote Premium</h3>
                    <p className="text-yellow-400 font-semibold text-lg">(Máquina de Vendas)</p>
                  </div>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Tudo do intermediário +</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Gestão Google Ads</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Pacote mensal de posts para Instagram, Identidade visual</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Relatórios e reuniões estratégicas</p>
                    </div>
                                        <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-300">Insight de desempenhos</p>
                    </div>
                  </div>

                  <Button 
                    onClick={() => sendWhatsAppMessage('Pacote Premium - Máquina de Vendas', [
                      '• Tudo do intermediário +',
                      '• Gestão Google Ads',
                      '• Site completo e profissional',
                      '• Relatórios e reuniões estratégicas',
                      '• Insight de desempenhos'
                    ])}
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold"
                  >
                    Escolher Premium
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              O que nossos <span className="text-yellow-400">clientes</span> dizem
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="group"
              >
                <Card className="bg-gray-900 border-gray-700 hover:border-yellow-400 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                    <p className="font-semibold text-yellow-400">{testimonial.name}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Video Feedback Section */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="mt-16 text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-yellow-400">
              Depoimento em Vídeo<br/>Gonzaga Barbearia
            </h3>
            <div className="max-w-sm mx-auto">
              <video 
                controls
                className="w-90 rounded-lg shadow-2xl"
                poster=""
              >
                <source src={gonzagaVideo} type="video/mp4" />
                Seu navegador não suporta o elemento de vídeo.
              </video>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Pronto para <span className="text-yellow-400">transformar</span> seu negócio?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Entre em contato conosco e descubra como podemos ajudar sua empresa a alcançar novos patamares no mundo digital
            </p>
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-12 py-4 text-xl"
             onClick={() => sendWhatsAppMessage('seu serviço!', [
                      '• Basico',
                      '• Intermediario',
                      '• Premium',

                    ])}>
              <Phone className="mr-3" size={24} />
              Entre em contato
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img 
                src={maxgrowLogo} 
                alt="Maxgrow Logo" 
                className="h-8 w-auto mr-3"
              />
              <h3 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                MAXGROW
              </h3>
            </div>
            <p className="text-gray-400">
              © 2025 Maxgrow Marketing Digital. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
