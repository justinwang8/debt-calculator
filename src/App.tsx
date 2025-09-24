import { useState } from 'react'
import type { Debt, ConsolidatedLoan } from './types';
import DebtForm from './components/DebtForm';
import ResultsView from './components/ResultsView';
import './App.css'

function App() {
  const [debts, setDebts] = useState<Debt[]>([{id: Date.now().toString(), name: "", balance: 0, apr: 0, payment: 0}]);
  const [loan, setLoan] = useState<ConsolidatedLoan>({ apr: 8, term: 24})
  const [view, setView] = useState<"form" | "results">("form");
  
  return (
    <div>
      <div>
        {view === "form" && (
          <div className="debt-form-wrapper">
            <DebtForm
              debts={debts}
              setDebts={setDebts}
              onSubmit={() => setView("results")}
            />
          </div>
        )}
        
        {view === "results" && (<ResultsView
          debts={debts}
          loan={loan}
          setLoan={setLoan}
          onBack={() => setView("form")}
        />)}
      </div>
    </div>
  )
}

export default App
