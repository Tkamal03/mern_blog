import { useState } from "react";
import { Link } from "react-router-dom";
import formatTimeAgo from '../utils/formatTimeAgo';
import ConfirmModalBox from '../utils/ConfirmModalBox';


function CardPost({ post, onDelete }) {
    const [showConfirm, setShowConfirm] = useState(false);
    const backendUrl = "http://localhost:8000";
    const postImageUrl = post.image?.startsWith("/uploads")
        ? `${backendUrl}${post.image}`
        : post.image;

    const date = new Date(post.updatedAt);

    const handleDelete = (e) => {
        e.preventDefault();
        setShowConfirm(true);

    };
    const confirmDelete = async () => {
        if (onDelete) {
            await onDelete(post._id);
        }
        setShowConfirm(false);
    };
    const handleCloseModal = () => {
        setShowConfirm(false);
    };

    return <>
        <div key={post._id} className="col">
            <div className="card cardEffect h-100">
                <Link to={`/posts/${post.slug || post._id}`} className="custom_card text-decoration-none" style={{ width: "100%", color: "#000000b5" }}>
                    <img className="card-img-top"
                        src={postImageUrl}
                        alt={post.title}
                        position='top'
                        style={{ height: "10rem" }}
                    />
                    <div className="card-body">
                        <h5 className="card-title">{post.title.substr(0, 20)} ...</h5>
                        <p className="card-text">{post.content.substr(0, 100)} ...</p>
                        <p className="card-text">
                            {
                                formatTimeAgo(date) ?
                                    <small className="text-muted">last updated {formatTimeAgo(date)}</small>
                                    :
                                    <small className="text-muted">Just Created</small>
                            }
                        </p>

                    </div>
                </Link>
                <div className='icon card-footer d-flex justify-content-between'>
                    <Link to={`/posts/${post._id}`} className="btn-light"><i className="bi bi-three-dots" data-bs-toggle="tooltip" data-bs-placement="top" title="Read More Post"></i></Link>
                    <Link to={`/posts/update/${post._id}`} className="btn-light"><i className="bi bi-pencil-square" data-bs-toggle="tooltip" data-bs-placement="top" title="Edit Post"></i></Link>
                    <a href="" onClick={handleDelete} className="btn-light"><i className="bi bi-trash3" data-bs-toggle="tooltip" data-bs-placement="top" title="Delete Post"></i></a>
                </div>
            </div>
            {/* Delete confirmation modal */}
            {showConfirm && (
                <ConfirmModalBox
                    title='Delete Post Confirmation'
                    message='Are you sure you want to delete?'
                    setBackdrop="static"
                    setKeyboard={false}
                    setCentered={false}
                    primaryButton='Delete'
                    secondaryButton='Cancel'
                    handleClose={handleCloseModal}
                    isShow={showConfirm}
                    onConfirm={confirmDelete}
                />)}
        </div>
    </>
}

export default CardPost;
