import { useState, useContext } from "react";
import { useNavigate } from 'react-router-dom';

import { ToastContainer, toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";

function Login(props) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isFormvalid, setIsFormvalid] = useState(true);

    const navigate = useNavigate();
    const { login } = useContext(AuthContext); // get login from context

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

    const handleCheckRegister = () => {
        props.memberLog('register');
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        //   const regex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

        if (!email || !password) {
            toast("Please fill all the inputs.", tostCSS);
        } else if (!emailRegex.test(email)) {
            toast.error("Please enter a valid email address.", tostCSS);
        } else {
            setIsFormvalid(false);
            try {
                await login(email, password); //login through context
                toast.success("User logged in successfully 👍", tostCSS);
                navigate("/posts"); // go to posts immediately
            } catch (error) {
                const errorMessage = error.response?.data?.message || "Login failed, try again!";
                toast.error(errorMessage, tostCSS);
            }
        }
    };

    return <>
        <form>
            {<ToastContainer />}
            <div className="text-center my-3">
                <p>Sign in with:</p>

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
            <div className='form-outline d-flex flex-column mb-4'>
                <input type='text' className='mb-4' placeholder='Email address' value={email} onChange={(e) => setEmail(e.target.value)} />
                <input type='text' className='mb-4' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div className="forgot d-flex justify-content-center gap-3 mx-4 mb-2">
                <div className='form-check remember'>
                    <input type="checkbox" className='form-check-input' id="checkDefault" name="flexCheck" value=""></input>
                    <label className="form-check-label" htmlFor="checkDefault">Remember me</label>
                </div>
                <a href="!#">Forgot password?</a>
            </div>
            <div className='d-flex justify-content-center'>
                <button className="signin_btn btn btn-primary rounded mb-2 w-100" onClick={handleSubmit}>Sign in</button>
            </div>
            <p className="text-center">Not a member? <span onClick={handleCheckRegister} className="member text-decoration-underline">Register</span></p>

        </form>
    </>
}

export default Login;
