import { useState } from "react";
import './Styles.css';
import axios from "axios";

const Auth = () => {
    const [isSignup, setIsSignup] = useState(true); // Toggle between Signup & Login

    const [data, setData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const { username, email, password, confirmPassword } = data;

    const changeHandler = e => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const submitHandler = async e => {
        e.preventDefault();
        if (isSignup) {
            if (password !== confirmPassword) {
                alert("Passwords do not match");
                return;
            }
            try {
                const response = await axios.post("http://localhost:5000/signup", { username, email, password });
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                alert('Signup successful!');
                setIsSignup(false);
            } catch (error) {
                alert(error.response?.data?.message || 'Signup failed');
            }
        } else {
            try {
                const response = await axios.post("http://localhost:5000/login", { email, password });
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                alert('Login successful!');
                window.location.reload();
            } catch (error) {
                alert(error.response?.data?.message || 'Login failed');
            }
        }
    };

    return (
        <div className="loginWrapper">
            <div className="login-content">
                <div className="imageContainer">
                    <img src="/blrlogo.jpg" alt="BLR Flavours Logo" />
                </div>

                <div className="formContainer">
                    <h2>{isSignup ? "Create Account" : "Welcome Back"}</h2>
                    <form onSubmit={submitHandler}>
                        {isSignup && (
                            <input 
                                type="text" 
                                name="username" 
                                value={username} 
                                placeholder="👤 Enter Username" 
                                onChange={changeHandler} 
                                required 
                            />
                        )}
                        <input 
                            type="email" 
                            name="email" 
                            value={email} 
                            placeholder="📧 Enter Email" 
                            onChange={changeHandler} 
                            required 
                        />
                        <input 
                            type="password" 
                            name="password" 
                            value={password} 
                            placeholder="🔒 Enter Password" 
                            onChange={changeHandler} 
                            required 
                        />
                        {isSignup && (
                            <input 
                                type="password" 
                                name="confirmPassword" 
                                value={confirmPassword} 
                                placeholder="🔒 Confirm Password" 
                                onChange={changeHandler} 
                                required 
                            />
                        )}
                        <input type="submit" value={isSignup ? "Create Account" : "Sign In"} />
                    </form>
                    <p onClick={() => setIsSignup(!isSignup)} className="toggle">
                        {isSignup ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Auth;