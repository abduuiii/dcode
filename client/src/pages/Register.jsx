import React from 'react';
import axios from 'axios';

export default function Register() {
    const handleForm = async (e) => {
        e.preventDefault();
        try {
            const email = e.target.email.value;
            const password = e.target.password.value;
            const role = e.target.role.value;
            const req = await axios.post('http://localhost:5000/api/register', {email, password, role}, { withCredentials : true });
            alert(req.data.message || req.data.err);
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <div>
        <form onSubmit={handleForm}>
            <div>
                <label>Email : </label>
                <input type="email" name='email'/>
            </div>
            <div>
                <label>Password : </label>
                <input type="password" name='password'/>
            </div>
            <div>
                <label>Role : </label>
                <input type="text" name='role' />
            </div>
            <input type="submit" />
        </form>
    </div>
  )
}
