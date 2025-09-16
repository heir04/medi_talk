import React from 'react'
import { MessageCircle } from 'lucide-react'
import Button from './ui/Button'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">MediTalk</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Breaking language barriers in healthcare with AI-powered real-time translation 
              and intelligent symptom detection.
            </p>
            <div className="flex gap-4">
              <Button variant="outline" size="sm" className="border-gray-600 hover:bg-gray-800">
                Contact Support
              </Button>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2">
              <li><a href="#features" className="hover:text-blue-400 transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a></li>
              <li><a href="#security" className="hover:text-blue-400 transition-colors">Security</a></li>
              <li><a href="#integrations" className="hover:text-blue-400 transition-colors">Integrations</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li><a href="#docs" className="hover:text-blue-400 transition-colors">Documentation</a></li>
              <li><a href="#help" className="hover:text-blue-400 transition-colors">Help Center</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
              <li><a href="#status" className="hover:text-blue-400 transition-colors">System Status</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 MediTalk. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#cookies" className="hover:text-blue-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer