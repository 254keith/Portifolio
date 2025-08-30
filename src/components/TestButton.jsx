import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TestButton = () => {
  const [count, setCount] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [testResults, setTestResults] = useState([]);

  const handleButtonClick = () => {
    console.log('Button clicked!');
    setCount(count + 1);
    setTestResults(prev => [...prev, `Button clicked ${count + 1} times!`]);
    alert(`Button clicked ${count + 1} times!`); // Added alert for immediate feedback
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setTestResults(prev => [...prev, `Form submitted: ${JSON.stringify(formData)}`]);
    alert(`Form submitted: ${JSON.stringify(formData)}`); // Added alert for immediate feedback
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const testScrollFunction = () => {
    const element = document.getElementById('test-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setTestResults(prev => [...prev, 'Scroll function executed!']);
      alert('Scroll function executed!'); // Added alert for immediate feedback
    }
  };

  const testWindowOpen = () => {
    window.open('https://google.com', '_blank');
    setTestResults(prev => [...prev, 'Window.open executed!']);
    alert('Window.open executed!'); // Added alert for immediate feedback
  };

  return (
    <div className="p-8 space-y-6 bg-gray-900 rounded-lg max-w-2xl mx-auto relative z-50" style={{ position: 'relative', zIndex: 9999 }}>
      <h2 className="text-2xl font-bold text-white">Button & Form Test Results</h2>
      
      {/* Test Regular Button */}
      <div>
        <h3 className="text-lg text-white mb-2">Regular Button Test:</h3>
        <button 
          onClick={handleButtonClick}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 cursor-pointer"
          style={{ position: 'relative', zIndex: 10000 }}
        >
          Regular Button (Count: {count})
        </button>
      </div>

      {/* Test Motion Button */}
      <div>
        <h3 className="text-lg text-white mb-2">Motion Button Test:</h3>
        <motion.button
          onClick={handleButtonClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 cursor-pointer"
          style={{ position: 'relative', zIndex: 10000 }}
        >
          Motion Button (Count: {count})
        </motion.button>
      </div>

      {/* Test Scroll Function */}
      <div>
        <h3 className="text-lg text-white mb-2">Scroll Function Test:</h3>
        <motion.button
          onClick={testScrollFunction}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 cursor-pointer"
          style={{ position: 'relative', zIndex: 10000 }}
        >
          Test Scroll Function
        </motion.button>
      </div>

      {/* Test Window Open */}
      <div>
        <h3 className="text-lg text-white mb-2">Window Open Test:</h3>
        <motion.button
          onClick={testWindowOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 cursor-pointer"
          style={{ position: 'relative', zIndex: 10000 }}
        >
          Test Window Open
        </motion.button>
      </div>

      {/* Test Form */}
      <div>
        <h3 className="text-lg text-white mb-2">Form Test:</h3>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label className="block text-white mb-1">Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-600 rounded"
            />
          </div>
          <div>
            <label className="block text-white mb-1">Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-3 py-2 bg-gray-800 text-white border border-gray-600 rounded"
            />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 cursor-pointer"
            style={{ position: 'relative', zIndex: 10000 }}
          >
            Submit Form
          </motion.button>
        </form>
      </div>

      {/* Test Results */}
      <div className="text-sm text-gray-400">
        <h3 className="text-lg text-white mb-2">Test Results:</h3>
        <div className="bg-gray-800 p-4 rounded max-h-40 overflow-y-auto">
          {testResults.length === 0 ? (
            <p>No tests run yet. Click buttons above to see results.</p>
          ) : (
            testResults.map((result, index) => (
              <p key={index} className="mb-1">✓ {result}</p>
            ))
          )}
        </div>
      </div>

      <div className="text-sm text-gray-400">
        <p>Check browser console for logs</p>
        <p>Current form data: {JSON.stringify(formData)}</p>
      </div>

      {/* Test target for scroll */}
      <div id="test-section" className="h-20 bg-red-500 flex items-center justify-center">
        <p className="text-white">Scroll Target</p>
      </div>
    </div>
  );
};

export default TestButton;
