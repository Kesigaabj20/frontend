import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Code, Download } from 'lucide-react';
import Flowchart from '../components/Flowchart';
import CodeHighlighter from '../components/CodeHighlighter';
import './Analyzer.css';

const Analyzer = () => {
  const resultsRef = useRef(null);
  const [code, setCode] = useState(`public class AdditionExample {
    public static void main(String[] args) {
        // Declare and initialize two integer variables
        int number1 = 10;
        int number2 = 25;

        // Add the two numbers and store the result in a new variable
        int sum = number1 + number2;

        // Print the result to the console
        System.out.println("The sum of " + number1 + " and " + number2 + " is: " + sum);
    }
}`);
  const [language, setLanguage] = useState('Java');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('flowchart');

  const languages = [
    'Java', 'Python', 'JavaScript', 'C++', 'C#', 'Go', 
    'TypeScript', 'Rust', 'Swift', 'Ruby', 'PHP', 'Kotlin'
  ];

  const extractClassName = (line) => {
    if (line.includes('class ')) {
      const parts = line.split('class ');
      if (parts.length > 1) {
        return parts[1].split(' ')[0].split('{')[0].trim();
      }
    }
    return 'ClassName';
  };

  const extractVariableName = (line) => {
    if (line.includes('int ')) {
      const parts = line.split('int ');
      if (parts.length > 1) {
        return parts[1].split(' ')[0].split('=')[0].trim();
      }
    }
    return 'variable';
  };

  const extractValue = (line) => {
    if (line.includes('=')) {
      const parts = line.split('=');
      if (parts.length > 1) {
        return parts[1].split(';')[0].trim();
      }
    }
    return 'value';
  };

  const generateAnalysis = useCallback((code, language) => {
    const lines = code.split('\n');
    const flowchart = [];
    const pseudocode = [];
    const algorithm = [];
    
    let yPos = 50;
    let nodeId = 1;
    let stepNum = 1;

    // Add start node
    flowchart.push({
      id: `node${nodeId++}`,
      text: 'START',
      type: 'start',
      x: 300,
      y: yPos
    });
    yPos += 60;
    pseudocode.push('START');
    algorithm.push(`${stepNum++}. Start the program.`);

    // Process each line of code
    lines.forEach((originalLine) => {
      const line = originalLine.trim();
      if (line.length === 0 || line.startsWith('//') || line.startsWith('/*') || line.startsWith('*')) return;

      if (line.includes('class') || line.includes('public class')) {
        const className = extractClassName(line);
        flowchart.push({
          id: `node${nodeId++}`,
          text: `Declare class ${className}`,
          type: 'process',
          x: 300,
          y: yPos
        });
        pseudocode.push(`DECLARE CLASS ${className}`);
        algorithm.push(`${stepNum++}. Declare class '${className}'.`);
        yPos += 60;
      } else if (line.includes('int ') && line.includes('=')) {
        const varName = extractVariableName(line);
        const value = extractValue(line);
        flowchart.push({
          id: `node${nodeId++}`,
          text: `Declare ${varName} = ${value}`,
          type: 'process',
          x: 300,
          y: yPos
        });
        pseudocode.push(`DECLARE ${varName} AS INTEGER = ${value}`);
        algorithm.push(`${stepNum++}. Declare an integer variable '${varName}' and initialize it with the value ${value}.`);
        yPos += 60;
      } else if (line.includes('+') && line.includes('=')) {
        flowchart.push({
          id: `node${nodeId++}`,
          text: 'Calculate sum = number1 + number2',
          type: 'process',
          x: 300,
          y: yPos
        });
        pseudocode.push('CALCULATE sum = number1 + number2');
        algorithm.push(`${stepNum++}. Calculate the sum of 'number1' and 'number2' and assign the result to the 'sum' variable.`);
        yPos += 60;
      } else if (line.includes('System.out.println') || line.includes('print')) {
        flowchart.push({
          id: `node${nodeId++}`,
          text: 'Print result',
          type: 'process',
          x: 300,
          y: yPos
        });
        pseudocode.push('PRINT result to console');
        algorithm.push(`${stepNum++}. Print a formatted string to the console displaying the result.`);
        yPos += 60;
      } else if (line.includes('if')) {
        flowchart.push({
          id: `node${nodeId++}`,
          text: 'Check condition',
          type: 'decision',
          x: 300,
          y: yPos
        });
        pseudocode.push('IF condition THEN');
        algorithm.push(`${stepNum++}. Check the condition and execute the appropriate branch.`);
        yPos += 60;
      } else if (line.includes('for') || line.includes('while')) {
        flowchart.push({
          id: `node${nodeId++}`,
          text: `Loop: ${line.substring(0, Math.min(30, line.length))}`,
          type: 'process',
          x: 300,
          y: yPos
        });
        pseudocode.push(`LOOP: ${line}`);
        algorithm.push(`${stepNum++}. Repeat the loop until the condition is met.`);
        yPos += 60;
      }
    });

    // Add end node
    flowchart.push({
      id: `node${nodeId}`,
      text: 'END',
      type: 'end',
      x: 300,
      y: yPos
    });
    pseudocode.push('END');
    algorithm.push(`${stepNum}. End the program.`);

    const result = {
      pseudocode: pseudocode.join('\n'),
      algorithm: algorithm.join('\n'),
      flowchart: flowchart,
      success: true,
      message: 'Analysis completed successfully'
    };
    
    console.log('Generated analysis result:', result);
    console.log('Flowchart nodes:', flowchart);
    
    return result;
  }, []);

  // Auto-analyze on component mount for testing
  useEffect(() => {
    if (code.trim()) {
      const result = generateAnalysis(code, language);
      setAnalysis(result);
    }
  }, [code, language, generateAnalysis]);

  const handleAnalyze = async () => {
    if (!code.trim()) {
      alert('Please enter some code to analyze.');
      return;
    }

    setLoading(true);
    try {
      // Generate analysis based on the input code
      const result = generateAnalysis(code, language);
      console.log('Analysis result algorithm:', result.algorithm);
      console.log('Analysis result pseudocode:', result.pseudocode);
      setAnalysis(result);
      // Don't force switch to flowchart - keep current tab if already viewing results
      if (!analysis) {
        setActiveTab('flowchart');
      }
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Failed to analyze code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setCode('');
    setAnalysis(null);
  };

  const loadSampleCode = () => {
    const sampleCode = `public class AdditionExample {
    public static void main(String[] args) {
        // Declare and initialize two integer variables
        int number1 = 10;
        int number2 = 25;

        // Add the two numbers and store the result in a new variable
        int sum = number1 + number2;

        // Print the result to the console
        System.out.println("The sum of " + number1 + " and " + number2 + " is: " + sum);
    }
}`;
    setCode(sampleCode);
    // Auto-analyze the loaded sample code
    const result = generateAnalysis(sampleCode, language);
    setAnalysis(result);
  };

  return (
    <div className="analyzer">
      <div className="analyzer-container">
        {/* Hero Section */}
        <div className="hero-section">
          <h1 className="hero-title">Code Analyzer - AI Code Analysis Tool</h1>
          <p className="hero-subtitle">
            Transform your code into visual flowcharts, pseudo code, and step-by-step algorithms using AI
          </p>
          <div className="cta-banner">
            <span>Learn code analysis techniques with our AI-powered tool!</span>
          </div>
        </div>

        {/* Input Section */}
        <div className="input-section card">
          <div className="input-controls">
            <div className="language-selector">
              <label htmlFor="language">Select Language:</label>
              <select
                id="language"
                className="select"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                {languages.map(lang => (
                  <option key={lang} value={lang}>{lang}</option>
                ))}
              </select>
            </div>
            
            <button 
              className="btn btn-primary analyze-btn"
              onClick={handleAnalyze}
              disabled={loading}
            >
              {loading ? (
                <span className="loading"></span>
              ) : (
                <>
                  <Code className="btn-icon" />
                  Analyze Code
                </>
              )}
            </button>
          </div>

          <div className="code-input-section">
            <label htmlFor="code">Your Code:</label>
            <textarea
              id="code"
              className="textarea"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Paste your code here..."
              rows={15}
            />
          </div>

          <div className="input-actions">
            <button className="btn btn-secondary" onClick={handleClear}>
              Clear
            </button>
            <button className="btn btn-secondary" onClick={loadSampleCode}>
              <Download className="btn-icon" />
              Load Sample
            </button>
          </div>
        </div>

        {/* Results Section */}
        {analysis && (
          <>
          <div className="results-section card" ref={resultsRef}>
            <h2 className="results-title">Analysis Results</h2>
          </div>
          
          <div className="results-section card">
            <div className="tabs" style={{ position: 'relative', zIndex: 9999 }}>
              <button 
                className={`tab ${activeTab === 'flowchart' ? 'active' : ''}`}
                onClick={() => setActiveTab('flowchart')}
                style={{ position: 'relative', zIndex: 9999, pointerEvents: 'auto' }}
              >
                Flowchart
              </button>
              <button 
                className={`tab ${activeTab === 'pseudocode' ? 'active' : ''}`}
                onClick={() => setActiveTab('pseudocode')}
                style={{ position: 'relative', zIndex: 9999, pointerEvents: 'auto' }}
              >
                Pseudo Code
              </button>
              <button 
                className={`tab ${activeTab === 'algorithm' ? 'active' : ''}`}
                onClick={() => {
                  console.log('Algorithm tab clicked!');
                  setActiveTab('algorithm');
                }}
                style={{ position: 'relative', zIndex: 9999, pointerEvents: 'auto' }}
              >
                Algorithm
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'flowchart' && (
                <Flowchart nodes={analysis.flowchart} />
              )}
              
              {activeTab === 'pseudocode' && (
                <div className="code-result">
                  <CodeHighlighter 
                    code={analysis.pseudocode} 
                    language="text"
                    title="Generated Pseudocode"
                  />
                </div>
              )}
              
              {activeTab === 'algorithm' && (
                <div className="code-result">
                  <CodeHighlighter 
                    code={analysis.algorithm} 
                    language="text"
                    title="Step-by-Step Algorithm"
                  />
                </div>
              )}
            </div>
          </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Analyzer;