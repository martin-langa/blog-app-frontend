import { Routes, Route } from "react-router";

import { HomePage } from "./home-page";

const AppRoutes = () => (
    <Routes>
        <Route path="/" element={<HomePage />} />
    </Routes>
);

export { AppRoutes };