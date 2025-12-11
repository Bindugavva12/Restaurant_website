import { useState } from "react";
import axios from "axios";
import './Reservation.css';

const Reservation = () => {
    const [data, setData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '',
        message: ''
    });

    const { name, email, phone, date, time, guests, message } = data;

    const changeHandler = e => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const submitHandler = async e => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        
        if (!token) {
            alert('Please login to make a reservation');
            return;
        }

        try {
            const response = await axios.post('http://localhost:5000/reserve', data, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Reservation created successfully!');
            setData({ name: '', email: '', phone: '', date: '', time: '', guests: '', message: '' });
        } catch (error) {
            alert(error.response?.data?.message || 'Reservation failed');
        }
    };

    return (
        <div className="reservation-page">
            <div className="reservation-container">
                <div className="reservation-form">
                    <h2>🍽️ Make a Reservation</h2>
                    <form onSubmit={submitHandler}>
                        <div className="form-row">
                            <input 
                                type="text" 
                                name="name" 
                                value={name} 
                                placeholder="👤 Your Name" 
                                onChange={changeHandler} 
                                required 
                            />
                            <input 
                                type="email" 
                                name="email" 
                                value={email} 
                                placeholder="📧 Your Email" 
                                onChange={changeHandler} 
                                required 
                            />
                        </div>
                        
                        <div className="form-row">
                            <input 
                                type="tel" 
                                name="phone" 
                                value={phone} 
                                placeholder="📞 Phone Number" 
                                onChange={changeHandler} 
                                required 
                            />
                            <input 
                                type="number" 
                                name="guests" 
                                value={guests} 
                                placeholder="👥 Number of Guests" 
                                onChange={changeHandler} 
                                min="1" 
                                required 
                            />
                        </div>
                        
                        <div className="form-row">
                            <input 
                                type="date" 
                                name="date" 
                                value={date} 
                                onChange={changeHandler} 
                                required 
                            />
                            <select name="time" value={time} onChange={changeHandler} required>
                                <option value="">🕰️ Select Time Slot</option>
                                <option value="12:00 PM">12:00 PM</option>
                                <option value="1:00 PM">1:00 PM</option>
                                <option value="7:00 PM">7:00 PM</option>
                                <option value="8:00 PM">8:00 PM</option>
                                <option value="9:00 PM">9:00 PM</option>
                            </select>
                        </div>
                        
                        <textarea 
                            name="message" 
                            value={message} 
                            placeholder="📝 Special Requests (Optional)" 
                            onChange={changeHandler}
                            rows="4"
                        ></textarea>
                        
                        <button type="submit" className="reserve-btn">
                            🎉 Reserve Now
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Reservation;
