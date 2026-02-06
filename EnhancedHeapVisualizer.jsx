import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const EnhancedHeapVisualizer = ({ question, onBack }) => {
  const [inputArray, setInputArray] = useState(question.defaultInput || '');
  const [heap, setHeap] = useState([]);
  const [steps, setSteps] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highlightedNodes, setHighlightedNodes] = useState([]);
  const [swappingNodes, setSwappingNodes] = useState([]);
  const [editingNode, setEditingNode] = useState(null);
  const [editValue, setEditValue] = useState('');
  const svgRef = useRef(null);
  const [nodePositions, setNodePositions] = useState({});

  const isMaxHeap = question.type === 'max';

  const parseInputArray = () =>
    inputArray
      .split(',')
      .map((num) => parseInt(num.trim(), 10))
      .filter((n) => !isNaN(n));

  const formatArray = (arr) => `[${arr.join(', ')}]`;

  const computeOutput = () => {
    const arr = parseInputArray();
    const finalHeap = steps.length > 0 ? steps[steps.length - 1].heap.map((n) => n.value) : [];
    const id = question.id;

    const output = {
      label: 'Output',
      value: '',
      valueType: 'text',
      highlight: true,
      note: ''
    };

    if (arr.length === 0) {
      output.value = 'Enter valid input to compute output.';
      output.highlight = false;
      return output;
    }

    if (id === 1) {
      const sorted = [...arr].sort((a, b) => b - a);
      output.label = 'Kth Largest Element';
      output.value = sorted[question.kValue - 1]?.toString() || 'N/A';
      output.valueType = 'scalar';
      return output;
    }

    if (id === 2) {
      const stones = [...arr];
      while (stones.length > 1) {
        stones.sort((a, b) => b - a);
        const y = stones.shift();
        const x = stones.shift();
        if (y !== x) stones.push(y - x);
      }
      output.label = 'Last Stone Weight';
      output.value = (stones[0] || 0).toString();
      output.valueType = 'scalar';
      return output;
    }

    if (id === 3) {
      output.label = 'Final Min Heap';
      output.value = formatArray(finalHeap);
      output.valueType = 'array';
      return output;
    }

    if (id === 4) {
      const sorted = [...arr].sort((a, b) => a - b);
      output.label = 'Heap Sort Output';
      output.value = formatArray(sorted);
      output.valueType = 'array';
      return output;
    }

    if (id === 5) {
      const freq = new Map();
      arr.forEach((n) => freq.set(n, (freq.get(n) || 0) + 1));
      const top = [...freq.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, question.kValue || 1)
        .map((entry) => entry[0]);
      output.label = 'Top K Frequent';
      output.value = formatArray(top);
      output.valueType = 'array';
      return output;
    }

    if (id === 6) {
      const pairs = [];
      for (let i = 0; i + 1 < arr.length; i += 2) {
        pairs.push([arr[i], arr[i + 1]]);
      }
      const k = question.kValue || 1;
      const sorted = [...pairs].sort(
        (a, b) => a[0] * a[0] + a[1] * a[1] - (b[0] * b[0] + b[1] * b[1])
      );
      const result = sorted.slice(0, k).map((p) => `(${p[0]}, ${p[1]})`);
      output.label = 'K Closest Points';
      output.value = result.join(', ');
      output.valueType = 'text';
      return output;
    }

    if (id === 7) {
      const n = Math.round(Math.sqrt(arr.length));
      const sorted = [...arr].sort((a, b) => a - b);
      const k = question.kValue || 1;
      output.label = 'Kth Smallest Element';
      output.value = (sorted[k - 1] ?? 'N/A').toString();
      output.valueType = 'scalar';
      if (n * n !== arr.length) {
        output.note = 'Interpreted input as a flat matrix and sorted.';
      }
      return output;
    }

    if (id === 8) {
      const mid = Math.floor(arr.length / 2);
      const nums1 = arr.slice(0, mid);
      const nums2 = arr.slice(mid);
      const k = question.kValue || 1;
      const pairs = [];
      nums1.forEach((a) => nums2.forEach((b) => pairs.push([a, b, a + b])));
      pairs.sort((a, b) => a[2] - b[2]);
      const result = pairs.slice(0, k).map((p) => `(${p[0]}, ${p[1]})`);
      output.label = 'K Smallest Pairs';
      output.value = result.join(', ');
      output.valueType = 'text';
      return output;
    }

    if (id === 9) {
      const target = question.targetValue ?? 0;
      const k = question.kValue || 1;
      const sorted = [...arr]
        .sort((a, b) => {
          const diff = Math.abs(a - target) - Math.abs(b - target);
          return diff !== 0 ? diff : a - b;
        })
        .slice(0, k)
        .sort((a, b) => a - b);
      output.label = `K Closest Elements (x = ${target})`;
      output.value = formatArray(sorted);
      output.valueType = 'array';
      return output;
    }

    if (id === 10) {
      const freq = new Map();
      arr.forEach((n) => freq.set(n, (freq.get(n) || 0) + 1));
      const sorted = [...freq.entries()].sort((a, b) => b[1] - a[1]);
      const result = [];
      sorted.forEach(([value, count]) => {
        for (let i = 0; i < count; i += 1) result.push(value);
      });
      output.label = 'Sorted by Frequency';
      output.value = formatArray(result);
      output.valueType = 'array';
      return output;
    }

    if (id === 11) {
      const sorted = [...arr].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      const median =
        sorted.length % 2 === 0
          ? (sorted[mid - 1] + sorted[mid]) / 2
          : sorted[mid];
      output.label = 'Median';
      output.value = median.toString();
      output.valueType = 'scalar';
      return output;
    }

    if (id === 12) {
      const w = question.windowSize || 3;
      const medians = [];
      for (let i = 0; i + w <= arr.length; i += 1) {
        const window = arr.slice(i, i + w).sort((a, b) => a - b);
        const mid = Math.floor(w / 2);
        const median = w % 2 === 0 ? (window[mid - 1] + window[mid]) / 2 : window[mid];
        medians.push(median);
      }
      output.label = `Sliding Window Medians (k = ${w})`;
      output.value = formatArray(medians);
      output.valueType = 'array';
      return output;
    }

    if (id === 13) {
      const cfg = question.ipoConfig;
      if (!cfg) {
        output.value = 'Provide IPO config to compute output.';
        output.highlight = false;
        return output;
      }
      let w = cfg.w;
      const projects = cfg.profits.map((profit, idx) => ({
        profit,
        capital: cfg.capital[idx]
      }));
      let k = cfg.k;
      const available = [];
      const remaining = [...projects].sort((a, b) => a.capital - b.capital);
      while (k > 0) {
        while (remaining.length > 0 && remaining[0].capital <= w) {
          available.push(remaining.shift());
        }
        if (available.length === 0) break;
        available.sort((a, b) => b.profit - a.profit);
        const best = available.shift();
        w += best.profit;
        k -= 1;
      }
      output.label = 'Max Capital After IPO';
      output.value = w.toString();
      output.valueType = 'scalar';
      output.note = 'Computed from built-in IPO sample data.';
      return output;
    }

    if (id === 14) {
      const lists = question.listGroups || [];
      const merged = lists.flat().sort((a, b) => a - b);
      output.label = 'Merged K Lists';
      output.value = formatArray(merged);
      output.valueType = 'array';
      output.note = 'Computed from built-in list groups.';
      return output;
    }

    if (id === 15) {
      const size = question.arrayGroupSize || 3;
      const groups = [];
      for (let i = 0; i < arr.length; i += size) {
        groups.push(arr.slice(i, i + size));
      }
      const merged = groups.flat().sort((a, b) => a - b);
      output.label = 'Merged K Arrays';
      output.value = formatArray(merged);
      output.valueType = 'array';
      return output;
    }

    if (id === 16) {
      const lists = question.listGroups || [];
      if (lists.length === 0) {
        output.value = 'Provide list groups to compute range.';
        output.highlight = false;
        return output;
      }
      const merged = [];
      lists.forEach((list, listIdx) => {
        list.forEach((val, idx) => merged.push({ val, listIdx, idx }));
      });
      merged.sort((a, b) => a.val - b.val);
      const count = new Array(lists.length).fill(0);
      let have = 0;
      let left = 0;
      let best = [merged[0].val, merged[merged.length - 1].val];
      for (let right = 0; right < merged.length; right += 1) {
        const r = merged[right];
        if (count[r.listIdx] === 0) have += 1;
        count[r.listIdx] += 1;
        while (have === lists.length && left <= right) {
          const range = [merged[left].val, merged[right].val];
          if (range[1] - range[0] < best[1] - best[0]) best = range;
          count[merged[left].listIdx] -= 1;
          if (count[merged[left].listIdx] === 0) have -= 1;
          left += 1;
        }
      }
      output.label = 'Smallest Range';
      output.value = formatArray(best);
      output.valueType = 'array';
      output.note = 'Computed from built-in list groups.';
      return output;
    }

    if (id === 17) {
      const cooldown = question.cooldown ?? 2;
      const freq = [...arr].sort((a, b) => b - a);
      const maxFreq = freq[0] || 0;
      const maxCount = freq.filter((f) => f === maxFreq).length;
      const intervals = Math.max(arr.length, (maxFreq - 1) * (cooldown + 1) + maxCount);
      output.label = `Least Intervals (n = ${cooldown})`;
      output.value = intervals.toString();
      output.valueType = 'scalar';
      return output;
    }

    if (id === 18) {
      const letters = 'abcdefghijklmnopqrstuvwxyz';
      const counts = arr.map((count, idx) => ({
        char: letters[idx] || `t${idx + 1}`,
        count
      }));
      let result = '';
      let pool = counts.filter((c) => c.count > 0);
      while (pool.length > 1) {
        pool.sort((a, b) => b.count - a.count);
        const first = pool.shift();
        const second = pool.shift();
        result += first.char + second.char;
        first.count -= 1;
        second.count -= 1;
        if (first.count > 0) pool.push(first);
        if (second.count > 0) pool.push(second);
      }
      if (pool.length === 1) {
        if (pool[0].count > 1) {
          output.label = 'Reorganize String';
          output.value = 'Not possible';
          output.valueType = 'text';
          return output;
        }
        result += pool[0].char;
      }
      output.label = 'Reorganized String';
      output.value = result || 'Not possible';
      output.valueType = 'text';
      return output;
    }

    if (id === 19) {
      const sticks = [...arr];
      let cost = 0;
      while (sticks.length > 1) {
        sticks.sort((a, b) => a - b);
        const a = sticks.shift();
        const b = sticks.shift();
        const sum = a + b;
        cost += sum;
        sticks.push(sum);
      }
      output.label = 'Minimum Cost';
      output.value = cost.toString();
      output.valueType = 'scalar';
      return output;
    }

    output.label = 'Final Heap';
    output.value = formatArray(finalHeap);
    output.valueType = 'array';
    return output;
  };

  // Build heap (min or max based on question type)
  const cloneHeap = (arr) => arr.map((node) => ({ ...node }));

  const buildHeap = (values) => {
    let idCounter = 0;
    const heapArray = values.map((value) => ({ id: `n${idCounter++}`, value }));
    const allSteps = [];
    
    allSteps.push({
      heap: cloneHeap(heapArray),
      description: `Initial array: [${heapArray.map((n) => n.value).join(', ')}]`,
      highlighted: [],
      swapping: []
    });

    const n = heapArray.length;
    
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      heapifyWithSteps(heapArray, n, i, allSteps);
    }

    allSteps.push({
      heap: cloneHeap(heapArray),
      description: `${isMaxHeap ? 'Max' : 'Min'} Heap construction complete! 🎉`,
      highlighted: [],
      swapping: []
    });

    return { finalHeap: heapArray, steps: allSteps };
  };

  const heapifyWithSteps = (arr, n, i, steps) => {
    let target = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    steps.push({
      heap: cloneHeap(arr),
      description: `Heapifying at index ${i} (value: ${arr[i].value})`,
      highlighted: [i],
      swapping: []
    });

    if (left < n) {
      steps.push({
        heap: cloneHeap(arr),
        description: `Comparing ${arr[i].value} with left child ${arr[left].value}`,
        highlighted: [i, left],
        swapping: []
      });

      if (isMaxHeap) {
        if (arr[left].value > arr[target].value) target = left;
      } else {
        if (arr[left].value < arr[target].value) target = left;
      }
    }

    if (right < n) {
      steps.push({
        heap: cloneHeap(arr),
        description: `Comparing with right child ${arr[right].value}`,
        highlighted: [i, right, target],
        swapping: []
      });

      if (isMaxHeap) {
        if (arr[right].value > arr[target].value) target = right;
      } else {
        if (arr[right].value < arr[target].value) target = right;
      }
    }

    if (target !== i) {
      const parentValue = arr[i].value;
      const childValue = arr[target].value;
      const explanation = isMaxHeap
        ? `Heap property violated: parent ${parentValue} < child ${childValue} (max-heap).`
        : `Heap property violated: parent ${parentValue} > child ${childValue} (min-heap).`;

      [arr[i], arr[target]] = [arr[target], arr[i]];

      steps.push({
        heap: cloneHeap(arr),
        description: `Swapping ${parentValue} ↔ ${childValue}`,
        explanation,
        highlighted: [],
        swapping: [i, target]
      });

      steps.push({
        heap: cloneHeap(arr),
        description: `Swapped! Now checking subtree at index ${target}`,
        highlighted: [i, target],
        swapping: []
      });

      heapifyWithSteps(arr, n, target, steps);
    }
  };

  const handleBuildHeap = () => {
    try {
      const arr = inputArray.split(',').map(num => parseInt(num.trim())).filter(n => !isNaN(n));
      if (arr.length === 0) {
        alert('Please enter valid numbers');
        return;
      }
      
      const { finalHeap, steps: heapSteps } = buildHeap(arr);
      setHeap(finalHeap);
      setSteps(heapSteps);
      setCurrentStep(0);
      setIsPlaying(false);
    } catch (error) {
      alert('Please enter valid comma-separated numbers');
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const resetVisualization = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleNodeEdit = (index, value) => {
    setEditingNode(index);
    setEditValue(value.toString());
  };

  const saveNodeEdit = () => {
    if (editingNode !== null && editValue.trim() !== '') {
      const newValue = parseInt(editValue);
      if (!isNaN(newValue)) {
        const newValues = steps[currentStep].heap.map((node) => node.value);
        newValues[editingNode] = newValue;

        // Rebuild heap with new values
        const { steps: newSteps } = buildHeap(newValues);
        setSteps(newSteps);
        setCurrentStep(0);
      }
    }
    setEditingNode(null);
    setEditValue('');
  };

  useEffect(() => {
    if (steps.length > 0) {
      const step = steps[currentStep];
      setHighlightedNodes(step.highlighted);
      setSwappingNodes(step.swapping);
    }
  }, [currentStep, steps]);

  useEffect(() => {
    let interval;
    if (isPlaying && currentStep < steps.length - 1) {
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1200);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, steps.length]);

  // Calculate node positions for curved arrows
  const calculateNodePosition = (index, totalNodes) => {
    const level = Math.floor(Math.log2(index + 1));
    const maxLevel = Math.floor(Math.log2(totalNodes));
    const nodesInLevel = Math.pow(2, level);
    const positionInLevel = index - (Math.pow(2, level) - 1);
    
    const horizontalSpacing = 800 / Math.pow(2, level);
    const x = (positionInLevel + 0.5) * horizontalSpacing;
    const y = level * 120 + 80;
    
    return { x, y };
  };

  // SVG curved arrow component
  const CurvedArrow = ({ fromIndex, toIndex, totalNodes, isHighlighted }) => {
    const from = calculateNodePosition(fromIndex, totalNodes);
    const to = calculateNodePosition(toIndex, totalNodes);
    
    // Calculate control point for bezier curve
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;
    const controlX = midX;
    const controlY = midY - Math.abs(to.x - from.x) * 0.3;
    
    const path = `M ${from.x} ${from.y + 28} Q ${controlX} ${controlY} ${to.x} ${to.y - 28}`;
    
    return (
      <g>
        <motion.path
          d={path}
          fill="none"
          stroke={isHighlighted ? "#ff5bd1" : "#22f2ff"}
          strokeWidth={isHighlighted ? "3" : "2"}
          strokeOpacity={isHighlighted ? "1" : "0.4"}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6 }}
        />
        {/* Arrow head */}
        <motion.circle
          cx={to.x}
          cy={to.y - 28}
          r="4"
          fill={isHighlighted ? "#ff5bd1" : "#22f2ff"}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.35 }}
        />
      </g>
    );
  };

  const TreeNode = ({ value, nodeId, index, totalNodes, prevHeap }) => {
    const isHighlighted = highlightedNodes.includes(index);
    const isSwapping = swappingNodes.includes(index);
    const isEditing = editingNode === index;
    const position = calculateNodePosition(index, totalNodes);
    const prevIndex = prevHeap ? prevHeap.findIndex((n) => n.id === nodeId) : -1;
    const prevPosition = prevIndex >= 0 ? calculateNodePosition(prevIndex, totalNodes) : position;
    const isSwappingNode = swappingNodes.includes(index) || (prevIndex >= 0 && swappingNodes.includes(prevIndex));
    const midX = (prevPosition.x + position.x) / 2;
    const midY = (prevPosition.y + position.y) / 2;
    const dx = position.x - prevPosition.x;
    const dy = position.y - prevPosition.y;
    const dist = Math.max(Math.hypot(dx, dy), 1);
    const curve = 0.35 * dist;
    const nx = -dy / dist;
    const ny = dx / dist;
    const arcX = midX + nx * curve;
    const arcY = midY + ny * curve;
    
    return (
      <motion.g
        initial={false}
        animate={
          isSwappingNode
            ? {
                translateX: [prevPosition.x, arcX, position.x],
                translateY: [prevPosition.y, arcY, position.y]
              }
            : { translateX: position.x, translateY: position.y }
        }
        transition={
          isSwappingNode
            ? { duration: 0.7, ease: 'easeInOut' }
            : { type: 'spring', stiffness: 200, damping: 22 }
        }
      >
        <motion.circle
          r="28"
          fill={isSwapping ? "#22f2ff" : isHighlighted ? "#ff5bd1" : "url(#nodeGradient)"}
          stroke={isSwapping ? "#0fd4ff" : isHighlighted ? "#ff3ec6" : "#6366f1"}
          strokeWidth="3"
          initial={{ scale: 0 }}
          animate={{
            scale: isSwapping ? [1, 1.18, 1] : 1,
            y: isSwapping ? [-2, -10, -2] : 0,
            rotate: isSwapping ? [0, 8, -8, 0] : 0
          }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="cursor-pointer"
          onDoubleClick={() => handleNodeEdit(index, value)}
        />
        
        {isEditing ? (
          <foreignObject x="-25" y="-15" width="50" height="30">
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={saveNodeEdit}
              onKeyPress={(e) => e.key === 'Enter' && saveNodeEdit()}
              autoFocus
              className="w-full h-full text-center bg-transparent text-white font-bold text-lg outline-none"
            />
          </foreignObject>
        ) : (
          <text
            y="7"
            textAnchor="middle"
            fill="white"
            fontSize="18"
            fontWeight="bold"
            className="select-none"
          >
            {value}
          </text>
        )}
        
        <text
          y="50"
          textAnchor="middle"
          fill="#9ca3af"
          fontSize="12"
        >
          [{index}]
        </text>
      </motion.g>
    );
  };

  const renderTree = () => {
    if (steps.length === 0 || !steps[currentStep]) return null;
    
    const currentHeap = steps[currentStep].heap;
    if (currentHeap.length === 0) return null;

    const totalNodes = currentHeap.length;
    const maxLevel = Math.floor(Math.log2(totalNodes));
    const svgHeight = maxLevel * 120 + 180;

    return (
      <svg ref={svgRef} width="800" height={svgHeight} className="mx-auto">
        <defs>
          <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#14b8a6" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>
        </defs>
        
        {/* Draw arrows first (behind nodes) */}
        {currentHeap.map((_, index) => {
          const leftChild = 2 * index + 1;
          const rightChild = 2 * index + 2;
          return (
            <React.Fragment key={`arrows-${index}`}>
              {leftChild < totalNodes && (
                <CurvedArrow
                  fromIndex={index}
                  toIndex={leftChild}
                  totalNodes={totalNodes}
                  isHighlighted={highlightedNodes.includes(index) && highlightedNodes.includes(leftChild)}
                />
              )}
              {rightChild < totalNodes && (
                <CurvedArrow
                  fromIndex={index}
                  toIndex={rightChild}
                  totalNodes={totalNodes}
                  isHighlighted={highlightedNodes.includes(index) && highlightedNodes.includes(rightChild)}
                />
              )}
            </React.Fragment>
          );
        })}
        
        {/* Draw nodes on top */}
        {currentHeap.map((node, index) => (
          <TreeNode
            key={node.id}
            value={node.value}
            nodeId={node.id}
            index={index}
            totalNodes={totalNodes}
            prevHeap={steps[currentStep - 1]?.heap || currentHeap}
          />
        ))}
      </svg>
    );
  };

  return (
    <div className="min-h-screen text-white p-8 perspective-1200">
      <div className="max-w-7xl mx-auto">
        {/* Header with Back Button */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <button
            onClick={onBack}
            className="mb-4 px-4 py-2 glass-panel rounded-lg
                     hover:bg-white/20 transition-all duration-300 flex items-center gap-2"
          >
            <span>←</span> Back to Questions
          </button>
          
          <div className="glass-panel rounded-2xl p-6">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">
                  {question.title}
                </h1>
                <p className="text-gray-300 text-lg">{question.description}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-semibold
                            ${question.difficulty === 'Easy' ? 'bg-emerald-500' : 
                              question.difficulty === 'Medium' ? 'bg-amber-500' : 
                              question.difficulty === 'Hard' ? 'bg-rose-500' : 'bg-cyan-500'}`}>
                {question.difficulty}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ rotateX: 5, rotateY: -5, y: -6 }}
          className="glass-panel tilt-card card-lift rounded-2xl p-6 mb-8 shadow-2xl"
        >
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-semibold mb-2 text-cyan-100">
                Enter Array (comma-separated numbers)
              </label>
              <input
                type="text"
                value={inputArray}
                onChange={(e) => setInputArray(e.target.value)}
                className="w-full px-4 py-3 bg-white/5 border-2 border-cyan-400/30 rounded-lg 
                         text-white placeholder-gray-400 focus:border-cyan-300 focus:outline-none
                         transition-all duration-300"
                placeholder="e.g., 12, 11, 13, 5, 6, 7"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBuildHeap}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 rounded-lg
                       font-semibold shadow-xl hover:shadow-cyan-400/70 transition-all duration-300 btn-glow icon-bounce"
            >
              Build {isMaxHeap ? 'Max' : 'Min'} Heap
            </motion.button>
          </div>
        </motion.div>

        {/* Visualization Area */}
        {steps.length > 0 && (
          <>
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileHover={{ rotateX: 4, rotateY: -4, y: -6 }}
              className="glass-panel tilt-card card-lift rounded-2xl p-8 mb-8 shadow-2xl"
            >
              {/* Step Description */}
              <div className="mb-6 text-center">
                <div className="inline-block bg-fuchsia-500/15 border-2 border-fuchsia-300/50 rounded-lg px-6 py-3">
                  <p className="text-lg font-semibold text-cyan-100">
                    Step {currentStep + 1} of {steps.length}
                  </p>
                  <p className="text-white mt-1">
                    {steps[currentStep]?.description}
                  </p>
                  {steps[currentStep]?.explanation && (
                    <div className="mt-3 text-sm text-cyan-100 bg-cyan-500/10 border border-cyan-300/30 rounded-lg px-4 py-2">
                      Why: {steps[currentStep].explanation}
                    </div>
                  )}
                </div>
              </div>

              {/* Tree Visualization with Curved Arrows */}
              <div className="overflow-x-auto">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {renderTree()}
                </motion.div>
              </div>

              {/* Array Representation */}
              <div className="mt-8 flex justify-center gap-2 flex-wrap">
                {steps[currentStep]?.heap.map((node, idx) => (
                  <motion.div
                    key={node.id}
                    initial={{ scale: 0 }}
                    onDoubleClick={() => handleNodeEdit(idx, node.value)}
                    animate={{
                      scale: swappingNodes.includes(idx) ? [1, 1.15, 1] : 1,
                      rotate: swappingNodes.includes(idx) ? [0, 6, -6, 0] : 0,
                      y: swappingNodes.includes(idx) ? [-1, -6, -1] : 0
                    }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className={`
                      w-14 h-14 rounded-lg flex items-center justify-center font-bold
                      cursor-pointer transition-all duration-200
                      ${swappingNodes.includes(idx) ? 'bg-cyan-300 text-gray-900 scale-110 ring-4 ring-cyan-200' :
                        highlightedNodes.includes(idx) ? 'bg-fuchsia-500 text-white ring-4 ring-fuchsia-200' :
                        'bg-indigo-500/30 text-white hover:bg-indigo-500/45'}
                    `}
                  >
                    {node.value}
                  </motion.div>
                ))}
              </div>

              <p className="text-center text-gray-400 text-sm mt-4">
                💡 Double-click any node to edit its value
              </p>
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
              className="glass-panel tilt-card card-lift rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex justify-center gap-4 flex-wrap">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetVisualization}
                  className="px-6 py-3 bg-gray-600 rounded-lg font-semibold
                           hover:bg-gray-500 transition-all duration-300 shadow-xl"
                >
                  ⏮ Reset
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="px-6 py-3 bg-cyan-600 rounded-lg font-semibold
                           hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed
                           transition-all duration-300 shadow-xl"
                >
                  ◀ Previous
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg
                           font-semibold shadow-xl hover:shadow-green-500/50 transition-all duration-300"
                >
                  {isPlaying ? '⏸ Pause' : '▶ Play'}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextStep}
                  disabled={currentStep === steps.length - 1}
                  className="px-6 py-3 bg-cyan-600 rounded-lg font-semibold
                           hover:bg-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed
                           transition-all duration-300 shadow-xl"
                >
                  Next ▶
                </motion.button>
              </div>

              {/* Progress Bar */}
              <div className="mt-6">
                <div className="bg-gray-700 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                    className="h-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500"
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileHover={{ rotateX: 4, rotateY: -4, y: -4 }}
              className="mt-8 glass-panel tilt-card card-lift rounded-2xl p-6 shadow-2xl"
            >
              {(() => {
                const output = computeOutput();
                return (
                  <>
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-2xl font-bold text-cyan-100">
                        {output.label}
                      </h3>
                      {output.note && (
                        <span className="text-sm text-gray-400">{output.note}</span>
                      )}
                    </div>
                    <div className="mt-4">
                      {output.valueType === 'array' ? (
                        <div className="flex flex-wrap gap-2">
                          {output.value
                            .replace(/[\[\]]/g, '')
                            .split(',')
                            .map((val, idx) => (
                              <span
                                key={`${val}-${idx}`}
                                className="px-3 py-2 rounded-lg bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 font-semibold"
                              >
                                {val.trim()}
                              </span>
                            ))}
                        </div>
                      ) : (
                        <div className="inline-block px-6 py-3 rounded-xl bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 text-2xl font-bold">
                          {output.value}
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </>
        )}

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
        >
          <h3 className="text-xl font-bold mb-4 text-cyan-100">Legend & Controls:</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500"></div>
              <span>Nodes being compared</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-yellow-400"></div>
              <span>Nodes being swapped</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 via-indigo-500 to-fuchsia-500"></div>
              <span>Normal state</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">↝</span>
              <span>Curved arrows show parent-child relationships</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EnhancedHeapVisualizer;
