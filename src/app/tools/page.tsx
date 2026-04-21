'use client';

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
}

const tools: Tool[] = [
  {
    id: 'grade-calculator',
    name: 'Grade Calculator',
    description: 'Calculate your final grade based on weighted assignments',
    icon: '📊',
    category: 'Calculator'
  },
  {
    id: 'gpa-calculator',
    name: 'GPA Calculator',
    description: 'Calculate your GPA with ease',
    icon: '🎓',
    category: 'Calculator'
  },
  {
    id: 'study-schedule',
    name: 'Study Schedule Generator',
    description: 'Create a personalized study schedule',
    icon: '📅',
    category: 'Generator'
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    description: 'Generate secure passwords',
    icon: '🔐',
    category: 'Generator'
  },
  {
    id: 'unit-converter',
    name: 'Unit Converter',
    description: 'Convert between different units',
    icon: '🔄',
    category: 'Converter'
  },
  {
    id: 'pomodoro-timer',
    name: 'Pomodoro Timer',
    description: 'Focus timer for productive study sessions',
    icon: '⏱️',
    category: 'Timer'
  }
];

export default function ToolsPage() {
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [gradeData, setGradeData] = useState<{assignment: string; grade: number; weight: number}[]>([]);
  const [passwordLength, setPasswordLength] = useState(16);
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  const calculateGrade = () => {
    if (gradeData.length === 0) return 0;
    const total = gradeData.reduce((acc, item) => acc + (item.grade * item.weight), 0);
    const totalWeight = gradeData.reduce((acc, item) => acc + item.weight, 0);
    return (total / totalWeight).toFixed(2);
  };

  const generatePassword = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+';
    let password = '';
    for (let i = 0; i < passwordLength; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setGeneratedPassword(password);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 via-orange-500 to-red-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-4">
            <span className="text-4xl mr-4">🛠️</span>
            <h1 className="text-4xl font-bold">Online Tools</h1>
          </div>
          <p className="text-xl text-white/90 max-w-3xl">
            Free interactive tools to boost your productivity and streamline your workflow
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Tools Grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool.id)}
                  className={`p-6 rounded-xl text-left transition-all ${
                    selectedTool === tool.id
                      ? 'bg-purple-600 text-white shadow-lg scale-105'
                      : 'bg-white hover:shadow-md'
                  }`}
                >
                  <div className="text-4xl mb-3">{tool.icon}</div>
                  <h3 className={`text-xl font-bold mb-2 ${
                    selectedTool === tool.id ? 'text-white' : 'text-gray-900'
                  }`}>
                    {tool.name}
                  </h3>
                  <p className={`text-sm ${
                    selectedTool === tool.id ? 'text-white/90' : 'text-gray-600'
                  }`}>
                    {tool.description}
                  </p>
                  <span className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-semibold ${
                    selectedTool === tool.id
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {tool.category}
                  </span>
                </button>
              ))}
            </div>

            {/* Tool Interface */}
            {selectedTool && (
              <div className="bg-white rounded-xl shadow-lg p-8">
                {/* Grade Calculator */}
                {selectedTool === 'grade-calculator' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Grade Calculator</h2>
                    <div className="space-y-4 mb-6">
                      <div className="grid grid-cols-3 gap-4">
                        <input
                          type="text"
                          placeholder="Assignment name"
                          className="col-span-1 px-4 py-2 border rounded-lg"
                        />
                        <input
                          type="number"
                          placeholder="Grade (%)"
                          className="col-span-1 px-4 py-2 border rounded-lg"
                        />
                        <input
                          type="number"
                          placeholder="Weight (%)"
                          className="col-span-1 px-4 py-2 border rounded-lg"
                        />
                      </div>
                      <button
                        onClick={() => setGradeData([...gradeData, { assignment: 'Test', grade: 85, weight: 20 }])}
                        className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                      >
                        Add Assignment
                      </button>
                    </div>
                    {gradeData.length > 0 && (
                      <div className="p-4 bg-purple-50 rounded-lg">
                        <p className="text-lg font-bold text-purple-900">
                          Final Grade: {calculateGrade()}%
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Password Generator */}
                {selectedTool === 'password-generator' && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Password Generator</h2>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Password Length: {passwordLength}
                      </label>
                      <input
                        type="range"
                        min="8"
                        max="32"
                        value={passwordLength}
                        onChange={(e) => setPasswordLength(Number(e.target.value))}
                        className="w-full"
                      />
                    </div>
                    <button
                      onClick={generatePassword}
                      className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 mb-4"
                    >
                      Generate Password
                    </button>
                    {generatedPassword && (
                      <div className="p-4 bg-gray-100 rounded-lg">
                        <p className="font-mono text-lg break-all">{generatedPassword}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Pomodoro Timer */}
                {selectedTool === 'pomodoro-timer' && (
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Pomodoro Timer</h2>
                    <div className="text-6xl font-bold text-purple-600 mb-6">
                      {formatTime(pomodoroTime)}
                    </div>
                    <div className="flex gap-4 justify-center">
                      <button
                        onClick={() => setIsTimerRunning(!isTimerRunning)}
                        className="px-8 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700"
                      >
                        {isTimerRunning ? 'Pause' : 'Start'}
                      </button>
                      <button
                        onClick={() => {
                          setPomodoroTime(25 * 60);
                          setIsTimerRunning(false);
                        }}
                        className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
                      >
                        Reset
                      </button>
                    </div>
                  </div>
                )}

                {/* Placeholder for other tools */}
                {!['grade-calculator', 'password-generator', 'pomodoro-timer'].includes(selectedTool) && (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🚧</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Tool Coming Soon</h3>
                    <p className="text-gray-600">
                      We're working on adding this tool. Check back soon!
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  );
}
