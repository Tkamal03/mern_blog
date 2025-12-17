import mongoose from 'mongoose';
import slugify from 'slugify';
import Post from '../models/Post.js'; 

const MONGO_URI = 'mongodb://localhost:27017/mern-blog';

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

async function migrateSlugs() {
    const posts = await Post.find({ slug: { $exists: false } });

    for (const post of posts) {
        let baseSlug = slugify(post.title, { lower: true, strict: true });
        let slug = baseSlug;
        let count = 1;

        // Ensure uniqueness
        while (await Post.findOne({ slug })) {
            slug = `${baseSlug}-${count}`;
            count++;
        }

        post.slug = slug;
        await post.save();
        console.log(`Updated post "${post.title}" with slug: ${slug}`);
    }

    console.log('✅ Slug migration complete.');
    mongoose.disconnect();
}

migrateSlugs().catch((err) => {
    console.error('Migration error:', err);
    mongoose.disconnect();
});