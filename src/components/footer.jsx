import { TagCard } from "./tag-card";

const Footer = () => (
    <div className=" flex justify-around p-8 border ">
        <h4 className=" text-xl text-blue-950 ">2025 - LangaDev</h4>

        <div className="flex flex-row gap-4">
            <TagCard title="Instagram" />
            <TagCard title="Facebook" />
            <TagCard title="Email" />
        </div>
    </div>
)

export { Footer };