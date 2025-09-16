import React from 'react'
import { Languages, MessageCircle, Volume2, Brain, FileText, Shield, Star } from 'lucide-react'
import Card from './ui/Card'
import Badge from './ui/Badge'

const Features = () => {
  const features = [
    {
      icon: <Languages className="h-8 w-8" />,
      title: "Real-Time Medical Translation",
      description: "Instant voice translation between English and 20+ African languages including Yoruba, Hausa, Igbo, and more.",
      badge: "Core Feature",
      badgeVariant: "blue"
    },
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Two-Way Conversations", 
      description: "Natural dialogue flow where both doctor and patient can speak and understand each other seamlessly.",
      badge: "Interactive",
      badgeVariant: "green"
    },
    {
      icon: <Volume2 className="h-8 w-8" />,
      title: "One-Way Consultation Mode",
      description: "Perfect for delivering health instructions or simple consultations where patient only needs to listen.",
      badge: "Flexible",
      badgeVariant: "purple"
    },
    {
      icon: <Brain className="h-8 w-8" />,
      title: "AI-Powered Symptom Detection",
      description: "Automatically identifies and highlights key medical symptoms mentioned during conversations.",
      badge: "AI-Powered",
      badgeVariant: "blue"
    },
    {
      icon: <FileText className="h-8 w-8" />,
      title: "Session Summary Reports",
      description: "Comprehensive reports with detected symptoms, conversation transcripts, and medical notes.",
      badge: "Documentation",
      badgeVariant: "green"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "HIPAA Compliant Security",
      description: "Enterprise-grade security ensuring all medical conversations and data remain completely private.",
      badge: "Secure",
      badgeVariant: "purple"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <Badge variant="blue" className="mb-4">
            <Star className="h-4 w-4 mr-1" />
            Powerful Features
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need for
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Better Care</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            MediTalk combines cutting-edge AI translation with medical expertise to create 
            the most comprehensive healthcare communication platform.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:scale-105 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-3 group-hover:scale-110 transition-transform duration-300">
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <Badge variant={feature.badgeVariant} className="mb-3">
                    {feature.badge}
                  </Badge>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features