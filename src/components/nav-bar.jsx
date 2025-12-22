import { Link } from "react-router"

import { Link as ScrollLink } from "react-scroll";
import { Button } from "./button";


/* 
*         {<!-- <h3 className="text-xl text-gray-700">username</h3> --> }
*/
const Navbar = () => (
    <div className="flex flex-row gap-4 p-6 justify-between border">

        <Link to="/sign-in" className="px-6 p-3 max-w-[150px] border bg-gray-500 text-white font-semibold border-gray-400">Join us</Link>
        <div className="flex flex-row gap-6 items-center">
            <Link to='/'>Blog</Link>
            <Link to='/projects'>Projects</Link>
            <ScrollLink 
                className="hover:cursor-pointer" 
                activeClass="active" 
                to="about" 
                smooth={true} 
                spy={true} 
                duration="200" 
            >
                About
            </ScrollLink>
            <Link to='newsletter'>Newsletter</Link>
        </div>       
    </div>
)

export { Navbar };