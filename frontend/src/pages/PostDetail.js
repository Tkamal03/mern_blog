import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import api from "../axios.js";

function PostDetail() {
    const baseUrl = "/posts/";
    const postBaseUrl = "/posts/category/";
    const navigate = useNavigate();
    const { id, slugOrId } = useParams();

    const [post, setPost] = useState(null);
    const [categoryPost, setCategoryPost] = useState([]);
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const [error, setError] = useState(null);

    const backendUrl = "http://localhost:8000";

    useEffect(() => {
        const fetchPost = async () => {
            try {
                if (!post) setIsInitialLoading(true);

                const response = await api.get(`${baseUrl}${slugOrId}`);
                const postData = response.data;
                setPost(postData);

                const categoryRes = await api.get(`${postBaseUrl}${postData.category?.slug || ""}`);
                setCategoryPost(categoryRes.data);
            } catch (error) {
                console.log("Fetching Post Error: ", error);
                setError(error.response?.data?.message || "Post not found");
                navigate('/404');
            } finally {
                setIsInitialLoading(false);
            }
        };
        fetchPost();
    }, [id]);

    if (isInitialLoading) {
        return <p>Loading...</p>;
    }
    if (error) {
        return <div className="container"><h2>{error}</h2></div>;

    }

    const formatedDate = Intl.DateTimeFormat("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date(post.createdAt));

    // post image URL
    const postImageUrl = post.image?.startsWith("/uploads")
        ? `${backendUrl}${post.image}`
        : post.image;

    return (
        <PageTransition>
            <div className="container my-4">
                <div className="row">
                    <article className="col-lg-8">
                        <h2 className="blog-post-title">{post.title}</h2>
                        <p className="blog-post-meta d-flex gap-2">
                            {formatedDate}{" "}
                            <u style={{ fontSize: "1rem", color: "blue" }}>
                                <span className="cursor-not-allowed">{post.author}</span>
                            </u>
                        </p>
                        <img className="mb-3 img-fluid" src={postImageUrl} alt={post.title} />
                        <div className="blog-post-content"><p>{post.content}</p></div>
                    </article>

                    <aside className="col-lg-4">
                        <div className="p-4 bg-light">
                            <h3 className="mb-4">Related Posts</h3>
                            { }
                            {categoryPost.length > 0 ? (
                                categoryPost.map((data) => {
                                    if (data._id !== id) {
                                        //related post image URL
                                        const relatedImageUrl = data.image?.startsWith("/uploads")
                                            ? `${backendUrl}${data.image}`
                                            : data.image;

                                        return (
                                            <div className="mb-4" key={data._id}>
                                                <div className="row align-items-center">
                                                    <div className="col-auto">
                                                        <img src={relatedImageUrl} className="img-fluid rounded-circle" alt="Related Post Image" style={{ height: "5rem", width: "5rem" }} />
                                                    </div>
                                                    <div className="col">
                                                        <h4><Link to={`/posts/${data._id}`} className="text-decoration-none">{data.title}</Link></h4>
                                                        <p>{data.content.substr(0, 35)}...</p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    }
                                    return categoryPost.length === 1 && <div key={`no-related-${data._id}`}><h6>No related posts available</h6></div>;
                                })
                            ) : (
                                <div key="no-related"><h6>No related posts available</h6></div>
                            )}
                        </div>
                    </aside>
                </div>
            </div>
        </PageTransition>
    );
}

export default PostDetail;