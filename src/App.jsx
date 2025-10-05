import { Navbar } from "./components/Navbar";
import BookPage from "./pages/BookPage";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import { NotePage } from "./pages/NotePage";

function App() {
  return (
    <div className="bg-gray-100 overflow-x-hidden">
      <Router>
        <Navbar />

        <Routes>
          <Route path="/" element={<BookPage />} />
          <Route path="/notes" element={<NotePage />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
