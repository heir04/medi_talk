
import { Inter } from 'next/font/google'
import './globals.css'
import { AuthProvider } from './contexts/AuthContext';

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'MediTalk - Breaking Language Barriers in Healthcare',
  description: 'Real-time medical translation powered by AI. Connect with patients in their native language, extract symptoms automatically, and provide better healthcare for everyone.',
  keywords: ['medical translation', 'healthcare AI', 'African languages', 'doctor patient communication'],
  authors: [{ name: 'MediTalk Team' }],
  openGraph: {
    title: 'MediTalk - Breaking Language Barriers in Healthcare',
    description: 'Real-time medical translation powered by AI. Connect with patients in their native language.',
    images: ['/images/meditalk-og.jpg'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
