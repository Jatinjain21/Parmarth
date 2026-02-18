import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AccessibilityProvider } from './contexts/AccessibilityContext.js';
import Home from './pages/Home';
import About from './pages/About';
import Jobs from './pages/Jobs';
import JobOpen from './pages/JobOpen';
import JobDetails from './pages/JobDetails';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import SwiggyJob from './pages/SwiggyJob';
import GoogleJob from './pages/GoogleJob';
import MicrosoftJob from './pages/MicrosoftJob';
import FigmaJob from './pages/FigmaJob';
import UberJob from './pages/UberJob';
import FlipkartJob from './pages/FlipkartJob';
import ChatBot from './components/ChatBot';
import AccessibilityPanel from './components/AccessibilityPanel';
// ...import other pages

function App() {
  return (
    <AccessibilityProvider>
      <Router>
        <AccessibilityPanel />
        <ChatBot />
        <Routes>
          <Route path="/" element={<SignIn />} />
          <Route path="/signUp" element={<SignUp />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/job" element={<Jobs />} />
          <Route path="/job-open" element={<JobOpen />} />
          <Route path="/job/:id" element={<JobDetails />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/swiggy-job" element={<SwiggyJob />} />
          <Route path="/google-job" element={<GoogleJob />} />
          <Route path="/microsoft-job" element={<MicrosoftJob />} />
          <Route path="/figma-job" element={<FigmaJob />} />
          <Route path="/uber-job" element={<UberJob />} />
          <Route path="/flipkart-job" element={<FlipkartJob />} />
          {/* Add more routes as needed */}
        </Routes>
      </Router>
    </AccessibilityProvider>
  );
}

export default App;