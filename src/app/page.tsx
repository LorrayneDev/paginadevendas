'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  CheckCircle2,
  BookOpen,
  Clock,
  Users,
  Star,
  TrendingUp,
  Award,
  Zap,
  PlayCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react'

export default function SalesPage() {
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: 'easeOut' }
  }

  const staggerChildren = {
    animate: {
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const float3D = {
    animate: {
      y: [0, -20, 0],
      rotateX: [0, 5, 0],
      rotateY: [0, -5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  }

  const glowEffect = {
    animate: {
      boxShadow: [
        '0 0 20px rgba(251, 146, 60, 0.3)',
        '0 0 40px rgba(251, 146, 60, 0.5)',
        '0 0 20px rgba(251, 146, 60, 0.3)'
      ],
      scale: [1, 1.05, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 md:py-32">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          <motion.div
            className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-orange-500/5 to-purple-500/5 rounded-full blur-3xl"
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: 'linear'
            }}
          />
        </div>

        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-sm px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Oferta Limitada - 60% OFF
            </Badge>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="text-center max-w-4xl mx-auto mb-8"
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Domine a
              <span className="bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">
                {' '}Programação
              </span>
              {' '}e Transforme sua Carreira
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 mb-8 leading-relaxed">
              Curso completo com projetos práticos, mentorias e certificação. Aprenda do básico ao avançado e esteja pronto para o mercado de trabalho em 12 semanas.
            </p>
          </motion.div>

          {/* Floating 3D Card */}
          <motion.div
            variants={float3D}
            animate="animate"
            className="max-w-2xl mx-auto mb-8"
            style={{ perspective: '1000px' }}
          >
            <Card className="bg-gradient-to-br from-zinc-800/50 to-zinc-900/50 backdrop-blur-xl border-zinc-700/50 shadow-2xl overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-zinc-400 line-through text-lg">R$ 997,00</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl md:text-6xl font-bold text-white">R$ 397</span>
                      <span className="text-2xl text-zinc-400">,00</span>
                    </div>
                  </div>
                  <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-lg px-6 py-3 animate-pulse">
                    -60% OFF
                  </Badge>
                </div>
                <ul className="space-y-3 mb-8 text-left">
                  {[
                    '120+ horas de conteúdo gravado',
                    '50+ projetos práticos',
                    'Mentorias semanais ao vivo',
                    'Acesso vitalício ao curso',
                    'Certificado de conclusão',
                    'Comunidade exclusiva'
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-zinc-300">
                      <CheckCircle2 className="w-5 h-5 text-orange-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-lg px-8 py-6 rounded-xl font-semibold shadow-lg shadow-orange-500/25 transition-all duration-300 hover:scale-105"
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(251, 146, 60, 0.3)',
                      '0 0 40px rgba(251, 146, 60, 0.5)',
                      '0 0 20px rgba(251, 146, 60, 0.3)'
                    ],
                    scale: [1, 1.02, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  COMPRAR AGORA
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <p className="text-center text-zinc-500 text-sm mt-4">
                  ✓ 7 dias de garantia incondicional
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <Badge className="mb-4">O QUE VOCÊ VAI APRENDER</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Transforme suas Ideias em
              <span className="bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">
                {' '}Realidade
              </span>
            </h2>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
              Uma jornada completa que vai transformar você em um desenvolvedor profissional
            </p>
          </motion.div>

          <motion.div
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                icon: BookOpen,
                title: 'Fundamentos Sólidos',
                description: 'HTML, CSS, JavaScript moderno - a base essencial para qualquer desenvolvedor'
              },
              {
                icon: TrendingUp,
                title: 'Frameworks Atuais',
                description: 'React, Next.js, Vue - as tecnologias mais demandadas do mercado'
              },
              {
                icon: Users,
                title: 'Projetos Reais',
                description: 'Construa um portfólio impressionante com projetos práticos do mercado'
              },
              {
                icon: Clock,
                title: 'Flexibilidade Total',
                description: 'Estude no seu ritmo, com acesso a todas as aulas quando e onde quiser'
              },
              {
                icon: Award,
                title: 'Certificação',
                description: 'Receba um certificado reconhecido ao concluir o curso'
              },
              {
                icon: Zap,
                title: 'Suporte Premium',
                description: 'Tire suas dúvidas diretamente com instrutores experientes'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, rotateY: 5 }}
                style={{ perspective: '1000px' }}
              >
                <Card className="bg-gradient-to-br from-zinc-800/30 to-zinc-900/30 backdrop-blur-sm border-zinc-700/50 hover:border-orange-500/50 transition-all duration-300 group h-full">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-orange-500/20 to-orange-600/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-7 h-7 text-orange-400" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-orange-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-zinc-400">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Curriculum Section */}
      <section className="py-20 px-4 relative bg-zinc-900/50">
        <div className="container mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <Badge className="mb-4">GRADE CURRICULAR</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              O Que Você Vai
              <span className="bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">
                {' '}Dominar
              </span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { week: 'Módulo 1', title: 'Fundamentos da Web', lessons: '15 aulas' },
              { week: 'Módulo 2', title: 'JavaScript Essencial', lessons: '20 aulas' },
              { week: 'Módulo 3', title: 'React & Next.js', lessons: '25 aulas' },
              { week: 'Módulo 4', title: 'Banco de Dados & API', lessons: '18 aulas' },
              { week: 'Módulo 5', title: 'Deploy & DevOps', lessons: '12 aulas' },
              { week: 'Módulo 6', title: 'Projeto Final', lessons: '30 aulas' }
            ].map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="bg-gradient-to-r from-zinc-800/50 to-zinc-900/50 backdrop-blur-sm border border-zinc-700/50 hover:border-orange-500/50 rounded-xl p-6 cursor-pointer transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-purple-500/20 rounded-lg flex items-center justify-center">
                      <PlayCircle className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                      <p className="text-orange-400 text-sm font-medium">{module.week}</p>
                      <h3 className="text-xl font-semibold">{module.title}</h3>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-zinc-600 text-zinc-400">
                    {module.lessons}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="text-center mb-16"
          >
            <Badge className="mb-4">DEPOIMENTOS</Badge>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Veja o Que Nossos
              <span className="bg-gradient-to-r from-orange-400 to-purple-500 bg-clip-text text-transparent">
                {' '}Alunos Dizem
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerChildren}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-100px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                name: 'Marina Silva',
                role: 'Desenvolveda Frontend',
                text: 'O curso transformou minha carreira. Em 3 meses, saí do zero e consegui meu primeiro emprego como desenvolvedora. O suporte é incrível!',
                rating: 5
              },
              {
                name: 'Pedro Costa',
                role: 'Full Stack Developer',
                text: 'Conteúdo muito bem estruturado e projetos práticos que realmente simulam o ambiente real. Valeu cada centavo investido.',
                rating: 5
              },
              {
                name: 'Ana Rodrigues',
                role: 'UI/UX Developer',
                text: 'Os módulos de React e Next.js são excepcionais. Hoje trabalho com essas tecnologias em uma empresa grande, graças ao curso.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ scale: 1.05, rotateX: 5 }}
                style={{ perspective: '1000px' }}
              >
                <Card className="bg-gradient-to-br from-zinc-800/30 to-zinc-900/30 backdrop-blur-sm border-zinc-700/50 hover:border-orange-500/50 transition-all duration-300 h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                      ))}
                    </div>
                    <p className="text-zinc-300 mb-6 leading-relaxed">
                      "{testimonial.text}"
                    </p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-zinc-500 text-sm">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 relative bg-gradient-to-b from-zinc-900/50 to-zinc-950">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-3xl mx-auto text-center"
          >
            <Card className="bg-gradient-to-br from-orange-500/10 to-purple-500/10 backdrop-blur-xl border-orange-500/30 overflow-hidden">
              <CardContent className="p-8 md:p-12">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="inline-block mb-6"
                >
                  <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-lg px-6 py-3 border-none">
                    ⏰ OFERTA POR TEMPO LIMITADO
                  </Badge>
                </motion.div>

                <h2 className="text-3xl md:text-5xl font-bold mb-4">
                  Comece Sua Jornada Hoje!
                </h2>
                <p className="text-zinc-400 text-lg mb-8 max-w-xl mx-auto">
                  Não deixe para depois. Junte-se a mais de 10.000 alunos que já transformaram suas carreiras.
                </p>

                <div className="flex items-center justify-center gap-4 mb-8">
                  <span className="text-zinc-500 text-2xl line-through">R$ 997,00</span>
                  <div className="text-center">
                    <span className="text-4xl md:text-5xl font-bold text-white">R$ 397</span>
                    <span className="text-2xl text-zinc-400">,00</span>
                    <p className="text-orange-400 font-semibold mt-1">à vista ou em até 12x</p>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full md:w-auto bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-xl px-12 py-8 rounded-xl font-bold shadow-lg shadow-orange-500/25 transition-all duration-300 hover:scale-105"
                  animate={{
                    boxShadow: [
                      '0 0 20px rgba(251, 146, 60, 0.3)',
                      '0 0 40px rgba(251, 146, 60, 0.5)',
                      '0 0 20px rgba(251, 146, 60, 0.3)'
                    ],
                    scale: [1, 1.02, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                >
                  <Zap className="w-6 h-6 mr-3" />
                  QUERO GARANTIR MINHA VAGA
                  <ArrowRight className="w-6 h-6 ml-3" />
                </Button>

                <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-zinc-400">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    7 dias de garantia
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    Acesso vitalício
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    Suporte premium
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Sticky Footer */}
      <footer className="sticky bottom-0 bg-zinc-900/95 backdrop-blur-lg border-t border-zinc-800 py-4 px-4 z-50">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-center md:text-left">
                <p className="text-zinc-400 text-sm line-through">De R$ 997,00</p>
                <p className="text-2xl font-bold text-white">R$ 397,00 <span className="text-sm font-normal text-orange-400">-60% OFF</span></p>
              </div>
            </div>
            <motion.button
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-6 rounded-xl font-semibold shadow-lg shadow-orange-500/25 transition-all duration-300 hover:scale-105"
            >
              <Zap className="w-5 h-5 mr-2 inline-block" />
              COMPRAR AGORA
              <ArrowRight className="w-5 h-5 ml-2 inline-block" />
            </motion.button>
            <p className="text-zinc-500 text-sm text-center md:text-right">
              ✓ 7 dias de garantia
              <br />
              ✓ Acesso imediato
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
