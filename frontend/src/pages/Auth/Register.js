import { useState, useContext } from "react";
import { useNavigate } from 'react-router-dom';

import { ToastContainer, toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

function Register() {
    const { register } = useContext(AuthContext);
    const [username, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [agree, setAgree] = useState(true);

    const navigate = useNavigate();

    const tostCSS = {
        position: "top-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light"
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        //   const regex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        if (!username || !email || !password) {
            toast("Please fill all the inputs.", tostCSS);
        } else if (!emailRegex.test(email)) {
            toast.error("Please enter a valid email address.", tostCSS);
        } else if (password !== confirmPassword) {
            toast.error("Passwords do not match", tostCSS);
        } else {
            try {
                await register(username, email, password);
                toast.success("User registered & logged in successfully 👍", tostCSS);
                navigate("/posts"); // user is already authenticated
            } catch (error) {
                const errorMessage = error.response?.data?.message || "Registration failed";
                toast.error(errorMessage, tostCSS);
            }
        }
    };
    return <>
        <form>
            {<ToastContainer />}
            <div className="text-center my-3">
                <p>Sign up with:</p>

                <div className='social_btn d-flex justify-content-center mx-auto' style={{ width: '40%' }}>
                    <button className='m-1'>
                        <i className="bi bi-facebook"></i>
                    </button>

                    <button className='m-1'>
                        <i className="bi bi-twitter-x"></i>
                    </button>

                    <button className='m-1'>
                        <i className="bi bi-google"></i>
                    </button>

                    <button className='m-1'>
                        <i className="bi bi-github"></i>
                    </button>
                </div>

                <p className="text-center mt-3">or:</p>
            </div>
            <div className="form-outline d-flex flex-column ">
                <input className='mb-4' placeholder='Username' type='text' value={username} onChange={(e) => setName(e.target.value)} />
                <input className='mb-4' placeholder='Email' type='email' value={email} onChange={(e) => setEmail(e.target.value)} />
                <input className='mb-4' placeholder='Password' type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
                <input className='mb-4' placeholder='confirm Password' type='password' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            </div>
            {/* <div className='d-flex justify-content-center mb-4 gap-3'>
                <div className='form-check remember'>
                    <input type="checkbox" className='form-check-input' id="flexCheckDefault" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                    <label className="form-check-label" htmlFor="checkDefault">I have read and agree to the terms</label>
                </div>
            </div> */}



            <div className='d-flex justify-content-center'>
                <button onClick={handleSubmit} className="signin_btn btn btn-primary rounded mb-4 w-100">Sign up</button>
            </div>
        </form>
    </>
}

export default Register;
