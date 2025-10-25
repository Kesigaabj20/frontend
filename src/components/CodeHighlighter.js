import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './CodeHighlighter.css';

const CodeHighlighter = ({ code, language = 'text', title }) => {
  return (
    <div className="code-highlighter">
      {title && <div className="code-title">{title}</div>}
      <div className="code-content">
        <SyntaxHighlighter
          language={language}
          style={vscDarkPlus}
          customStyle={{
            margin: 0,
            borderRadius: '0 0 8px 8px',
            fontSize: '14px',
            lineHeight: '1.5'
          }}
          showLineNumbers={language !== 'text'}
          wrapLines={true}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
};

export default CodeHighlighter;
