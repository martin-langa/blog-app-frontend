import { FeaturedPosts } from "../components/featured-posts";
import { Footer } from "../components/footer";
import { Navbar } from "../components/nav-bar";
import { Newsletter } from "../components/newsletter";
import { TrendingCarousel } from "../components/trends";

import { posts } from "../utils/posts";
import { trending } from "../utils/trends";

const HomePage = () => (
    <div className="p-6 bg-gray-50 min-w-screen w-full overflow-x-hidden">
        <Navbar />
        <h1 className="text-9xl p-8 border border-4px w-full">THE BLOG</h1>
        <FeaturedPosts title="Recent blog posts" posts={posts}/>
        <section id="about" className=" border ">
            <TrendingCarousel trending={trending}/>
        </section>
        <FeaturedPosts title="All posts" posts={posts}/>
        <Newsletter />
        <Footer />
    </div>
)

export { HomePage };