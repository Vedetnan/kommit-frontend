import { Route, Routes } from "react-router"
import AccueilPage from "@/components/pages/Accueil/AccueilPage"
import SignupPage from "@/components/pages/Signup/SignupPage"
import SigninPage from "@/components/pages/Signin/SigninPage"

function App() {
  return (
    <Routes>
      <Route index element={<AccueilPage />} />
      <Route path="signup" element={<SignupPage />} />
      <Route path="signin" element={<SigninPage />} />
    </Routes>
  )
}

export default App
