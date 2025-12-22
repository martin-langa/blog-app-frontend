import { TagCard } from "./tag-card";

const TrendingCarousel = ({ trending }) => (
    <div className=" p-6  ">
        <h3 className=" text-xl  ">Trending topics</h3>
        <div className=" flex items-center gap-8 p-6 m-4 border">
            {
                trending.map(trend => (
                <TagCard key={trend.id} title={trend.title} />
                ))
            }
        </div>
    </div>
)

export { TrendingCarousel };

