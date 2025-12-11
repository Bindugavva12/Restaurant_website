import { useState, useEffect } from 'react';
import axios from 'axios';
import './Profile.css';

const Profile = () => {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('Please login to view profile');
      return;
    }

    try {
      const response = await axios.get('http://localhost:5000/users/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfileData(response.data);
    } catch (error) {
      alert('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
  };

  if (loading) return <div>Loading...</div>;
  if (!profileData) return <div>Please login to view profile</div>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>Welcome, {profileData.user.username}!</h2>
        <button onClick={logout} className="logout-btn">Logout</button>
      </div>

      <div className="profile-section">
        <h3>My Reservations</h3>
        {profileData.reservations.length === 0 ? (
          <p>No reservations found</p>
        ) : (
          <div className="reservations-list">
            {profileData.reservations.map(reservation => (
              <div key={reservation._id} className="reservation-card">
                <p><strong>Date:</strong> {new Date(reservation.date).toLocaleDateString()}</p>
                <p><strong>Time:</strong> {reservation.time}</p>
                <p><strong>Guests:</strong> {reservation.guests}</p>
                <p><strong>Status:</strong> {reservation.status}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="profile-section">
        <h3>My Orders</h3>
        {profileData.orders.length === 0 ? (
          <p>No orders found</p>
        ) : (
          <div className="orders-list">
            {profileData.orders.map(order => (
              <div key={order._id} className="order-card">
                <p><strong>Order Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                <p><strong>Total:</strong> ${order.totalPrice}</p>
                <p><strong>Status:</strong> {order.status}</p>
                <p><strong>Items:</strong> {order.items.length} items</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;