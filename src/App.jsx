import { Routes, Route, Navigate } from "react-router-dom"

import FinalExpenseLanding from "./pages/final-expense/FinalExpenseLanding"
import MortgageProtectionLanding from "./pages/mortgage-protection/MortgageProtectionLanding"

// Spanish (enable later)
import FinalExpenseSpanish from "./pages/es/FinalExpenseSpanish"
import MortgageProtectionSpanish from "./pages/es/MortgageProtectionSpanish"

export default function App() {
  return (
    <Routes>
      {/* ROOT REDIRECT */}
     <Route path="/final-expense-insurance" element={<FinalExpenseLanding />} />
      <Route path="/" element={<FinalExpenseLanding />} />
<Route path="/mortgage-protection-insurance" element={<MortgageProtectionLanding />} />
<Route path="/es/seguro-de-gastos-finales" element={<FinalExpenseSpanish />} />
<Route path="/es/proteccion-hipotecaria" element={<MortgageProtectionSpanish />} />

    </Routes>
  )
}
