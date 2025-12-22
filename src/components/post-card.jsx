import { TagCard } from "./tag-card";

const PostCard = ({ image, username, timestamp, title, description, tags }) => (
    <div className="flex flex-col gap-2 p-8 border w-fit">
        <img src={image} />
        <p>{ username } - { timestamp }</p>
        <h3>{ title }</h3>
        <p>{ description }</p>

        <div className="flex flex-row gap-4 p-2 ">
            {
                tags.map((tag, index) => (
                    <TagCard key={index} title={tag} />
                ))
            }
        </div>
    </div>
);

export { PostCard };