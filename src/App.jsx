import { Route, Routes } from "react-router-dom";
import './App.css'
import Home from './component/Home';
import { AuthProvider } from './context/AuthContext';

function App() {

  return (
    <AuthProvider>
    <Routes>
        <Route path="/*" element={<Home/>} />
    </Routes>
    </AuthProvider>
  )
}

export default App
