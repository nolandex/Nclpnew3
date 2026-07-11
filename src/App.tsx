/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { ColorProvider } from "./contexts/ColorContext";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import Index from "./pages/Index";
import CourseDetail from "./pages/CourseDetail";
import MyCourses from "./pages/MyCourses";
import Profile from "./pages/Profile";
import { GatedLanding } from "./components/GatedLanding";

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ColorProvider>
          <Routes>
            <Route path="/" element={<GatedLanding><Home /></GatedLanding>} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/courses" element={<GatedLanding><Index /></GatedLanding>} />
            <Route path="/course/:id" element={<GatedLanding><CourseDetail /></GatedLanding>} />
            <Route path="/my-courses" element={<GatedLanding><MyCourses /></GatedLanding>} />
            <Route path="/profile" element={<GatedLanding><Profile /></GatedLanding>} />
          </Routes>
        </ColorProvider>
      </LanguageProvider>
    </BrowserRouter>
  );
}
