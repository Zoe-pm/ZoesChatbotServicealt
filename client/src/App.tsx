
import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";

import Header from "./components/Header";
import Home from "./pages/Home";
import NotFound from "./pages/not-found";
import Datenschutz from "./components/Datenschutz";
import Imprint from "./components/Imprint";

// Create a client
const queryClient = new QueryClient();

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <div className="min-h-screen bg-white">
          {/* Skip link for accessibility */}
          <a 
            href="#main" 
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-white px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary z-50"
          >
            Zum Inhalt springen
          </a>
          
          <Header
            isMobileMenuOpen={isMobileMenuOpen}
            setIsMobileMenuOpen={setIsMobileMenuOpen}
          />
          
          <main id="main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/datenschutz" element={<Datenschutz />} />
              <Route path="/impressum" element={<Imprint />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Toaster />

          {/* Datenschutz Modal */}
          <div
            id="datenschutz-modal"
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 hidden"
            role="dialog"
            aria-labelledby="datenschutz-title"
            aria-modal="true"
          >
            <div className="bg-white rounded-lg max-w-4xl max-h-[80vh] overflow-y-auto p-6 m-4">
              <div className="flex justify-between items-center mb-4">
                <h2 id="datenschutz-title" className="text-2xl font-bold">Datenschutzerklärung</h2>
                <button
                  onClick={() => {
                    const modal = document.getElementById("datenschutz-modal");
                    if (modal) modal.style.display = "none";
                  }}
                  className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  aria-label="Modal schließen"
                >
                  ✕
                </button>
              </div>
              <Datenschutz />
            </div>
          </div>

          {/* Imprint Modal */}
          <div
            id="imprint-modal"
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 hidden"
            role="dialog"
            aria-labelledby="imprint-title"
            aria-modal="true"
          >
            <div className="bg-white rounded-lg max-w-4xl max-h-[80vh] overflow-y-auto p-6 m-4">
              <div className="flex justify-between items-center mb-4">
                <h2 id="imprint-title" className="text-2xl font-bold">Impressum</h2>
                <button
                  onClick={() => {
                    const modal = document.getElementById("imprint-modal");
                    if (modal) modal.style.display = "none";
                  }}
                  className="text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                  aria-label="Modal schließen"
                >
                  ✕
                </button>
              </div>
              <Imprint />
            </div>
          </div>
        </div>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
