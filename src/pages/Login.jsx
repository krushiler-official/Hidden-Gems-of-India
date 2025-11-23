import React, { useEffect, useState } from "react";
import { MDBBtn, MDBContainer, MDBInput } from "mdb-react-ui-kit";
import { NavLink, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import axios from "axios";
import "react-toastify/dist/ReactToastify.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import bgImage from "../photo/sbgimge.jpeg"; // Left side background

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

  // Redirect if user already logged in
  useEffect(() => {
    if (localStorage.getItem("Uid")) {
      navigate("/about");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const email = form.email.trim();
    const password = form.password.trim();

    if (!email || !password) {
      toast.error("Please fill in all required fields!");
      return;
    }

    try {
      const res = await axios.get(
        `http://localhost:3000/user?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
      );

      if (res.data.length === 0) {
        toast.error("Invalid email or password!");
        return;
      }

      const user = res.data[0];
      localStorage.setItem("Uid", user.id);
      localStorage.setItem("Uname", user.name);

      toast.success("Login successful!");
      navigate("/about");
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Something went wrong, please try again!");
    }
  };

  return (
    <>
      <Header />
      <MDBContainer
        fluid
        style={{
          minHeight: "90vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px 0",
        }}
      >
        <ToastContainer position="top-center" />

        {/* Centered Card */}
        <div
          style={{
            maxWidth: "1000px",
            width: "100%",
            display: "flex",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          }}
        >
          {/* Left Side: Image */}
          <div
            style={{
              flex: 1,
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              position: "relative",
              color: "white",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "20px",
                textAlign: "center",
              }}
            >
              <h1 className="mb-3">Welcome Back!</h1>
              <p className="px-3">Sign in to access your account</p>
            </div>
          </div>

          {/* Right Side: Login Form */}
          <div
            style={{
              flex: 1,
              backgroundColor: "#f7f7f7",
              padding: "30px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <form onSubmit={handleSubmit} style={{ width: "100%", maxWidth: "350px" }}>
              <h2 className="text-center fw-bold mb-4">Login</h2>

              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-bold">
                  Email address
                </label>
                <MDBInput
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  id="email"
                  type="email"
                  size="lg"
                />
              </div>

              {/* Password */}
              <div className="mb-4">
                <label htmlFor="password" className="form-label fw-bold">
                  Password
                </label>
                <MDBInput
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  id="password"
                  type="password"
                  size="lg"
                />
              </div>

              <div className="text-end mb-3">
                <a href="#!" className="text-muted" style={{ fontSize: "0.9rem" }}>
                  Forgot password?
                </a>
              </div>

              <MDBBtn
                type="submit"
                className="w-100 mb-3"
                style={{ backgroundColor: "#28a745", transition: "all 0.3s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#218838")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#28a745")}
              >
                Sign In
              </MDBBtn>

              <div className="text-center">
                <p className="mb-0">
                  Don’t have an account? <NavLink to="/signup">Create Account</NavLink>
                </p>
              </div>
            </form>
          </div>
        </div>
      </MDBContainer>
      <Footer />
    </>
  );
}

export default Login;
