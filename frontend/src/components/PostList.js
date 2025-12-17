import { Link } from "react-router-dom";

function PostList({ post }) {
    const backendUrl = "http://localhost:8000";
    const postImageUrl = post.image?.startsWith("/uploads")
        ? `${backendUrl}${post.image}`
        : post.image;

    return <div className="card mb-4">
        <div className="row">
            <div className="col-sm-12 col-md-3">
                <img className="img-fluid h-100 card-img-top" src={postImageUrl}
                    alt={post.title} />
            </div>
            <div className="card-body col-md-8">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-text">{post.content.substr(0, 35)}...</p>
                <Link to={`/posts/${post._id}`} className="btn btn-primary">Read More</Link>
            </div>
        </div>

    </div>
}

export default PostList;
