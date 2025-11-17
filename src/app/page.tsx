"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Sparkles, Heart, Star } from "lucide-react"

const quizQuestions = [
  {
    id: 1,
    question: "Com que frequência você lava o cabelo?",
    options: ["Todos os dias", "Dia sim, dia não", "2-3 vezes por semana", "1 vez por semana"]
  },
  {
    id: 2,
    question: "Você usa produtos de hidratação?",
    options: ["Sim, regularmente", "Às vezes", "Raramente", "Nunca"]
  },
  {
    id: 3,
    question: "Seu cabelo apresenta queda excessiva?",
    options: ["Sim, muita queda", "Queda moderada", "Pouca queda", "Não tenho queda"]
  },
  {
    id: 4,
    question: "Qual o seu tipo de cabelo?",
    options: ["Liso", "Ondulado", "Cacheado", "Crespo"]
  },
  {
    id: 5,
    question: "Você usa secador ou chapinha frequentemente?",
    options: ["Diariamente", "Algumas vezes por semana", "Raramente", "Nunca"]
  }
]

const plans = [
  {
    name: "Básico",
    price: "R$ 49,90",
    period: "/mês",
    features: [
      "Diagnóstico capilar completo",
      "Plano de cuidados personalizado",
      "Acesso ao app mobile",
      "Suporte por email"
    ],
    popular: false
  },
  {
    name: "Premium",
    price: "R$ 89,90",
    period: "/mês",
    features: [
      "Tudo do plano Básico",
      "Consultoria online mensal",
      "Desconto em produtos parceiros",
      "Acompanhamento semanal",
      "Receitas caseiras exclusivas"
    ],
    popular: true
  },
  {
    name: "VIP",
    price: "R$ 149,90",
    period: "/mês",
    features: [
      "Tudo do plano Premium",
      "Consultoria ilimitada",
      "Kit de produtos mensais",
      "Atendimento prioritário 24/7",
      "Acesso a eventos exclusivos"
    ],
    popular: false
  }
]

