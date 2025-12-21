import { PostCard } from "./post-card";


const FeaturedPosts = ({ title, posts }) => (
    <div className="pt-8 border px-6">
        <h3 className="text-xl text-gray-900 ">{ title }</h3>

        <div className="p-6">
            {
                posts.map(post => (
                    <PostCard 
                      image={post.image}
                      username={post.username}
                      timestamp={post.timestamp}
                      title={post.title}
                      description={post.description}
                      tags={post.tags}
                    />
                ))
            }
        </div>
    </div>
);

export { FeaturedPosts }