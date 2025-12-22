import { Routes, Route } from "react-router";

import { HomePage } from "./home-page";
import { ErrorPage } from "./error-page";
import { SignIn } from "./sign-in-page";

const AppRoutes = () => (
    <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sign-in" element={<SignIn />} />
        
        <Route path="*" element={<ErrorPage />} />
    </Routes>
);

export { AppRoutes };