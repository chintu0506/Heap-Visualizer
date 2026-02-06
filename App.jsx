import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionSelector from './QuestionSelector';
import EnhancedHeapVisualizer from './EnhancedHeapVisualizer';
import HeapsTest from './HeapsTest';
import { trackEvent } from './api';

const App = () => {
  const [currentPage, setCurrentPage] = useState('selection'); // 'selection' | 'visualizer' | 'test'
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const handleQuestionSelect = (question) => {
    setSelectedQuestion(question);
    setCurrentPage('visualizer');
  };

  const handleBackToSelection = () => {
    setCurrentPage('selection');
    setSelectedQuestion(null);
  };

  const handleStartTest = () => {
    setCurrentPage('test');
  };

  useEffect(() => {
    trackEvent('page_view', { page: currentPage });
  }, [currentPage]);


  return (
    <div className="app-shell">
      <div className="ambient-orb orb-a" />
      <div className="ambient-orb orb-b" />
      <div className="ambient-orb orb-c" />
      <div className="noise-layer" />
      <div className="relative z-10 min-h-screen">
        <AnimatePresence mode="wait">
        {currentPage === 'selection' ? (
          <motion.div
            key="selection"
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <QuestionSelector 
              onSelectQuestion={handleQuestionSelect}
              onStartTest={handleStartTest}
            />
          </motion.div>
        ) : currentPage === 'visualizer' ? (
          <motion.div
            key="visualizer"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.5 }}
          >
            <EnhancedHeapVisualizer 
              question={selectedQuestion} 
              onBack={handleBackToSelection}
            />
          </motion.div>
        ) : (
          <motion.div
            key="test"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            transition={{ duration: 0.5 }}
          >
            <HeapsTest onBack={handleBackToSelection} />
          </motion.div>
        )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
