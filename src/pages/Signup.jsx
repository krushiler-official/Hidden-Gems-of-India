import React, { useState } from 'react';
import {
  MDBBtn,
  MDBContainer,
  //MDBRow,
  //MDBCol,
  MDBIcon,
  MDBInput
} from 'mdb-react-ui-kit';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import bgImage from '../photo/sbgimge.jpeg'; // Left side image

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    id: '',
    email: '',
    name: '',
    password: '',
    status: ''
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      id: new Date().getTime().toString(),
      status: 'unblock',
      [e.target.name]: e.target.value,
    }));
  };

  const isValidEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleRegister = async (e) => {
    e.preventDefault();
    const { email, name, password } = form;

    if (!email.trim() || !name.trim() || !password.trim()) {
      toast.error('All fields are required!');
      return;
    }
    if (!isValidEmail(email)) {
      toast.error('Please enter a valid email address!');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters!');
      return;
    }

    try {
      const existing = await axios.get(
        `http://localhost:3000/user?email=${encodeURIComponent(email)}`
      );
      if (existing.data.length > 0) {
        toast.error('Email already registered!');
        return;
      }

      await axios.post('http://localhost:3000/user', form);

      toast.success('Registration successful! Please log in.');
      setTimeout(() => navigate('/login'), 1500);
    } catch (error) {
      console.error('API error:', error);
      toast.error('Could not connect to the server.');
    }
  };

  return (
    <>
      <Header />
      <MDBContainer fluid style={{ minHeight: '100vh', paddingTop: '20px', paddingBottom: '20px'}}>
        <ToastContainer position="top-center" />
        <div
          style={{
            maxWidth: '1200px',
            margin: 'auto',
            display: 'flex',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          }}
        >
          {/* Left Side: Image */}
          <div
            style={{
              flex: 1,
              backgroundImage: `url(${bgImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative',
              color: 'white',
            }}
          >
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0,0,0,0.5)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '20px',
              textAlign: 'center'
            }}>
              <h1 className="mb-3">Welcome!</h1>
              <p className="px-3">
                Already have an account? Sign in to continue.
              </p>
              <MDBBtn
                style={{
                  backgroundColor: '#28a745',
                  color: 'white',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#218838'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#28a745'}
                onClick={() => navigate('/login')}
              >
                SIGN IN
              </MDBBtn>
            </div>
          </div>

          {/* Right Side: Form */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#f7f7f7',
              padding: '30px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <form
              onSubmit={handleRegister}
              style={{ width: '100%', maxWidth: '350px' }}
            >
              <h2 className="text-center fw-bold mb-4">Create Account</h2>

              <div className="d-flex justify-content-center mb-3">
                <MDBBtn color="light" className="mx-1">
                  <MDBIcon fab icon="facebook-f" />
                </MDBBtn>
                <MDBBtn color="light" className="mx-1">
                  <MDBIcon fab icon="google" />
                </MDBBtn>
                <MDBBtn color="light" className="mx-1">
                  <MDBIcon fab icon="linkedin-in" />
                </MDBBtn>
              </div>

              <p className="text-center text-muted mb-3">
                or use your email for registration:
              </p>

              {/* Name */}
              <div className="mb-3">
                <label className="form-label fw-bold">Name</label>
                <MDBInput
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  type="text"
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-bold">Email</label>
                <MDBInput
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-4">
                <label className="form-label fw-bold">Password</label>
                <MDBInput
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  type="password"
                  required
                />
              </div>

              <MDBBtn
                type="submit"
                className="w-100"
                style={{ background: '#00b006ff' }}
              >
                SIGN UP
              </MDBBtn>
            </form>
          </div>
        </div>
      </MDBContainer>
      <Footer />
    </>
  );
}

export default Signup;
