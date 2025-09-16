// contexts/SessionContext.js - Session state management
'use client'

import React, { createContext, useContext, useReducer } from 'react'

const SessionContext = createContext()

const sessionReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SESSIONS':
      return {
        ...state,
        sessions: action.payload,
        loading: false
      }
    case 'SET_CURRENT_SESSION':
      return {
        ...state,
        currentSession: action.payload
      }
    case 'ADD_MESSAGE':
      return {
        ...state,
        currentSession: {
          ...state.currentSession,
          messages: [...(state.currentSession?.messages || []), action.payload]
        }
      }
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      }
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        loading: false
      }
    default:
      return state
  }
}

export const SessionProvider = ({ children }) => {
  const [state, dispatch] = useReducer(sessionReducer, {
    sessions: [],
    currentSession: null,
    loading: false,
    error: null
  })

  const setSessions = (sessions) => {
    dispatch({ type: 'SET_SESSIONS', payload: sessions })
  }

  const setCurrentSession = (session) => {
    dispatch({ type: 'SET_CURRENT_SESSION', payload: session })
  }

  const addMessage = (message) => {
    dispatch({ type: 'ADD_MESSAGE', payload: message })
  }

  const setLoading = (loading) => {
    dispatch({ type: 'SET_LOADING', payload: loading })
  }

  const setError = (error) => {
    dispatch({ type: 'SET_ERROR', payload: error })
  }

  const value = {
    ...state,
    setSessions,
    setCurrentSession,
    addMessage,
    setLoading,
    setError
  }

  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  )
}

export const useSession = () => {
  const context = useContext(SessionContext)
  if (!context) {
    throw new Error('useSession must be used within a SessionProvider')
  }
  return context
}