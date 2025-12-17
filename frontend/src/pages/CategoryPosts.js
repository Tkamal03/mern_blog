import { useEffect, useState } from "react";
import PageTransition from "../components/PageTransition";
import api from "../axios.js";
import { useParams } from "react-router-dom";

import PostList from "../components/PostList.js";

function CategoryPosts() {
    const postBaseUrl = "/posts/category/";
    const catBaseUrl = "/categories/";

    const [drivePost, setDrivePost] = useState([]);
    const [category, setCategory] = useState([]);
    const { id, slug } = useParams();

    const fetchPosts = async () => {
        const responce = await api.get(postBaseUrl + `${id}`);
        setDrivePost(responce.data);
    };

    const fetchCategory = async () => {
        const responce = await api.get(catBaseUrl + `${id}`);
        setCategory(responce.data);
    }

    useEffect(() => {
        fetchPosts();
        fetchCategory();
    }, []);

    if (!category) {
        return <p>Loading...</p>
    }

    return <>
        <PageTransition>
            <div className="container mt-4">
                <div className="row">
                    <div className="col-lg-8">
                        <h1 className="mb-4">{category.name}</h1>
                        {drivePost.length > 0 ? drivePost.map((data) => <PostList key={data._id} post={data} />) : <div><h6>No Post is Available</h6></div>}
                    </div>


                </div>
            </div>
        </PageTransition>
    </>
}

export default CategoryPosts;
