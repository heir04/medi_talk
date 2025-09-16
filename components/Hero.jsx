import React from 'react'
import { Play, ArrowRight, CheckCircle, Globe, Mic, Volume2, Languages, Bot, Heart } from 'lucide-react'
import Button from './ui/Button'
import Badge from './ui/Badge'

const Hero = () => {
  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-bounce-gentle"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-pulse-slow"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="blue" className="mb-4">
              <Globe className="h-4 w-4 mr-1" />
              Breaking Language Barriers in Healthcare
            </Badge>
            
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Bridging Hearts Through
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Language</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Real-time medical translation powered by AI. Connect with patients in their native language, 
              extract symptoms automatically, and provide better healthcare for everyone.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button size="lg">
                <Play className="h-5 w-5" />
                Get Started
              </Button>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                <span>20+   African languages</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-green-500 h-3 w-3 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-600">Live Translation Session</span>
              </div>
              
              <div className="space-y-4">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-600 rounded-full p-2">
                      <Mic className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Doctor (English)</p>
                      <p className="text-sm text-gray-600 mt-1">&quot;How are you feeling today?&quot;</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-3">
                    <Languages className="h-6 w-6 text-white animate-pulse" />
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-600 rounded-full p-2">
                      <Volume2 className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Patient (Yoruba)</p>
                      <p className="text-sm text-gray-600 mt-1">&quot;Bawo ni o se wa loni?&quot;</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Bot className="h-4 w-4" />
                  <span>AI detected symptoms: headache, fever</span>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full p-4 shadow-lg animate-bounce-gentle">
              <Heart className="h-8 w-8 text-white" />
            </div>
            
            {/* Additional floating elements */}
            <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-green-400 to-blue-400 rounded-full p-3 shadow-lg animate-pulse-slow">
              <Globe className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero