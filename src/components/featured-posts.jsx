import { PostCard } from "./post-card";


const FeaturedPosts = ({ title, posts }) => (
    <div className="pt-8 border px-6 max-w-full">
        <h3 className="text-xl text-gray-900 ">{ title }</h3>

        <div className="p-6 flex flex-row flex-wrap gap-6 w-full " id={title}>
            {
                posts.map((post, index) => (
                    <PostCard 
                      key={index}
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