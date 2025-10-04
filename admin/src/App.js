import { BrowserRouter } from "react-router-dom";
import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Admin from "./Pages/Admin";
import AdminChatbot from "./Components/AdminChatbot/AdminChatbot";

export const backend_url = 'http://localhost:4000';
export const currency = '₹';

function App() {
  return (
    <BrowserRouter>
      <div>
        <Navbar />
        <Admin />
        <Footer />
        <AdminChatbot />
      </div>
    </BrowserRouter>
  );
}

export default App;
