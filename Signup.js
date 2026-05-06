import React, { useState } from 'react';
import axios from 'axios';

function Signup() {
    const [user, setUser] = useState({ name: '', email: '', password: '', role: 'Member' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Ye backend URL Railway pe deploy hone ke baad badal jayega
            const res = await axios.post('http://localhost:5000/register', user);
            alert(res.data.message);
        } catch (err) {
            alert("Error: Backend se connect nahi ho raha");
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Register Member</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Name" onChange={(e) => setUser({...user, name: e.target.value})} /><br/><br/>
                <input type="email" placeholder="Email" onChange={(e) => setUser({...user, email: e.target.value})} /><br/><br/>
                <input type="password" placeholder="Password" onChange={(e) => setUser({...user, password: e.target.value})} /><br/><br/>
                <select onChange={(e) => setUser({...user, role: e.target.value})}>
                    <option value="Member">Member</option>
                    <option value="Admin">Admin</option>
                </select><br/><br/>
                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
}

export default Signup;