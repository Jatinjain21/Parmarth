// import React, { useState } from 'react';
// import { registerUser } from '../api';

// const Register = () => {
//   const [form, setForm] = useState({
//     name: '',
//     username: '',
//     email: '',
//     password: ''
//   });
//   const [message, setMessage] = useState('');

//   // Handle input changes
//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   // Handle form submit
//   const handleSubmit = async (e) => {
//   e.preventDefault();
//   setMessage('');
//   try {
//     await registerUser(form);
//     setMessage('Registration successful! You can now log in.');
//     setForm({ name: '', username: '', email: '', password: '' });
//   } catch (err) {
//     setMessage(
//       err.response?.data?.message || 'Registration failed. Try again.'
//     );
//   }
// };

//   return (
//     <section className="register-section">
//       <div className="register-container">
//         <h2>Register</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             name="name"
//             placeholder="Full Name"
//             value={form.name}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="text"
//             name="username"
//             placeholder="Username"
//             value={form.username}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={form.email}
//             onChange={handleChange}
//             required
//           />
//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={form.password}
//             onChange={handleChange}
//             required
//           />
//           <button type="submit">Register</button>
//         </form>
//         {message && <p>{message}</p>}
//       </div>
//     </section>
//   );
// };

// // This file has been removed. Registration is now handled by the SignUp page/component.