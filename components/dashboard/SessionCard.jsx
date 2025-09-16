import React from 'react'
import { Languages, ChevronRight } from 'lucide-react'
import Card from '@/components/ui/Card'

const SessionCard = ({ session, onSelect }) => (
  <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={onSelect}>
    <div className="flex items-center justify-between">
      <div>
        <h3 className="font-semibold text-gray-900">{session.name || 'Unnamed Session'}</h3>
        <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
          <span>Created: {new Date(session.createdAt).toLocaleDateString()}</span>
          <span className="flex items-center gap-1">
            <Languages className="h-4 w-4" />
            {(session.doctorLanguage || 'Unknown').toUpperCase()} → {(session.patientLanguage || 'Unknown').toUpperCase()}
          </span>
        </div>
      </div>
      <ChevronRight className="h-5 w-5 text-gray-400" />
    </div>
  </Card>
);

export default SessionCard;