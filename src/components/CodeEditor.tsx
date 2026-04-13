'use client';

import React, { useRef, useState, useCallback } from 'react';
import type { GameLevel, ExecutionResult } from '@/types';

interface CodeEditorProps {
  level: GameLevel;
  onSuccess: (xp: number) => void;
}

export default function CodeEditor({ level, onSuccess }: CodeEditorProps) {
  const [code, setCode] = useState(level.starter_code);
  const [output, setOutput] = useState<ExecutionResult | null>(null);
  const [running, setRunning] = useState(false);
  const [pyodideReady, setPyodideReady] = useState(false);
  const [pyodideLoading, setPyodideLoading] = useState(false);
  const [hintIndex, setHintIndex] = useState(-1);
  const [showSolution, setShowSolution] = useState(false);
  const [completed, setCompleted] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const loadPyodide = useCallback(async () => {
    if (pyodideReady || pyodideLoading) return;
    setPyodideLoading(true);
    try {
      const { loadPyodideRuntime } = await import('@/lib/pyodide-runner');
      await loadPyodideRuntime();
      setPyodideReady(true);
    } catch {
      setOutput({
        success: false,
        output: '',
        error: 'Failed to load Python runtime. Please refresh the page.',
        test_results: [],
        execution_time: 0,
      });
    }
    setPyodideLoading(false);
  }, [pyodideReady, pyodideLoading]);

  const runCode = async () => {
    if (running) return;
    setRunning(true);
    setOutput(null);

    try {
      if (!pyodideReady) {
        await loadPyodide();
      }
      const { executeCode } = await import('@/lib/pyodide-runner');
      const result = await executeCode(code, level.test_cases);
      setOutput(result);

      if (result.success && !completed) {
        setCompleted(true);
        onSuccess(level.xp_reward);
      }
    } catch {
      setOutput({
        success: false,
        output: '',
        error: 'Execution failed. Try again.',
        test_results: [],
        execution_time: 0,
      });
    }

    setRunning(false);
  };

  const showNextHint = () => {
    if (hintIndex < level.hints.length - 1) {
      setHintIndex(hintIndex + 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.currentTarget.selectionStart;
      const end = e.currentTarget.selectionEnd;
      const newCode = code.substring(0, start) + '    ' + code.substring(end);
      setCode(newCode);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.selectionStart = textareaRef.current.selectionEnd = start + 4;
        }
      }, 0);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      runCode();
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-full">
      {/* Editor Panel */}
      <div className="flex-1 flex flex-col min-h-0">
        <div className="flex items-center justify-between px-4 py-2.5 bg-surface-900 rounded-t-xl border-b border-surface-700">
          <div className="flex items-center gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <span className="text-surface-400 text-sm font-mono ml-2">solution.py</span>
          </div>
          <div className="flex items-center gap-2">
            {pyodideLoading && (
              <span className="text-xs text-surface-400 flex items-center gap-1.5">
                <div className="pyodide-spinner !w-3 !h-3 !border-2" /> Loading Python...
              </span>
            )}
            {pyodideReady && (
              <span className="text-xs text-green-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> Python Ready
              </span>
            )}
          </div>
        </div>

        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onFocus={loadPyodide}
            onKeyDown={handleKeyDown}
            className="w-full h-full min-h-[300px] lg:min-h-0 bg-surface-900 text-green-300 font-mono text-sm p-4 resize-none outline-none leading-relaxed"
            spellCheck={false}
            placeholder="Write your Python code here..."
          />
        </div>

        <div className="flex items-center gap-2 px-4 py-3 bg-surface-800 rounded-b-xl">
          <button
            onClick={runCode}
            disabled={running}
            className="bg-green-600 hover:bg-green-500 disabled:bg-green-800 text-white font-semibold px-5 py-2 rounded-lg transition-colors flex items-center gap-2 text-sm"
          >
            {running ? (
              <>
                <div className="pyodide-spinner !w-4 !h-4 !border-2 !border-green-300 !border-t-white" />
                Running...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
                Run Code
              </>
            )}
          </button>
          <span className="text-xs text-surface-500">Ctrl+Enter</span>
          <div className="flex-1" />
          <button
            onClick={showNextHint}
            className="text-sm text-surface-400 hover:text-yellow-400 transition-colors flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Hint ({Math.min(hintIndex + 2, level.hints.length)}/{level.hints.length})
          </button>
          <button
            onClick={() => setShowSolution(!showSolution)}
            className="text-sm text-surface-400 hover:text-orange-400 transition-colors"
          >
            {showSolution ? 'Hide' : 'Show'} Solution
          </button>
          <button
            onClick={() => setCode(level.starter_code)}
            className="text-sm text-surface-400 hover:text-red-400 transition-colors"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Output Panel */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Hints */}
        {hintIndex >= 0 && (
          <div className="mb-3 bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-yellow-800 mb-2">Hints</h4>
            <ul className="space-y-1">
              {level.hints.slice(0, hintIndex + 1).map((hint, i) => (
                <li key={i} className="text-sm text-yellow-700 flex items-start gap-2">
                  <span className="text-yellow-500 mt-0.5">💡</span> {hint}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Solution */}
        {showSolution && (
          <div className="mb-3 bg-orange-50 border border-orange-200 rounded-xl overflow-hidden">
            <div className="px-4 py-2 bg-orange-100 border-b border-orange-200">
              <span className="text-sm font-semibold text-orange-800">Solution</span>
            </div>
            <pre className="p-4 text-sm font-mono text-orange-900 overflow-x-auto">
              {level.solution}
            </pre>
          </div>
        )}

        {/* Output */}
        <div className="flex-1 bg-white rounded-xl border border-surface-200 overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 bg-surface-50 border-b border-surface-200 flex items-center justify-between">
            <span className="text-sm font-semibold text-surface-700">Output</span>
            {output && (
              <span className="text-xs text-surface-500">
                {output.execution_time}ms
              </span>
            )}
          </div>

          <div className="flex-1 p-4 overflow-y-auto min-h-[200px]">
            {!output && !running && (
              <div className="flex items-center justify-center h-full text-surface-400 text-sm">
                Run your code to see output here
              </div>
            )}

            {running && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="pyodide-spinner mx-auto mb-3" />
                  <p className="text-surface-500 text-sm">Executing Python code...</p>
                </div>
              </div>
            )}

            {output && (
              <div className="space-y-4">
                {/* Console output */}
                {output.output && (
                  <div>
                    <div className="text-xs font-medium text-surface-500 mb-1.5 uppercase tracking-wider">Console</div>
                    <pre className="bg-surface-900 text-green-300 p-3 rounded-lg text-sm font-mono whitespace-pre-wrap">
                      {output.output}
                    </pre>
                  </div>
                )}

                {/* Error */}
                {output.error && (
                  <div>
                    <div className="text-xs font-medium text-red-500 mb-1.5 uppercase tracking-wider">Error</div>
                    <pre className="bg-red-50 text-red-700 p-3 rounded-lg text-sm font-mono whitespace-pre-wrap border border-red-200">
                      {output.error}
                    </pre>
                  </div>
                )}

                {/* Test Results */}
                {output.test_results.length > 0 && (
                  <div>
                    <div className="text-xs font-medium text-surface-500 mb-2 uppercase tracking-wider">
                      Tests ({output.test_results.filter((t) => t.passed).length}/{output.test_results.length} passed)
                    </div>
                    <div className="space-y-2">
                      {output.test_results.map((test) => (
                        <div
                          key={test.test_id}
                          className={`p-3 rounded-lg border text-sm ${
                            test.passed
                              ? 'bg-green-50 border-green-200 text-green-800'
                              : 'bg-red-50 border-red-200 text-red-800'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {test.passed ? (
                              <svg className="w-4 h-4 text-green-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg className="w-4 h-4 text-red-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            )}
                            <span className="font-medium">{test.description}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Success message */}
                {output.success && (
                  <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-xl text-center">
                    <div className="text-2xl mb-1">🎉</div>
                    <div className="font-bold text-lg">All Tests Passed!</div>
                    <div className="text-green-100 text-sm mt-1">
                      +{level.xp_reward} XP earned
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
