
import './App.css';
import Home from './screens/Home';
import { BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Login from './screens/Login';
import Signup from './screens/Signup';
import { useEffect, useState } from "react";
import Navbar from './components/Navbar';
import { CartProvider } from './ContextReducer';
import Cart from './screens/Cart';
function App() {
      const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // ✅ ALWAYS check login status on app load
  useEffect(() => {
    fetch("http://localhost:5000/api/me", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        setIsLoggedIn(data.loggedIn);
        setCheckingAuth(false);
      })
      .catch(() => {
        setIsLoggedIn(false);
        setCheckingAuth(false);
      });
  }, []);

  // 🔄 Optional: loading while checking auth
  if (checkingAuth) {
    return <div className="text-center mt-5">Loading...</div>;
  }


  return (
    <CartProvider>
    <Router>
    <div>
            <Navbar isLoggedIn={isLoggedIn} />
      <Routes>
        <Route exact path="/" element={<Home/>}/> 
        <Route exact path="/login" element={<Login setIsLoggedIn={setIsLoggedIn} />}/>
        <Route exact path="/createuser" element={<Signup/>}/>
        <Route exact path="/cart" element={<Cart/>}/>
      </Routes>
    </div>
    </Router>
    </CartProvider>
  );
}

export default App;
