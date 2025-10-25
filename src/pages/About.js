import React from 'react';
import { Brain, Zap, Shield, Users } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="about-container">
        <div className="about-header">
          <h1 className="about-title">About Code Analyzer</h1>
          <p className="about-subtitle">
            Transforming code into visual insights with the power of artificial intelligence
          </p>
        </div>

        <div className="about-content">
          <div className="mission-section card">
            <h2 className="section-title">Our Mission</h2>
            <p className="mission-text">
              Code Analyzer was created to bridge the gap between complex code and clear understanding. 
              We believe that every developer, student, and educator should have access to powerful tools 
              that make code comprehension easier and more intuitive.
            </p>
          </div>

          <div className="what-we-do-section card">
            <h2 className="section-title">What We Do</h2>
            <p className="section-description">
              Our platform uses cutting-edge AI technology to analyze your code and generate:
            </p>
            <ul className="features-list">
              <li>Interactive flowcharts that visualize your code's logic</li>
              <li>Clean pseudocode for better understanding</li>
              <li>Step-by-step algorithms that break down complexity</li>
            </ul>
            <p className="section-description">
              Whether you're debugging, learning new languages, or documenting your work, 
              we provide the insights you need to work smarter and faster.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon">
                <Brain className="icon" />
              </div>
              <h3 className="feature-title">Smart Analysis</h3>
              <p className="feature-description">
                AI-powered code analysis that understands multiple programming languages and provides detailed insights.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <Zap className="icon" />
              </div>
              <h3 className="feature-title">Lightning Fast</h3>
              <p className="feature-description">
                Get instant results with our optimized analysis engine powered by advanced AI models.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <Shield className="icon" />
              </div>
              <h3 className="feature-title">Secure & Private</h3>
              <p className="feature-description">
                Your code is analyzed securely and never stored without your permission. Privacy is our priority.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">
                <Users className="icon" />
              </div>
              <h3 className="feature-title">Built for Developers</h3>
              <p className="feature-description">
                Created by developers, for developers. We understand your workflow and needs.
              </p>
            </div>
          </div>

          <div className="supported-languages card">
            <h2 className="section-title">Supported Languages</h2>
            <div className="languages-grid">
              <div className="language-item">JavaScript</div>
              <div className="language-item">Python</div>
              <div className="language-item">Java</div>
              <div className="language-item">C++</div>
              <div className="language-item">C#</div>
              <div className="language-item">Go</div>
              <div className="language-item">TypeScript</div>
              <div className="language-item">Rust</div>
              <div className="language-item">Swift</div>
              <div className="language-item">Ruby</div>
              <div className="language-item">PHP</div>
              <div className="language-item">Kotlin</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
