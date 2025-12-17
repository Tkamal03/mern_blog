import { useContext } from "react";
import { Link, useNavigate } from 'react-router-dom';
// import { ToastContainer, toast } from "react-toastify";
import { AuthContext } from "../context/AuthContext";
// import api from "../axios";


function HeaderBlock() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    // const logoutUserAPIUrl = "/users/logout";

    // const tostCSS = {
    //     position: "top-center",
    //     autoClose: 5000,
    //     hideProgressBar: false,
    //     closeOnClick: false,
    //     pauseOnHover: true,
    //     draggable: true,
    //     progress: undefined,
    //     theme: "light"
    // };

    const handleSubmit = async () => {
        await logout();
        navigate("/"); // go back to home after logout
        // try {
        //     await api.get(logoutUserAPIUrl).then(res => {
        //         toast.success("User Loged out successfully👍", tostCSS);
        //         // localStorage.removeItem('jwtToken');
        //         navigate('/');
        //     })
        // } catch (error) {
        //     console.error('Logout failed:', error);
        // }
    };



    return <>
        <header className="sticky-top">
            {/* {<ToastContainer />} */}
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container">
                    <Link to='/' className="navbar-brand" >My Blog</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
                        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav ms-auto">
                            {user ? (
                                <>
                                    <li key={1} className="nav-item">
                                        <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                                    </li>
                                    <li key={2} className="nav-item">
                                        <Link className="nav-link" to="/posts" >Posts</Link>
                                    </li>
                                    <li key={3} className="nav-item">
                                        <Link className="nav-link" to="/">About</Link>
                                    </li>
                                    <li key={4} className="nav-item">
                                        <Link className="nav-link" to="/">Contact</Link>
                                    </li>
                                    <li className="logout nav-item" key={5} >
                                        <span className="nav-link" onClick={handleSubmit}>Logout</span>
                                    </li>
                                </>)
                                :
                                (
                                    <>
                                        <li className="nav-item">
                                            <Link className="nav-link" to="/">Login</Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link className="nav-link" to="/">Register</Link>
                                        </li>
                                    </>
                                )
                            }
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    </>
}

export default HeaderBlock;
