import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React, { useRef } from 'react';
function toggleTheme() {
  document.documentElement.classList.toggle('dark');
}

function SmartSearchBar() {
  const inputRef = useRef(null);
  const fileRef = useRef(null);

  const submitSearch = () => {
    const query = inputRef.current.value;
    const file = fileRef.current.files[0];

    console.log("Search Query:", query);
    if (file) {
      console.log("Uploaded File:", file.name);
      // Optional: Read file content
      const reader = new FileReader();
      reader.onload = (e) => {
        console.log("File Content:", e.target.result);
      };
      reader.readAsText(file);
    }
  };

  const startVoiceSearch = () => {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-IN';
    recognition.start();
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      inputRef.current.value = transcript;
    };
    recognition.onerror = (event) => {
      console.error("Voice recognition error:", event.error);
    };
  };

  return (
    <div className="bg-white text-gray-800 dark:bg-gray-900 dark:text-white p-4 rounded shadow">
  <div className="flex items-center justify-center min-h-screen bg-black-800">

    <h1 className="text-5xl text-center text-gray-800 dark:text-white drop-shadow-md -mt-32
    ">
      Have any law related query?
    </h1>
  </div>
<div class="justify-center">
    <div class="absolute bottom-54 left-1/4 right-1/4">
      <div className="flex flex-col sm:flex-row items-center gap-3">
        {/* Text Input */}
        <input
          ref={inputRef}
          type="text"
          placeholder="Type your query..."
          className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        {/* File Upload */}
        <label className="cursor-pointer bg-gray-300 px-3 py-2 rounded hover:bg-gray-400s transition">
          📄
          <input ref={fileRef} type="file" className="hidden" />
        </label>


        {/* Search Button */}
        <button
          onClick={submitSearch}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
          >
          Search
        </button>
          </div>
        
        
      </div>
      </div>
    </div>
  );
}

export default SmartSearchBar;

