import React from 'react';
import './Flowchart.css';

const Flowchart = ({ nodes = [] }) => {
  console.log('Flowchart component received nodes:', nodes);
  
  if (!nodes || nodes.length === 0) {
    return (
      <div className="flowchart-container">
        <div className="flowchart-placeholder">
          <p>No flowchart data available</p>
        </div>
      </div>
    );
  }


  return (
    <div className="flowchart-container">
      <div className="flowchart-svg">
        <svg width="100%" height="500" viewBox="0 0 600 500" style={{background: '#1e1e1e'}}>
          {/* Render connections */}
          {nodes.map((node, index) => {
            if (index < nodes.length - 1) {
              const nextNode = nodes[index + 1];
              return (
                <g key={`connection-${index}`}>
                  <line
                    x1={node.x}
                    y1={node.y + 20}
                    x2={nextNode.x}
                    y2={nextNode.y - 20}
                    stroke="#8A2BE2"
                    strokeWidth="3"
                    markerEnd="url(#arrowhead)"
                  />
                </g>
              );
            }
            return null;
          })}
          
          {/* Render nodes */}
          {nodes.map((node, index) => (
            <g key={node.id}>
              {node.type === 'start' || node.type === 'end' ? (
                <ellipse
                  cx={node.x}
                  cy={node.y}
                  rx="60"
                  ry="20"
                  fill={node.type === 'start' ? "#8A2BE2" : "#8A2BE2"}
                  stroke="#dcdcdc"
                  strokeWidth="2"
                />
              ) : (
                <rect
                  x={node.x - 60}
                  y={node.y - 20}
                  width="120"
                  height="40"
                  fill="#2d2d41"
                  stroke="#dcdcdc"
                  strokeWidth="2"
                  rx="4"
                />
              )}
              
              <text
                x={node.x}
                y={node.y + 5}
                textAnchor="middle"
                fill="#dcdcdc"
                fontSize="11"
                fontWeight="600"
              >
                {node.text && node.text.length > 20 ? node.text.substring(0, 20) + '...' : node.text}
              </text>
            </g>
          ))}
          
          {/* Arrow marker definition */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill="#8A2BE2"
              />
            </marker>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default Flowchart;
