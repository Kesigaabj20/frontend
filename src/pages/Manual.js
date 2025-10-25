import React from 'react';
import { BookOpen, CheckCircle, Lightbulb } from 'lucide-react';
import './Manual.css';

const Manual = () => {
  return (
    <div className="manual">
      <div className="manual-container">
        <div className="manual-header">
          <h1 className="manual-title">User Manual</h1>
          <p className="manual-subtitle">Learn how to make the most of Code Analyzer.</p>
        </div>

        <div className="manual-content">
          <div className="getting-started card">
            <h2 className="section-title">
              <BookOpen className="section-icon" />
              Getting Started
            </h2>
            <p className="section-description">
              Code Analyzer is designed to help you understand code better by visualizing its structure and logic. Here's how to use it:
            </p>
            
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Input Your Code</h3>
                  <p>Paste your code into the text area and select the appropriate programming language.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Analyze</h3>
                  <p>Click the "Analyze Code" button to process your code and generate visualizations.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Review Results</h3>
                  <p>Explore the generated flowchart, pseudocode, and algorithm in the results tabs.</p>
                </div>
              </div>
              
              <div className="step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Save History (Requires Login)</h3>
                  <p>Create an account to save your analysis history and access it later.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="tips-section card">
            <h2 className="section-title">
              <Lightbulb className="section-icon" />
              Tips for Best Results
            </h2>
            
            <div className="tips-list">
              <div className="tip">
                <CheckCircle className="tip-icon" />
                <span>Provide complete, compilable code snippets</span>
              </div>
              
              <div className="tip">
                <CheckCircle className="tip-icon" />
                <span>Select the correct programming language</span>
              </div>
              
              <div className="tip">
                <CheckCircle className="tip-icon" />
                <span>Avoid extremely large code files (keep under 500 lines for best performance)</span>
              </div>
              
              <div className="tip">
                <CheckCircle className="tip-icon" />
                <span>Well-formatted code produces clearer flowcharts</span>
              </div>
              
              <div className="tip">
                <CheckCircle className="tip-icon" />
                <span>Complex nested logic may result in detailed flowcharts</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Manual;