const testimonials = [
  {
    name: "Maria Silva",
    role: "Cabelo Cacheado",
    text: "Meu cabelo parou de cair completamente! Os produtos recomendados fizeram toda diferença.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
  },
  {
    name: "João Santos",
    role: "Cabelo Liso",
    text: "Finalmente encontrei um tratamento que funciona. Meu cabelo está mais forte e saudável.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
  },
  {
    name: "Ana Costa",
    role: "Cabelo Ondulado",
    text: "A hidratação melhorou 100%! Não consigo mais viver sem os cuidados personalizados.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
  }
]

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showPlans, setShowPlans] = useState(false)
  const [quizStarted, setQuizStarted] = useState(false)

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)

    if (currentQuestion === quizQuestions.length - 2) {
      setShowPlans(true)
    } else if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const startQuiz = () => {
    setQuizStarted(true)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowPlans(false)
    setQuizStarted(false)
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10" />
          <div className="container mx-auto px-4 py-16 md:py-24 relative">
            <div className="text-center max-w-4xl mx-auto">
              <Badge className="mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                <Sparkles className="w-3 h-3 mr-1" />
                Cuidados Capilares Personalizados
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Transforme Seu Cabelo
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                Descubra o tratamento ideal para combater queda e melhorar a hidratação do seu cabelo. 
                Para homens e mulheres que querem cabelos mais saudáveis e bonitos.
              </p>
              <Button 
                onClick={startQuiz}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg rounded-full shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
              >
                Começar Quiz Gratuito
                <Sparkles className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-2 hover:border-purple-300 transition-all duration-300 hover:shadow-xl">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-4">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Diagnóstico Personalizado</CardTitle>
                  <CardDescription>
                    Análise completa do seu tipo de cabelo e necessidades específicas
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-purple-300 transition-all duration-300 hover:shadow-xl">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Tratamentos Eficazes</CardTitle>
                  <CardDescription>
                    Soluções comprovadas para queda de cabelo e hidratação profunda
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 hover:border-purple-300 transition-all duration-300 hover:shadow-xl">
                <CardHeader>
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center mb-4">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>Resultados Reais</CardTitle>
                  <CardDescription>
                    Milhares de pessoas já transformaram seus cabelos com nossos cuidados
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-16 bg-gradient-to-br from-purple-50 to-pink-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Resultados Transformadores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="relative overflow-hidden rounded-2xl shadow-2xl hover:scale-105 transition-all duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop" 
                  alt="Cabelo feminino saudável"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white font-semibold">Hidratação Profunda</p>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-2xl shadow-2xl hover:scale-105 transition-all duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&h=400&fit=crop" 
                  alt="Cabelo masculino tratado"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white font-semibold">Combate à Queda</p>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-2xl shadow-2xl hover:scale-105 transition-all duration-300">
                <img 
                  src="https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&h=400&fit=crop" 
                  alt="Cabelo cacheado saudável"
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white font-semibold">Cabelos Fortes</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              O Que Nossos Clientes Dizem
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-2 hover:border-purple-300 transition-all duration-300 hover:shadow-xl">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-purple-300"
                      />
                      <div>
                        <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                        <CardDescription>{testimonial.role}</CardDescription>
                      </div>
                    </div>
                    <div className="flex gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 italic">"{testimonial.text}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-purple-600 to-pink-600">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Pronto Para Transformar Seu Cabelo?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Faça nosso quiz gratuito e descubra o plano ideal para você
            </p>
            <Button 
              onClick={startQuiz}
              size="lg"
              className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Começar Agora
              <Sparkles className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8 px-4">
      <div className="container mx-auto max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Pergunta {currentQuestion + 1} de {quizQuestions.length}
            </span>
            <span className="text-sm font-medium text-purple-600">
              {Math.round(((currentQuestion + 1) / quizQuestions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-purple-600 to-pink-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Quiz Card */}
        <Card className="border-2 border-purple-200 shadow-2xl">
          <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl md:text-3xl">
              {quizQuestions[currentQuestion].question}
            </CardTitle>
            <CardDescription className="text-white/90 text-base">
              Selecione a opção que melhor descreve sua situação
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <div className="space-y-4">
              {quizQuestions[currentQuestion].options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  variant="outline"
                  className="w-full justify-start text-left h-auto py-4 px-6 border-2 hover:border-purple-500 hover:bg-purple-50 transition-all duration-300 text-base md:text-lg"
                >
                  <span className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center justify-center mr-4 flex-shrink-0">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Plans Section (shown before last question) */}
        {showPlans && (
          <div className="mt-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <Badge className="mb-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 text-base px-4 py-2">
                <Sparkles className="w-4 h-4 mr-2" />
                Oferta Especial
              </Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Escolha Seu Plano Ideal
              </h2>
              <p className="text-gray-700 text-lg">
                Preços acessíveis para transformar seu cabelo
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {plans.map((plan, index) => (
                <Card 
                  key={index} 
                  className={`relative border-2 transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                    plan.popular 
                      ? 'border-purple-500 shadow-xl' 
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 px-4 py-1">
                        Mais Popular
                      </Badge>
                    </div>
                  )}
                  <CardHeader className={plan.popular ? 'bg-gradient-to-br from-purple-50 to-pink-50' : ''}>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        {plan.price}
                      </span>
                      <span className="text-gray-600">{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className={`w-full mt-6 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white'
                          : 'bg-white text-purple-600 border-2 border-purple-600 hover:bg-purple-50'
                      }`}
                    >
                      Escolher Plano
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button
                onClick={() => {
                  setShowPlans(false)
                  if (currentQuestion < quizQuestions.length - 1) {
                    setCurrentQuestion(currentQuestion + 1)
                  }
                }}
                variant="outline"
                className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50"
              >
                Continuar Quiz
              </Button>
            </div>
          </div>
        )}

        {/* Quiz Complete */}
        {currentQuestion === quizQuestions.length - 1 && answers.length === quizQuestions.length && (
          <div className="mt-8 text-center">
            <Card className="border-2 border-green-500 shadow-2xl">
              <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-t-lg">
                <CardTitle className="text-3xl">Quiz Completo! 🎉</CardTitle>
                <CardDescription className="text-white/90 text-lg">
                  Obrigado por responder todas as perguntas
                </CardDescription>
              </CardHeader>
              <CardContent className="p-8">
                <p className="text-gray-700 text-lg mb-6">
                  Com base nas suas respostas, preparamos recomendações personalizadas para você.
                  Escolha um plano acima para começar sua jornada de transformação capilar!
                </p>
                <Button 
                  onClick={resetQuiz}
                  variant="outline"
                  className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50"
                >
                  Refazer Quiz
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
