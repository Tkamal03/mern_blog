import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import api from "../axios.js";
import { ToastContainer, toast } from "react-toastify";

import CardPost from "../components/CardPost.js";
import Pagination from "../components/Pagination";


function PostContent() {
    // const baseUrl = `${window.location.protocol}//${window.location.host}`;
    const postBaseUrl = "/posts/";
    const catBaseUrl = "/categories/";
    const [drivePost, setDrivePost] = useState([]);
    const [categories, setCategories] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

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

    const fetchPosts = async (pageNum = 1) => {
        const pageLimit = 3;
        const response = await api.get(`${postBaseUrl}?page=${pageNum}&limit=${pageLimit}`);
        setDrivePost(response.data.posts);
        setPage(response.data.currentPage);
        setTotalPages(response.data.totalPages);
    };

    const handleDeletePost = async (postId) => {
        try {
            await api.delete(`/posts/${postId}`);
            setDrivePost(prevPosts => prevPosts.filter(post => post._id !== postId));
            toast.success("Post Deleted successfully!", tostCSS);
        } catch (error) {
            console.error("Error deleting post:", error);
        }
    };

    const fetchCategories = async () => {
        const responce = await api.get(catBaseUrl);
        setCategories(responce.data);
    }

    useEffect(() => {
        fetchPosts(page);
        fetchCategories();
    }, [page]);

    return <>
        <PageTransition>
            <div className="container mt-4">
                <ToastContainer />
                <div className="row">
                    <div className="col-lg-8">
                        <h1 className="mb-4">Latest Posts
                            <Link to={"/posts/create"} className="addPost"><i className="bi bi-plus-circle-fill mx-2" data-bs-toggle="tooltip" data-bs-placement="top" title="Create Post" style={{ "fontSize": "1.6rem", color: "black" }} ></i></Link></h1>
                        <div className="row row-cols-1 row-cols-md-3 g-4">
                            {drivePost.length > 0 ? drivePost.map((data) => <CardPost key={data._id} post={data} onDelete={handleDeletePost} />) : <div><h6>No Post is Available</h6></div>}
                        </div>
                        {/* Pagination */}
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    </div>
                    <div className="col-lg-4">
                        <div className="card mb-4">
                            <div className="card-body">
                                <h5 className="card-title"><Link to={"/posts/create"}>Create Post</Link></h5>
                            </div>
                        </div>

                        <div className="card mb-4">
                            <div className="card-body">
                                <h5 className="card-title">Categories</h5>
                                <ul className="list-group">
                                    {
                                        categories.length > 0 ? categories.map((data) =>
                                            <li className="list-group-item" key={data._id}><Link to={`/posts/category/${data.slug}`} className="text-black">{data.name}</Link></li>
                                        ) : <div><h6>Categories not Available</h6></div>
                                    }
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    </>
}

export default PostContent;
