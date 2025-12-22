import { Link } from "react-router";
import { Button } from "../components/button";

const ErrorPage = () => (
    <div className="w-screen h-screen flex flex-col items-center justify-center gap-6">
        <h1 className="text-9xl ">404</h1>
        <p className="text-xl">We couldn't find the page you're looking for</p>
        <div className="flex items-center justify-center gap-4">
            <Link  className="px-6 py-2 border " to="/">Go back to homepage</Link>
            <button className="border px-6 py-2 " >Report</button>
        </div>
    </div>
)

export { ErrorPage };