import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Ourstory from "./Ourstory";
import Menu from "./Menu";
import Orderonline from "./Orderonline";
import Reservation from "./Reservation";
import Contactus from "./Contactus";
import Login from "./Login";
import Profile from "./Profile";
import "./Styles.css";
import imgUrl from './../../blrlogo.jpg'
 
const Navigation = () => {
    const [user, setUser] = useState(null);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        window.location.href = '/';
    };

    return (
        <Router>
            <nav className="navbar">
                <div className="nav-container">
                    <div className="logo">
                        <Link to="/">
                            <img src={imgUrl} alt="BLR Flavours Logo" />
                        </Link>
                        <h1>BLR FLAVOURS</h1>
                    </div>
                    
                    <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
                        <Link to="/" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Our Story</Link>
                        <Link to="/Menu" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Menu</Link>
                        <Link to="/Orderonline" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Order Online</Link>
                        <Link to="/Reservation" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Reservation</Link>
                        <Link to="/Contactus" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Contact Us</Link>
                        
                        {user ? (
                            <div className="user-menu">
                                <Link to="/Profile" className="nav-link profile-link" onClick={() => setIsMobileMenuOpen(false)}>
                                    👤 {user.username}
                                </Link>
                                <button className="logout-btn" onClick={handleLogout}>Logout</button>
                            </div>
                        ) : (
                            <Link to="/Login" className="nav-link login-link" onClick={() => setIsMobileMenuOpen(false)}>Login</Link>
                        )}
                    </div>
                    
                    <div className="hamburger" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </nav>
            
            <Routes>
                <Route path="/" element={<Ourstory />} />
                <Route path="/Menu" element={<Menu />} />
                <Route path="/Orderonline" element={<Orderonline />} />
                <Route path="/Reservation" element={<Reservation />} />
                <Route path="/Contactus" element={<Contactus />} />
                <Route path="/Login" element={<Login />} />
                <Route path="/Profile" element={<Profile />} />
            </Routes>
        </Router>
    );
};

export default Navigation;
