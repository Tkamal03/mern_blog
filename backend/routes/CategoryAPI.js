import express from 'express';
import Category from '../models/Category.js';
import authGuard from '../utils/authMiddleware.js'

const router = express.Router();

//Get all Category
router.get('/', authGuard, async (req, res) => {
    try {
        const categoryData = await Category.find();
        res.json(categoryData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get a single Category by ID
router.get('/:id', authGuard, async (req, res) => {
    try {
        const categoryData = await Category.findById(req.params.id);
        if (!categoryData) {
            return res.status(404).json({ message: "Category not found!" });
        }
        res.json(categoryData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// search categories by name
router.get('/search', authGuard, async (req, res) => {
    const { q } = req.query;
    try {
        const categories = await Category.find({
            name: { $regex: q, $options: "i" }
        });
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create a new Category
router.post('/', authGuard, async (req, res) => {
    const categoryReq = new Category({
        name: req.body.name,
        slug: req.body.slug,
        description: req.body.description
    });

    try {
        const newCategory = await categoryReq.save();
        res.status(201).json(newCategory);

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//Update an exsisting Category using Category id
router.put('/:id', authGuard, async (req, res) => {
    try {
        const categoryData = await Category.findById(req.params.id);
        if (!categoryData) {
            return res.status(404).json({ message: "Category not found!" });
        }

        categoryData.name = req.body.name || categoryData.name;
        categoryData.slug = req.body.slug || categoryData.slug;
        categoryData.description = req.body.description || categoryData.description;

        categoryData.updatedAt = Date.now();

        const updatedCategory = await categoryData.save();
        res.json(updatedCategory);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//Delete a Category using Category id
router.delete('/:id', authGuard, async (req, res) => {
    try {
        const categoryData = await Category.findById(req.params.id);
        if (!categoryData) {
            return res.status(404).json({ message: "Category not found!" });
        }
        // await categoryData.deleteOne({ _id: categoryData._id });
        await Category.findByIdAndDelete(categoryData._id);
        res.json({ message: "Category Deleted successfully." });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
