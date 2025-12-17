import { useState, useEffect, useContext } from 'react';
import PageTransition from "../components/PageTransition";
import { useNavigate } from 'react-router-dom';
import { AuthContext } from "../context/AuthContext";

import Login from './Auth/Login';
import Register from './Auth/Register';

function Home() {
    const { user, loading } = useContext(AuthContext);
    const navigate = useNavigate();
    const [tabs, setTabs] = useState('login');

    useEffect(() => {
        if (!loading && user) {
            navigate('/posts');
        }
    }, [user, loading, navigate]);

    const handleClickTabs = (value) => {
        setTabs(value);
    };

    const registerMember = (value) => {
        setTabs(value);
    }

    return <>
        <PageTransition>
            <div className="Lform container d-flex flex-column w-50 shadow-lg rounded">
                <ul className='custom_tab nav nav-justified mb-3 gap-2'>
                    <li className='login nav-item'>
                        <a className={`text-uppercase nav-link ${tabs === 'login' ? 'active' : ''}`} onClick={() => handleClickTabs('login')}>Login</a>
                    </li>
                    <li className='register nav-item'>
                        <a className={`text-uppercase nav-link ${tabs === 'register' ? 'active' : ''}`} onClick={() => handleClickTabs('register')}>Register</a>
                    </li>
                </ul>
                {tabs === 'login' ? <Login memberLog={registerMember} /> : <Register />}
            </div>
        </PageTransition>
    </>
}

export default Home;