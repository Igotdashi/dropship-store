import { TestCase, ExecutionResult, TestResult } from '@/types';

declare global {
  interface Window {
    loadPyodide: (config?: Record<string, unknown>) => Promise<PyodideInterface>;
  }
}

interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>;
  runPython: (code: string) => unknown;
  setStdout: (options: { batched: (text: string) => void }) => void;
  setStderr: (options: { batched: (text: string) => void }) => void;
}

let pyodideInstance: PyodideInterface | null = null;
let loadingPromise: Promise<PyodideInterface> | null = null;

export async function loadPyodideRuntime(): Promise<PyodideInterface> {
  if (pyodideInstance) return pyodideInstance;
  if (loadingPromise) return loadingPromise;

  loadingPromise = new Promise<PyodideInterface>(async (resolve, reject) => {
    try {
      if (!document.querySelector('script[src*="pyodide"]')) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js';
        script.crossOrigin = 'anonymous';
        document.head.appendChild(script);
        await new Promise<void>((res, rej) => {
          script.onload = () => res();
          script.onerror = () => rej(new Error('Failed to load Pyodide'));
        });
      }

      const pyodide = await window.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/',
      });

      pyodideInstance = pyodide;
      resolve(pyodide);
    } catch (err) {
      loadingPromise = null;
      reject(err);
    }
  });

  return loadingPromise;
}

export async function executeCode(
  code: string,
  testCases: TestCase[],
  timeoutMs: number = 10000
): Promise<ExecutionResult> {
  const startTime = Date.now();
  const testResults: TestResult[] = [];
  let fullOutput = '';
  let error: string | undefined;

  try {
    const pyodide = await loadPyodideRuntime();

    let capturedOutput = '';
    pyodide.setStdout({
      batched: (text: string) => {
        capturedOutput += text + '\n';
      },
    });
    pyodide.setStderr({
      batched: (text: string) => {
        capturedOutput += text + '\n';
      },
    });

    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Execution timed out (10s limit)')), timeoutMs)
    );

    await Promise.race([pyodide.runPythonAsync(code), timeoutPromise]);

    fullOutput = capturedOutput.trimEnd();

    const outputLines = fullOutput.split('\n');

    for (const tc of testCases) {
      let passed = false;

      if (tc.expected_output === '__3_LINES__') {
        passed = outputLines.length >= 3;
      } else if (tc.expected_output === '__BOOL_LINE_3__') {
        passed = outputLines.length >= 3 && (outputLines[2] === 'True' || outputLines[2] === 'False');
      } else if (tc.expected_output.includes('\n')) {
        passed = fullOutput.includes(tc.expected_output);
      } else {
        passed = outputLines.some((line) => line.trim() === tc.expected_output.trim());
      }

      testResults.push({
        test_id: tc.id,
        description: tc.description,
        passed,
        actual_output: fullOutput,
        expected_output: tc.expected_output,
      });
    }
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : String(err);
    error = errMsg;

    for (const tc of testCases) {
      testResults.push({
        test_id: tc.id,
        description: tc.description,
        passed: false,
        actual_output: errMsg,
        expected_output: tc.expected_output,
      });
    }
  }

  const executionTime = Date.now() - startTime;
  const allPassed = testResults.every((r) => r.passed);

  return {
    success: allPassed,
    output: fullOutput,
    error,
    test_results: testResults,
    execution_time: executionTime,
  };
}
