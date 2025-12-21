import { Link } from "react-router"


const Navbar = () => (
    <div className="flex flex-row gap-4 p-6 justify-between border">

        <h3 className="text-xl text-gray-700">username</h3>

        <div className="flex flex-row gap-6">
            <Link to='/'>Blog</Link>
            <Link to='/projects'>Projects</Link>
            <Link to='/about'>About</Link>
            <Link to='newsletter'>Newsletter</Link>
        </div>       
    </div>
)

export { Navbar };