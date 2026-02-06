import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

const normalize = (value) =>
  value
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^\w\+\-\(\)\/]/g, '');

const containsAll = (text, words) =>
  words.every((word) => text.toLowerCase().includes(word));

const HeapsTest = ({ onBack }) => {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const sections = useMemo(
    () => [
      {
        title: 'Section 1 — Basics (Theory + Logic)',
        color: 'from-lime-300 to-emerald-500',
        questions: [
          {
            id: 'q1',
            type: 'short',
            points: 2,
            prompt: 'What is the difference between Min Heap and Max Heap?',
            explanation:
              'Min-heap: the root is the smallest (each parent ≤ children). Max-heap: the root is the largest (each parent ≥ children).',
            check: (val) => {
              const text = val.toLowerCase();
              return (
                containsAll(text, ['min', 'root']) &&
                (text.includes('small') || text.includes('minimum')) &&
                containsAll(text, ['max', 'root']) &&
                (text.includes('large') || text.includes('maximum'))
              );
            }
          },
          {
            id: 'q2',
            type: 'multi-short',
            points: 3,
            prompt: 'In array representation, what are the formulas for left child, right child, and parent?',
            explanation:
              'Left child = 2i + 1, right child = 2i + 2, parent = floor((i - 1) / 2).',
            fields: [
              { key: 'left', label: 'Left child index' },
              { key: 'right', label: 'Right child index' },
              { key: 'parent', label: 'Parent index' }
            ],
            check: (vals) => {
              const left = normalize(vals.left || '');
              const right = normalize(vals.right || '');
              const parent = normalize(vals.parent || '');
              const leftOk = left === '2i+1' || left === '2*i+1' || left === '2(i)+1';
              const rightOk = right === '2i+2' || right === '2*i+2' || right === '2(i)+2';
              const parentOk =
                parent === '(i-1)/2' ||
                parent === 'floor((i-1)/2)' ||
                parent === 'floor((i-1)/2)' ||
                parent === '(i-1)//2' ||
                parent === '((i-1)/2)';
              return leftOk && rightOk && parentOk;
            }
          },
          {
            id: 'q3',
            type: 'multi-short',
            points: 3,
            prompt: 'What is the time complexity of heapify (single node), insert, and delete (pop)?',
            explanation:
              'Heapify (single node) is O(log n). Insert and delete (pop) are also O(log n).',
            fields: [
              { key: 'heapify', label: 'heapify()' },
              { key: 'insert', label: 'insert' },
              { key: 'delete', label: 'delete (pop)' }
            ],
            check: (vals) => {
              const heapify = normalize(vals.heapify || '');
              const insert = normalize(vals.insert || '');
              const del = normalize(vals.delete || '');
              const heapifyOk = heapify === 'o(logn)' || heapify === 'ologn';
              const insertOk = insert === 'o(logn)' || insert === 'ologn';
              const delOk = del === 'o(logn)' || del === 'ologn';
              return heapifyOk && insertOk && delOk;
            }
          },
          {
            id: 'q4',
            type: 'short',
            points: 2,
            prompt: 'Why is heap preferred over sorting for Top K problems?',
            explanation:
              'Heaps can keep only k elements, giving O(n log k) time instead of sorting all elements with O(n log n).',
            check: (val) => {
              const text = val.toLowerCase();
              return (
                text.includes('k') &&
                (text.includes('nlogk') || text.includes('logk') || text.includes('partial')) &&
                (text.includes('avoid') || text.includes('faster') || text.includes('not sort all'))
              );
            }
          },
          {
            id: 'q5',
            type: 'short',
            points: 2,
            prompt: 'Can we apply binary search on a heap? Why?',
            explanation:
              'No. A heap is not fully sorted; only parent-child order is guaranteed, so binary search does not apply.',
            check: (val) => {
              const text = val.toLowerCase();
              return (text.includes('no') || text.includes('not')) && text.includes('sorted');
            }
          }
        ]
      },
      {
        title: 'Section 2 — Dry Run Test',
        color: 'from-amber-300 to-orange-500',
        questions: [
          {
            id: 'q6',
            type: 'short',
            points: 2,
            prompt: 'Convert this array into Min Heap using heapify: [7, 2, 6, 3, 9, 1]. Write final heap array.',
            explanation: 'Final min-heap array: [1, 2, 6, 3, 9, 7].',
            check: (val) => normalize(val) === '1,2,6,3,9,7' || normalize(val) === '[1,2,6,3,9,7]'
          },
          {
            id: 'q7',
            type: 'short',
            points: 2,
            prompt: 'If we push elements into a Max Heap in order: 5, 1, 10, 3. What will be the final heap?',
            explanation: 'Final max-heap array: [10, 3, 5, 1].',
            check: (val) => normalize(val) === '10,3,5,1' || normalize(val) === '[10,3,5,1]'
          }
        ]
      },
      {
        title: 'Section 3 — Coding Problems (Easy)',
        color: 'from-orange-500 to-amber-500',
        questions: [
          {
            id: 'q8',
            type: 'manual',
            points: 4,
            prompt:
              'Q8. Kth Largest Element — Input: nums = [3,2,1,5,6,4], k = 2. Output: 5. Write code or explain approach.'
          },
          {
            id: 'q9',
            type: 'manual',
            points: 4,
            prompt: 'Q9. Last Stone Weight — Simulate smashing the two largest stones. Write code or steps.'
          },
          {
            id: 'q10',
            type: 'manual',
            points: 4,
            prompt: 'Q10. Top K Frequent Elements — Return k most frequent numbers. Write code or steps.'
          }
        ]
      },
      {
        title: 'Section 4 — Pattern Identification',
        color: 'from-cyan-500 to-indigo-500',
        questions: [
          {
            id: 'q11',
            type: 'mcq',
            points: 2,
            prompt: 'Find median from infinite stream → ?',
            options: ['Two Heaps', 'Top K Pattern', 'Merge K Pattern', 'Greedy + Heap'],
            correct: 'Two Heaps',
            explanation: 'Maintain two heaps (max-heap for lower half, min-heap for upper half) to get median quickly.'
          },
          {
            id: 'q12',
            type: 'mcq',
            points: 2,
            prompt: 'Merge 10 sorted linked lists → ?',
            options: ['Merge K Pattern', 'Top K Pattern', 'Two Heaps', 'Greedy + Heap'],
            correct: 'Merge K Pattern',
            explanation: 'Classic merge-k use case: push each list head into a min heap.'
          },
          {
            id: 'q13',
            type: 'mcq',
            points: 2,
            prompt: 'Find 5 closest points → ?',
            options: ['Top K Pattern', 'Two Heaps', 'Merge K Pattern', 'Greedy + Heap'],
            correct: 'Top K Pattern',
            explanation: 'Keep a max-heap of size k based on distance.'
          },
          {
            id: 'q14',
            type: 'mcq',
            points: 2,
            prompt: 'Continuously get smallest element → ?',
            options: ['Min Heap', 'Max Heap', 'Merge K Pattern', 'Two Heaps'],
            correct: 'Min Heap',
            explanation: 'A min heap gives O(1) access to the smallest element and O(log n) updates.'
          }
        ]
      },
      {
        title: 'Section 5 — Interview Level Coding',
        color: 'from-fuchsia-500 to-pink-500',
        questions: [
          {
            id: 'q15',
            type: 'manual',
            points: 6,
            prompt: 'Merge K Sorted Lists — Try full solution.'
          },
          {
            id: 'q16',
            type: 'manual',
            points: 6,
            prompt: 'Task Scheduler — Try full solution.'
          },
          {
            id: 'q17',
            type: 'manual',
            points: 6,
            prompt: 'Reorganize String — Try full solution.'
          },
          {
            id: 'q18',
            type: 'manual',
            points: 6,
            prompt: 'Connect Sticks Minimum Cost — Try full solution.'
          }
        ]
      },
      {
        title: 'Rapid Fire (Concept Check)',
        color: 'from-purple-500 to-pink-500',
        questions: [
          {
            id: 'q19',
            type: 'mcq',
            points: 1,
            prompt: 'Heap is a:',
            options: ['Sorted tree', 'Complete binary tree', 'Balanced BST', 'Graph'],
            correct: 'Complete binary tree',
            explanation: 'A heap is a complete binary tree with heap-order property.'
          },
          {
            id: 'q20',
            type: 'short',
            points: 1,
            prompt: 'Heap sort time complexity?',
            explanation: 'Heap sort runs in O(n log n) time.',
            check: (val) => {
              const text = normalize(val);
              return text === 'o(nlogn)' || text === 'onlogn';
            }
          },
          {
            id: 'q21',
            type: 'short',
            points: 1,
            prompt: 'Space complexity of heap sort?',
            explanation: 'In-place heap sort uses O(1) extra space.',
            check: (val) => {
              const text = normalize(val);
              return text === 'o(1)' || text === 'o(1)extra' || text === 'constant';
            }
          },
          {
            id: 'q22',
            type: 'mcq',
            points: 1,
            prompt: 'Can duplicate elements exist in heap?',
            options: ['Yes', 'No'],
            correct: 'Yes',
            explanation: 'Heaps allow duplicates; only ordering relative to parent/child is required.'
          }
        ]
      }
    ],
    []
  );

  const allQuestions = sections.flatMap((s) => s.questions);
  const totalPoints = allQuestions.reduce((sum, q) => sum + q.points, 0);

  const computeScore = (question) => {
    const value = answers[question.id];
    if (!value) return 0;

    if (question.type === 'manual') {
      return typeof value.selfScore === 'number' ? value.selfScore : 0;
    }

    if (question.type === 'mcq') {
      return value === question.correct ? question.points : 0;
    }

    if (question.type === 'multi-short') {
      return question.check(value) ? question.points : 0;
    }

    if (question.type === 'short') {
      return question.check(value) ? question.points : 0;
    }

    return 0;
  };

  const earnedPoints = allQuestions.reduce((sum, q) => sum + computeScore(q), 0);

  const isCompleted = (question) => {
    const value = answers[question.id];
    if (!value) return false;
    if (question.type === 'manual') return typeof value.selfScore === 'number';
    if (question.type === 'mcq') return Boolean(value);
    if (question.type === 'multi-short') {
      return question.fields.every((f) => (value[f.key] || '').trim().length > 0);
    }
    return (value || '').trim().length > 0;
  };

  const completedCount = allQuestions.filter((q) => isCompleted(q)).length;
  const progressPercent = Math.round((completedCount / allQuestions.length) * 100);

  const updateAnswer = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const getResultStatus = (question) => {
    const value = answers[question.id];
    if (!value) return { status: 'unanswered', text: 'Not answered' };

    if (question.type === 'manual') {
      return {
        status: 'manual',
        text:
          typeof value.selfScore === 'number'
            ? `Self-graded: ${value.selfScore} / ${question.points}`
            : 'Self-grade required'
      };
    }

    const isCorrect = computeScore(question) === question.points;
    return {
      status: isCorrect ? 'correct' : 'incorrect',
      text: isCorrect ? 'Correct' : 'Incorrect'
    };
  };

  const renderQuestion = (question) => {
    if (question.type === 'mcq') {
      return (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          {question.options.map((opt) => (
            <button
              key={opt}
              onClick={() => updateAnswer(question.id, opt)}
              className={`px-4 py-3 rounded-lg text-left border-2 transition-all duration-200 ${
                answers[question.id] === opt
                  ? 'border-blue-400 bg-blue-500/20 text-blue-200'
                  : 'border-cyan-400/30 bg-white/5 text-gray-200 hover:bg-white/10'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      );
    }

    if (question.type === 'multi-short') {
      const current = answers[question.id] || {};
      return (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          {question.fields.map((field) => (
            <div key={field.key}>
              <label className="block text-sm text-gray-300 mb-2">{field.label}</label>
              <input
                type="text"
                value={current[field.key] || ''}
                onChange={(e) =>
                  updateAnswer(question.id, { ...current, [field.key]: e.target.value })
                }
                className="w-full px-4 py-2 bg-white/5 border-2 border-cyan-400/30 rounded-lg text-white focus:border-cyan-300 focus:outline-none"
              />
            </div>
          ))}
        </div>
      );
    }

    if (question.type === 'manual') {
      const current = answers[question.id] || {};
      return (
        <div className="mt-4">
          <textarea
            value={current.text || ''}
            onChange={(e) => updateAnswer(question.id, { ...current, text: e.target.value })}
            className="w-full min-h-[140px] px-4 py-3 bg-white/5 border-2 border-cyan-400/30 rounded-lg text-white focus:border-cyan-300 focus:outline-none"
            placeholder="Write your solution or approach here..."
          />
          <div className="mt-3 flex items-center gap-3">
            <label className="text-sm text-gray-300">Self-grade:</label>
            <select
              value={typeof current.selfScore === 'number' ? current.selfScore : ''}
              onChange={(e) =>
                updateAnswer(question.id, { ...current, selfScore: Number(e.target.value) })
              }
              className="px-3 py-2 bg-white/5 border-2 border-cyan-400/30 rounded-lg text-white focus:border-cyan-300 focus:outline-none"
            >
              <option value="" disabled>
                Select score
              </option>
              {Array.from({ length: question.points + 1 }, (_, i) => (
                <option key={i} value={i}>
                  {i} / {question.points}
                </option>
              ))}
            </select>
          </div>
        </div>
      );
    }

    return (
      <div className="mt-4">
        <input
          type="text"
          value={answers[question.id] || ''}
          onChange={(e) => updateAnswer(question.id, e.target.value)}
          className="w-full px-4 py-3 bg-white/5 border-2 border-cyan-400/30 rounded-lg text-white focus:border-cyan-300 focus:outline-none"
          placeholder="Type your answer..."
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen text-white p-8 perspective-1200">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          <button
            onClick={onBack}
            className="mb-6 px-4 py-2 glass-panel rounded-lg
                     hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
          >
            <span>←</span> Back to Questions
          </button>

          <div className="glass-panel tilt-card card-lift rounded-2xl p-6">
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-300 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
              🧪 Heaps — Concept Completion Test
            </h1>
            <p className="text-gray-300 text-lg">
              Answer, self-grade the coding parts, and track your progress.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-8 glass-panel tilt-card card-lift rounded-2xl p-6"
        >
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="text-sm text-gray-300">Progress</div>
              <div className="text-2xl font-bold">
                {progressPercent}% completed
              </div>
              <div className="text-sm text-gray-400">
                {completedCount} / {allQuestions.length} questions
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-300">Score</div>
              <div className="text-2xl font-bold">
                {earnedPoints} / {totalPoints}
              </div>
            </div>
          </div>
          <div className="mt-4 bg-gray-700 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500"
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="mt-2 text-sm text-gray-400">
            Completion percentage: {progressPercent}%
          </div>
        </motion.div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSubmit}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 rounded-lg
                     font-semibold shadow-xl hover:shadow-cyan-400/70 transition-all duration-300 btn-glow icon-bounce"
          >
            Submit Test
          </button>
        </div>

        <div className="mt-10 space-y-8">
          {sections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 * idx }}
              whileHover={{ rotateX: 4, rotateY: -4, y: -6 }}
              className="glass-panel tilt-card card-lift rounded-2xl p-6"
            >
              <div
                className={`inline-block px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${section.color}`}
              >
                {section.title}
              </div>
              <div className="mt-6 space-y-6">
                {section.questions.map((q) => (
                  <div key={q.id} className="glass-panel rounded-xl p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="text-lg font-semibold text-white">{q.prompt}</div>
                      <div className="text-sm text-gray-300">+{q.points}</div>
                    </div>
                    {renderQuestion(q)}
                    <div className="mt-3 text-sm text-gray-400">
                      {isCompleted(q) ? 'Marked as answered' : 'Not answered yet'}
                    </div>
                    {submitted && (
                      <div className="mt-3">
                        <div
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                            getResultStatus(q).status === 'correct'
                              ? 'bg-lime-500/20 text-lime-200 border border-lime-400/40'
                              : getResultStatus(q).status === 'incorrect'
                              ? 'bg-rose-500/20 text-rose-200 border border-rose-400/40'
                              : getResultStatus(q).status === 'manual'
                              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                              : 'bg-gray-500/20 text-gray-200 border border-gray-400/40'
                          }`}
                        >
                          {getResultStatus(q).text}
                        </div>
                        {getResultStatus(q).status === 'incorrect' && q.explanation && (
                          <div className="mt-2 text-sm text-gray-200">
                            Explanation: {q.explanation}
                          </div>
                        )}
                        {getResultStatus(q).status === 'correct' && q.explanation && (
                          <div className="mt-2 text-sm text-gray-300">
                            Explanation: {q.explanation}
                          </div>
                        )}
                        {getResultStatus(q).status === 'manual' && (
                          <div className="mt-2 text-sm text-gray-300">
                            Review: Use heap patterns from the section and ensure complexity reasoning is clear.
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeapsTest;
