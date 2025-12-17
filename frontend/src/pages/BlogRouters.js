import { BrowserRouter as Router, Route, Routes, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PrivateRoute from './PrivateRoute';

import PostContent from './Post';
import PostDetail from './PostDetail';
import CategoryPosts from './CategoryPosts'
import HeaderBlock from '../components/Header';
import FooterBlock from '../components/Footer';
import CreatePost from './CreatePost';
import UpdatePost from './UpdatePost';
import Home from './Home';
import NotFound from './NotFound';
// import Register from './Auth/Register';

function AnimatedRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                {/* <Route path="/register" element={<Register />} /> */}
                <Route path="/posts" element={<PrivateRoute><PostContent /></PrivateRoute>} />
                <Route path="/posts/:slugOrId" element={<PrivateRoute><PostDetail /></PrivateRoute>} />
                <Route path="/posts/category/:slug" element={<PrivateRoute><CategoryPosts /></PrivateRoute>} />
                <Route path="/posts/create" element={<PrivateRoute><CreatePost /></PrivateRoute>} />
                <Route path="/posts/update/:id" element={<PrivateRoute><UpdatePost /></PrivateRoute>} />
                {/* Catch-all for invalid routes */}
                <Route path="/404" element={<NotFound />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
        </AnimatePresence>
    );
}

function BlogRouters() {
    return (
        <Router>
            <HeaderBlock />
            <AnimatedRoutes />
            <FooterBlock />
        </Router>
    );
}

export default BlogRouters;
