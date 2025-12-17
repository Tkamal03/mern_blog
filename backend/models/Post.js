import mongoose from 'mongoose';
import slugify from 'slugify';

const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    content: { type: String, required: true },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }, //mention ObjectId types and refer the mapping model like Category table
    author: { type: String, required: true },
    image: { type: String }
}, { timestamps: true });

// Middleware to auto-generate slug from title
// postSchema.pre("save", function (next) {
//     if (this.isModified("title")) {
//         this.slug = slugify(this.title, { lower: true, strict: true });
//     }
//     next();
// });

// 🔹 Generate slug and handle duplicates
postSchema.pre('save', async function (next) {
    if (!this.isModified('title')) return next();

    let baseSlug = slugify(this.title, { lower: true, strict: true });
    let slug = baseSlug;
    let count = 1;

    // Check if slug already exists
    while (await mongoose.models.Post.findOne({ slug })) {
        slug = `${baseSlug}-${count}`;
        count++;
    }

    this.slug = slug;
    next();
});

const Post = mongoose.model('Post', postSchema);
export default Post;
