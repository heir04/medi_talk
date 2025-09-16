import React from 'react'
import { Play, Mic, Brain, FileText, Clock, ArrowRight } from 'lucide-react'
import Badge from './ui/Badge'
import Button from './ui/Button'

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Start Consultation",
      description: "Begin your medical session and select patient's preferred language",
      icon: <Play className="h-6 w-6" />
    },
    {
      number: "02", 
      title: "Speak Naturally",
      description: "Talk to your patient normally - MediTalk translates in real-time",
      icon: <Mic className="h-6 w-6" />
    },
    {
      number: "03",
      title: "AI Analyzes",
      description: "Our AI automatically detects and records symptoms mentioned",
      icon: <Brain className="h-6 w-6" />
    },
    {
      number: "04",
      title: "Get Summary",
      description: "Receive detailed report with symptoms and conversation transcript",
      icon: <FileText className="h-6 w-6" />
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="purple" className="mb-4">
            <Clock className="h-4 w-4 mr-1" />
            Simple Process
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            How MediTalk
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Works</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get started in minutes with our intuitive platform designed specifically for healthcare professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {step.icon}
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 bg-white rounded-full border-4 border-blue-100 w-8 h-8 flex items-center justify-center">
                  <span className="text-xs font-bold text-blue-600">{step.number}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-blue-200 to-purple-200 -z-10"></div>
                )}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Button size="lg">
            Try MediTalk Now
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks