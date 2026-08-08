import { Route, Routes } from "react-router"
import AccueilDeconnectePage from "@/components/pages/AccueilDeconnecte/AccueilDeconnectePage"
import AccueilConnectePage from "@/components/pages/AccueilConnecte/AccueilConnectePage"
import SignupPage from "@/components/pages/Signup/SignupPage"
import SigninPage from "@/components/pages/Signin/SigninPage"

function App() {
  return (
    <Routes>
      <Route index element={<AccueilDeconnectePage />} />
      <Route path="signup" element={<SignupPage />} />
      <Route path="signin" element={<SigninPage />} />
      {/* Route provisoire, pour vérifier visuellement l'accueil connecté avant que write-code
          ne le monte sur "/" selon l'état de session réel. */}
      <Route
        path="accueil-connecte"
        element={
          <AccueilConnectePage firstName="Marc" toastMessage="Bienvenue Marc, ton compte est créé." />
        }
      />
    </Routes>
  )
}

export default App
