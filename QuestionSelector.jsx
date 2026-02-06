import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { apiGet, trackEvent } from './api';

const QuestionSelector = ({ onSelectQuestion, onStartTest }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [remoteProblems, setRemoteProblems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    apiGet('/problems/public')
      .then(({ problems }) => {
        if (!active) return;
        const normalized = (problems || []).map((problem) => ({
          id: problem.id,
          level: 5,
          title: problem.title,
          difficulty: problem.difficulty,
          description: problem.description,
          defaultInput: problem.default_input || problem.defaultInput || '',
          type: problem.type || 'min',
          tags: ['Custom', 'Community'],
          ...((problem.metadata || {}) || {})
        }));
        setRemoteProblems(normalized);
        setIsLoading(false);
      })
      .catch(() => {})
      .finally(() => setIsLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const handleSelect = (question) => {
    trackEvent('question_select', { id: question.id, title: question.title });
    onSelectQuestion(question);
  };

  const normalizeDifficulty = (value) => {
    const d = String(value || '').toLowerCase();
    if (d.startsWith('e')) return 'Easy';
    if (d.startsWith('m')) return 'Medium';
    if (d.startsWith('h')) return 'Hard';
    return 'Medium';
  };


  const heapQuestions = [
    // Level 1 — Heap Basics (Build + Operations)
    {
      id: 1,
      level: 1,
      title: "Kth Largest Element in an Array (LeetCode 215)",
      difficulty: "Medium",
      description: "Find the kth largest element using a min heap of size k.",
      defaultInput: "3, 2, 1, 5, 6, 4",
      type: "min",
      kValue: 2,
      tags: ["Level 1", "Heap Basics", "Top K", "Min Heap"]
    },
    {
      id: 2,
      level: 1,
      title: "Last Stone Weight (LeetCode 1046)",
      difficulty: "Easy",
      description: "Simulate smashing stones using a max heap.",
      defaultInput: "2, 7, 4, 1, 8, 1",
      type: "max",
      tags: ["Level 1", "Heap Basics", "Max Heap"]
    },
    {
      id: 3,
      level: 1,
      title: "Min Heap Implementation",
      difficulty: "Easy",
      description: "Insert, delete, and heapify manually in a min heap.",
      defaultInput: "10, 4, 15, 20, 0, 7",
      type: "min",
      tags: ["Level 1", "Heap Basics", "Heapify", "Implementation"]
    },
    {
      id: 4,
      level: 1,
      title: "Heap Sort",
      difficulty: "Medium",
      description: "Sort an array using heap sort (build max heap, then extract elements).",
      defaultInput: "12, 11, 13, 5, 6, 7",
      type: "max",
      tags: ["Level 1", "Heap Basics", "Sorting", "Max Heap"]
    },
    {
      id: 5,
      level: 1,
      title: "Top K Frequent Elements (LeetCode 347)",
      difficulty: "Medium",
      description: "Use a frequency map and a min heap to keep top k elements.",
      defaultInput: "1, 1, 1, 2, 2, 3",
      type: "min",
      kValue: 2,
      tags: ["Level 1", "Heap Basics", "Top K", "Min Heap"]
    },

    // Level 2 — Top K Pattern
    {
      id: 6,
      level: 2,
      title: "K Closest Points to Origin (LeetCode 973)",
      difficulty: "Medium",
      description: "Keep a max heap of size k by distance to origin.",
      defaultInput: "1, 3, -2, 2, 2, -2",
      type: "max",
      kValue: 2,
      tags: ["Level 2", "Top K Pattern", "Max Heap"]
    },
    {
      id: 7,
      level: 2,
      title: "Kth Smallest Element in a Sorted Matrix (LeetCode 378)",
      difficulty: "Medium",
      description: "Use a min heap to extract elements in sorted order.",
      defaultInput: "1, 5, 9, 10, 11, 13, 12, 13, 15",
      type: "min",
      kValue: 8,
      tags: ["Level 2", "Top K Pattern", "Min Heap"]
    },
    {
      id: 8,
      level: 2,
      title: "Find K Pairs with Smallest Sums (LeetCode 373)",
      difficulty: "Medium",
      description: "Generate next pairs using a min heap of sums.",
      defaultInput: "1, 7, 11, 2, 4, 6",
      type: "min",
      kValue: 3,
      tags: ["Level 2", "Top K Pattern", "Min Heap"]
    },
    {
      id: 9,
      level: 2,
      title: "K Closest Elements (LeetCode 658)",
      difficulty: "Medium",
      description: "Use a max heap to keep k closest elements to a target.",
      defaultInput: "1, 2, 3, 4, 5",
      type: "max",
      kValue: 4,
      targetValue: 3,
      tags: ["Level 2", "Top K Pattern", "Max Heap"]
    },
    {
      id: 10,
      level: 2,
      title: "Sort Characters by Frequency (LeetCode 451)",
      difficulty: "Medium",
      description: "Use a max heap of character frequencies.",
      defaultInput: "5, 1, 1, 2, 2, 2, 3",
      type: "max",
      tags: ["Level 2", "Top K Pattern", "Max Heap"]
    },

    // Level 3 — Two Heaps Pattern
    {
      id: 11,
      level: 3,
      title: "Find Median from Data Stream (LeetCode 295)",
      difficulty: "Hard",
      description: "Use two heaps to maintain the median dynamically.",
      defaultInput: "5, 15, 1, 3",
      type: "max",
      tags: ["Level 3", "Two Heaps", "Streaming"]
    },
    {
      id: 12,
      level: 3,
      title: "Sliding Window Median (LeetCode 480)",
      difficulty: "Hard",
      description: "Maintain two heaps while sliding a window.",
      defaultInput: "1, 3, -1, -3, 5, 3, 6, 7",
      type: "max",
      windowSize: 3,
      tags: ["Level 3", "Two Heaps", "Sliding Window"]
    },
    {
      id: 13,
      level: 3,
      title: "IPO (LeetCode 502)",
      difficulty: "Hard",
      description: "Use a min heap for capital and max heap for profits.",
      defaultInput: "1, 2, 3, 5, 6, 7",
      type: "max",
      ipoConfig: {
        k: 2,
        w: 0,
        profits: [1, 2, 3],
        capital: [0, 1, 1]
      },
      tags: ["Level 3", "Two Heaps", "Greedy"]
    },

    // Level 4 — Merge K Pattern
    {
      id: 14,
      level: 4,
      title: "Merge K Sorted Lists (LeetCode 23)",
      difficulty: "Hard",
      description: "Merge k lists by repeatedly extracting the smallest node.",
      defaultInput: "1, 4, 5, 1, 3, 4, 2, 6",
      type: "min",
      listGroups: [
        [1, 4, 5],
        [1, 3, 4],
        [2, 6]
      ],
      tags: ["Level 4", "Merge K", "Min Heap"]
    },
    {
      id: 15,
      level: 4,
      title: "Merge K Sorted Arrays",
      difficulty: "Medium",
      description: "Merge k arrays with a min heap.",
      defaultInput: "1, 4, 7, 2, 5, 8, 3, 6, 9",
      type: "min",
      arrayGroupSize: 3,
      tags: ["Level 4", "Merge K", "Min Heap"]
    },
    {
      id: 16,
      level: 4,
      title: "Smallest Range Covering Elements from K Lists (LeetCode 632)",
      difficulty: "Hard",
      description: "Use a min heap and track current maximum.",
      defaultInput: "4, 10, 15, 24, 26, 0, 9, 12, 20, 5, 18, 22, 30",
      type: "min",
      listGroups: [
        [4, 10, 15, 24, 26],
        [0, 9, 12, 20],
        [5, 18, 22, 30]
      ],
      tags: ["Level 4", "Merge K", "Min Heap"]
    },

    // Level 5 — Greedy + Heap
    {
      id: 17,
      level: 5,
      title: "Task Scheduler (LeetCode 621)",
      difficulty: "Medium",
      description: "Use a max heap to schedule tasks by remaining frequency.",
      defaultInput: "3, 3, 2, 2, 1, 1",
      type: "max",
      cooldown: 2,
      tags: ["Level 5", "Greedy + Heap", "Max Heap"]
    },
    {
      id: 18,
      level: 5,
      title: "Reorganize String (LeetCode 767)",
      difficulty: "Medium",
      description: "Use a max heap of frequencies to avoid adjacent repeats.",
      defaultInput: "3, 2, 2, 1",
      type: "max",
      tags: ["Level 5", "Greedy + Heap", "Max Heap"]
    },
    {
      id: 19,
      level: 5,
      title: "Furthest Building You Can Reach (LeetCode 1642)",
      difficulty: "Medium",
      description: "Use a min heap to allocate ladders to largest climbs.",
      defaultInput: "4, 2, 7, 6, 9, 14, 12",
      type: "min",
      tags: ["Level 5", "Greedy + Heap", "Min Heap"]
    },
    {
      id: 20,
      level: 5,
      title: "Minimum Cost to Connect Sticks (LeetCode 1167)",
      difficulty: "Medium",
      description: "Always combine the two smallest sticks using a min heap.",
      defaultInput: "2, 4, 3",
      type: "min",
      tags: ["Level 5", "Greedy + Heap", "Min Heap"]
    }
  ];

  const allQuestions = [...heapQuestions, ...remoteProblems].map((q) => ({
    ...q,
    difficulty: normalizeDifficulty(q.difficulty)
  }));

  const difficultyColors = {
    Easy: "from-lime-300 to-emerald-500",
    Medium: "from-amber-300 to-orange-500",
    Hard: "from-fuchsia-500 to-pink-500",
    Custom: "from-amber-300 to-orange-500"
  };

  const difficultyBorderColors = {
    Easy: "border-lime-400/70",
    Medium: "border-amber-400/70",
    Hard: "border-rose-500/70",
    Custom: "border-amber-400/70"
  };

  const filteredQuestions = allQuestions.filter(q =>
    q.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen text-white p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4">
            <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-300 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
              Heap Visualizer
            </h1>
            {isLoading && <div className="gradient-spinner" aria-label="Loading" />}
          </div>
          <p className="text-gray-300 text-xl">
            Master Heap Data Structures Through Interactive Visualization
          </p>
          <div className="mt-6 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartTest}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 via-teal-500 to-lime-500 rounded-lg
                       font-semibold shadow-xl hover:shadow-emerald-500/50 transition-all duration-300 btn-glow icon-bounce"
            >
              🧪 Take Heaps Concept Test
            </motion.button>
          </div>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="relative">
            <input
              type="text"
              placeholder="Search questions by title, description, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 glass-panel border-2 border-cyan-400/30 
                       rounded-2xl text-white placeholder-gray-400 focus:border-cyan-300 
                       focus:outline-none transition-all duration-300 text-lg"
            />
            <span className="absolute right-6 top-1/2 transform -translate-y-1/2 text-2xl">
              🔍
            </span>
          </div>
        </motion.div>

        {isLoading && (
          <div className="mb-8">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: '60%' }} />
            </div>
          </div>
        )}

        {/* Stats */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-12 perspective-1200"
        >
          {[
            { label: "Total Problems", value: allQuestions.length, icon: "📚", color: "from-cyan-500 to-indigo-500" },
            { label: "Easy", value: allQuestions.filter(q => q.difficulty === 'Easy').length, icon: "🟢", color: "from-lime-300 to-emerald-500" },
            { label: "Medium", value: allQuestions.filter(q => q.difficulty === 'Medium').length, icon: "🟡", color: "from-amber-300 to-orange-500" },
            { label: "Hard", value: allQuestions.filter(q => q.difficulty === 'Hard').length, icon: "🔴", color: "from-fuchsia-500 to-pink-500" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.04, y: -8, rotateX: 6, rotateY: -6 }}
              className={`tilt-card bg-gradient-to-br ${stat.color} p-6 rounded-2xl shadow-2xl`}
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Questions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 perspective-1200">
          {isLoading && Array.from({ length: 4 }).map((_, idx) => (
            <div key={`skeleton-${idx}`} className="tilt-card glass-panel rounded-2xl p-6 shadow-2xl card-lift">
              <div className="h-6 w-2/3 skeleton rounded-lg mb-4" />
              <div className="h-4 w-full skeleton rounded-lg mb-2" />
              <div className="h-4 w-5/6 skeleton rounded-lg mb-4" />
              <div className="flex gap-2 mb-4">
                <div className="h-6 w-16 skeleton rounded-full" />
                <div className="h-6 w-20 skeleton rounded-full" />
              </div>
              <div className="h-10 w-full skeleton rounded-lg" />
            </div>
          ))}

          {!isLoading && filteredQuestions.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.06 * index }}
              whileHover={{ scale: 1.03, y: -8, rotateX: 6, rotateY: -6 }}
              onClick={() => handleSelect(question)}
              className={`tilt-card glass-panel rounded-2xl p-6 cursor-pointer card-lift
                       border-2 ${difficultyBorderColors[question.difficulty]}
                       hover:bg-white/20 transition-all duration-300 shadow-2xl
                       hover:shadow-2xl group`}
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors">
                  {question.title}
                </h3>
                <span className={`px-4 py-1 rounded-full text-sm font-semibold
                              bg-gradient-to-r ${difficultyColors[question.difficulty]} text-white`}>
                  {question.difficulty}
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-4 leading-relaxed">
                {question.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {question.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-cyan-500/20 rounded-full text-xs font-medium
                             text-cyan-100 border border-cyan-300/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Default Input Preview */}
              {question.defaultInput && (
                <div className="bg-slate-950/60 rounded-lg p-3 border border-slate-700/70">
                  <span className="text-gray-400 text-sm">Sample Input: </span>
                  <span className="text-white font-mono">{question.defaultInput}</span>
                </div>
              )}

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 w-full py-3 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 
                         rounded-lg font-semibold text-white shadow-xl
                         hover:shadow-cyan-400/70 transition-all duration-300 btn-glow icon-bounce"
              >
                Start Visualizing →
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredQuestions.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-2xl text-gray-400">No questions found matching your search.</p>
          </motion.div>
        )}

        {/* Footer Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16 glass-panel rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold mb-4 text-cyan-100">✨ Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl mb-2">🎨</div>
              <h4 className="font-semibold text-lg mb-2">Beautiful Animations</h4>
              <p className="text-gray-400 text-sm">Smooth transitions and curved arrows for better understanding</p>
            </div>
            <div>
              <div className="text-3xl mb-2">⏯️</div>
              <h4 className="font-semibold text-lg mb-2">Step-by-Step Control</h4>
              <p className="text-gray-400 text-sm">Play, pause, and navigate through each heapify operation</p>
            </div>
            <div>
              <div className="text-3xl mb-2">🎯</div>
              <h4 className="font-semibold text-lg mb-2">Interactive Learning</h4>
              <p className="text-gray-400 text-sm">Modify values in real-time and see instant updates</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default QuestionSelector;
