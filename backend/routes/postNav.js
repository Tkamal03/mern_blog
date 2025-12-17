import express from 'express';
import mongoose from "mongoose";
import Category from '../models/Category.js';
import Post from '../models/Post.js';
import authGuard from '../utils/authMiddleware.js'
import upload from "../utils/uploadMiddleware.js";

const router = express.Router();

//Get all post API
router.get('/', authGuard, async (req, res) => {
    try {
        let { page = 1, limit = 10 } = req.query;

        page = parseInt(page);
        limit = parseInt(limit);

        const totalPosts = await Post.countDocuments();
        const posts = await Post.find()
            .populate("category")
            .sort({ createdAt: -1 }) // newest first
            .skip((page - 1) * limit)
            .limit(limit);

        res.json({
            posts,
            totalPages: Math.ceil(totalPosts / limit),
            currentPage: page,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get a single post by ID or Slug using identifier

router.get('/:identifier', authGuard, async (req, res) => {
    try {
        const { identifier } = req.params;

        // Try finding by slug first
        let post = await Post.findOne({ slug: identifier }).populate("category");

        // If no slug match, try ID
        if (!post) {
            if (/^[0-9a-fA-F]{24}$/.test(identifier)) {
                post = await Post.findById(identifier).populate("category");
            }
        }

        if (!post) {
            return res.status(404).json({ message: "Post not found!" });
        }
        res.json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new post

router.post('/', authGuard, upload.single("image"), async (req, res) => {
    const post = new Post({
        title: req.body.title,
        content: req.body.content,
        category: req.body.category,
        author: req.body.author,
        image: req.file ? `/uploads/${req.file.filename}` : null,
    });

    try {
        const newPost = await post.save();
        res.status(201).json(newPost);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//Update an exsisting post using post id or slug using identifier
router.put('/:identifier', authGuard, upload.single("image"), async (req, res) => {
    try {
        const { identifier } = req.params;
        let post = await Post.findOne({ slug: identifier });
        if (!post && /^[0-9a-fA-F]{24}$/.test(identifier)) {
            post = await Post.findById(identifier);
        }
        if (!post) {
            return res.status(404).json({ message: "Post not found!" });
        }

        post.title = req.body.title || post.title;
        post.content = req.body.content || post.content;
        post.category = req.body.category || post.category;
        post.author = req.body.author || post.author;
        if (req.file) {
            post.image = `/uploads/${req.file.filename}`;
        }
        post.updatedAt = Date.now();
        const updatedPost = await post.save();
        res.json(updatedPost);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//Delete a Post using post id or slug using identifier
router.delete('/:identifier', authGuard, async (req, res) => {
    try {
        const { identifier } = req.params;

        let post = await Post.findOne({ slug: identifier });
        if (!post && /^[0-9a-fA-F]{24}$/.test(identifier)) {
            post = await Post.findById(identifier);
        }
        if (!post) {
            return res.status(404).json({ message: "Post not found!" });
        }
        // await Post.deleteOne({ _id: post._id });
        await Post.findByIdAndDelete(post._id);
        res.json({ message: `Post Deleted successfully.` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Fetch post based on Category ID

router.get('/category/:slug', authGuard, async (req, res) => {

    try {
        const categoryId = req.params.categoryId;
        //Validate CategoryId
        const categoryExists = await Category.findById(categoryId);
        if (!categoryExists) {
            res.status(400).json({ message: "Invalid Category ID" });
        }
        // Fetch Posts
        const postsData = await Post.find({ category: categoryId }).populate('category').sort({ createdAt: -1 });
        res.status(200).json(postsData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;

