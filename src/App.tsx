import { Route, Routes } from "react-router-dom"
import Dashboard from "./pages/dashboard"
import Cashier from "./pages/cashier-raw"
import CheckoutModal from "./modals/checkoutModal"

function App() {

  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/cashier-raw" element={<Cashier />} />
      <Route path="/checkout-raw" element={<CheckoutModal />} />
    </Routes>
  )
}

export default App
