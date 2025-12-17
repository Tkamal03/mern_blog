import { useEffect, useState, useContext, useRef } from "react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import api from "../axios";
import { ToastContainer, toast } from "react-toastify";
import Select from "react-select";
import { AuthContext } from "../context/AuthContext";

function CreatePost() {

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [categoryName, setCategoryName] = useState("");
    const [categories, setCategories] = useState([]);
    // const [author, setAuthor] = useState("");
    const [imageFile, setImageFile] = useState("");

    const fileInputRef = useRef(null);
    const { user } = useContext(AuthContext);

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

    const customStyles = {
        control: (base, state) => ({
            ...base,
            border: 'none', // Removes the default border
            boxShadow: 'none', // Removes the focus box shadow
            '&:hover': {
                border: 'none', // Ensures no border on hover
            },
        }),
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await api.get("/categories");
                setCategories(res.data);
            } catch (error) {
                console.error("Error fetching categories:", error);
            }
        };
        // setAuthor(user.username);
        fetchCategories();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title || !content || !categoryName || !imageFile) {
            toast.error("Please fill all fields and upload an image", tostCSS);
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("content", content);
        formData.append("category", categoryName);
        formData.append("author", user.username);
        formData.append("image", imageFile);
        try {
            const res = await api.post("/posts", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            console.log("Post created:", res.data);
            toast.success("Post created successfully!", tostCSS);
            setTitle("");
            setContent("");
            setCategoryName("");
            // setAuthor("");
            setImageFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        } catch (error) {
            toast.error(error.message, tostCSS);
        }
    };

    return <>
        <PageTransition>
            <ToastContainer />
            <div className="container w-50 border rounded shadow-lg my-3">
                <h5 className="d-flex justify-content-center text-uppercase mt-5" >Create Post</h5>
                <form onSubmit={handleSubmit} className="p-3">
                    <div className="row my-3">
                        <input className="form-control" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>
                    <div className="row my-3">
                        <textarea className="form-control" placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
                    </div>
                    <div className="row my-3">
                        <Select
                            className="form-control"
                            options={categories.map((cat) => ({
                                value: cat._id,
                                label: cat.name,
                            }))}
                            onChange={(option) => setCategoryName(option ? option.value : "")}
                            placeholder="Select category"
                            styles={customStyles}
                            isSearchable
                            value={
                                categoryName
                                    ? {
                                        value: categoryName,
                                        label: categories.find((cat) => cat._id === categoryName)?.name || "",
                                    }
                                    : null
                            }
                        />
                    </div>
                    {/* <div className="row my-3">
                    <input className="form-control" placeholder="Author" value={author} onChange={(e) => setAuthor(e.target.value)} />
                </div> */}
                    <div className="row my-3">
                        <input ref={fileInputRef} className="form-control" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
                    </div>
                    <div className="d-grid d-flex justify-content-center gap-3">
                        <Link className="btn btn-primary text-uppercase rounded px-3" to="/posts">Cancel</Link>
                        <button className="btn btn-primary text-uppercase rounded px-3" type="submit">Create</button>
                    </div>
                </form >
            </div>
        </PageTransition>
    </>
}

export default CreatePost;
