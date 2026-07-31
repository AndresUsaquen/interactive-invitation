import Invitation from "./components/features/Invitation"
import { useState } from "react";
import WelcomeScreen from "./components/features/WelcomeScreen";



function App() {
  const [showInvitation, setShowInvitation] = useState(false);

  return (
   <>
      {showInvitation ? (
        <Invitation />
      ) : (
        <WelcomeScreen onOpenInvitation={() => setShowInvitation(true)} />
      )}
    </>
  );
  
}

export default App
