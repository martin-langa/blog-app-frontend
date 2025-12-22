import { Link } from "react-router";
import { Button } from "../components/button";
import { Input } from "../components/input";

const SignIn = () => (
    <div className="w-screen h-screen flex flex-col items-center justify-center bg-gray-200">
        <form className="flex flex-col justify-center bg-white px-[70px] py-12 gap-2">
            <h1 className="text-2xl mb-2">Sign-in</h1>
            <p>First name</p>
            <Input type="text" placeholder="your firstname" />
            <p>Last name</p>
            <Input type="text" placeholder="your lastname" />
            <p>Email</p>
            <Input type="your email" />
            <p>Password</p>
            <Input type="password" />
            <p>Confirm password</p>
            <Input type="confirm password" />
            <p className="pt-4">Already registered? <Link to="/sign-up" className="p-2 text-sm text-blue-800">Click here</Link></p>
            <Button title="Submit" />
        </form>
    </div>
);

export { SignIn };