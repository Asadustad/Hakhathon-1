import Sidebar from "../sidebar/sidebar.jsx";
import Navbar from "../Navbar/navbar.jsx";
import React, { useState } from 'react';

const Dashboard = () => {
            <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="max-w-md mx-auto p-4 bg-white rounded shadow flex space-x-2">
          <div className="max-w-xl mx-auto p-6 bg-white rounded shadow"></div>
        </div>
        </div>
        </div>
  const [idea, setIdea] = useState('');
  const [startupData, setStartupData] = useState(null);

  const handleChange = (e) => setIdea(e.target.value);

  const handleGenerate = () => {
    
    // For demo, static output for the example input
    if (idea.trim().toLowerCase() === "i want to build an app that connects students with mentors.") {
      setStartupData({
        name: "MentorMate",
        tagline: "Guidance Meets Growth.",
        pitch: "A platform connecting learners with mentors for personalized growth and support."
      });
    } else if (idea.trim() === "") {
      setStartupData(null);
      alert("Please enter your idea.");
    } else {
      setStartupData({
        name: "StartupX",
        tagline: "Innovate Your Future.",
        pitch: "An innovative platform designed to bring your ideas to life."
      });
    }
  };

return (
    <div className="flex min-h-screen bg-gray-100">
        <Sidebar />

        <div className="flex-1 flex flex-col">
            <Navbar />
git init

            {/* Main area: center the dashboard content while keeping Navbar & Sidebar fixed */}
            <div className="flex-1 flex items-start justify-center py-10 px-4">
                <div className="w-full max-w-xl p-6 bg-white rounded shadow">
                    <label className="block mb-2 font-semibold text-gray-700">
                        pitch-craft startup idea:
                    </label>
                    <textarea
                        value={idea}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Type your idea here..."
                        className="w-full mb-4 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                    />
                    <button
                        onClick={handleGenerate}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded transition disabled:opacity-50"
                        disabled={!idea.trim()}
                    >
                        Generate Startup Info
                    </button>

                    {startupData && (
                        <div className="mt-6 bg-gray-100 p-4 rounded">
                            <h3 className="text-xl font-bold mb-2">
                                Startup Name: <span className="text-blue-600">{startupData.name}</span>
                            </h3>
                            <p className="italic mb-2">Tagline: “{startupData.tagline}”</p>
                            <p><strong>Pitch:</strong> {startupData.pitch}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    </div>
);
};

export default Dashboard;

