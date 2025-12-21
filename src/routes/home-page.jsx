import { FeaturedPosts } from "../components/featured-posts";
import { Navbar } from "../components/nav-bar";

import { posts } from "../utils/posts";

const HomePage = () => (
    <div className="p-6 ">
        <Navbar />
        <h1 className="text-9xl p-8 border border-4px w-full">THE BLOG</h1>
        <FeaturedPosts title="Recent blog posts" posts={posts}/>
    </div>
)

export { HomePage };