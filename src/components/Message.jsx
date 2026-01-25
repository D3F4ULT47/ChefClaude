import { MODES } from './ModeSwitcher.jsx'
import LoadingIndicator from './LoadingIndicator.jsx'

function renderHeading(level, text, index, prevLineEmpty) {
  const actualLevel = Math.min(level, 6);
  const style = {
    fontWeight: 600,
    marginTop: prevLineEmpty ? '24px' : '0',
    marginBottom: '12px',
    fontSize: level === 1 ? '24px' : level === 2 ? '20px' : '18px',
    color: '#333'
  };
  
  switch (actualLevel) {
    case 1: return <h1 key={index} style={style}>{text}</h1>;
    case 2: return <h2 key={index} style={style}>{text}</h2>;
    case 3: return <h3 key={index} style={style}>{text}</h3>;
    case 4: return <h4 key={index} style={style}>{text}</h4>;
    case 5: return <h5 key={index} style={style}>{text}</h5>;
    case 6: return <h6 key={index} style={style}>{text}</h6>;
    default: return <h3 key={index} style={style}>{text}</h3>;
  }
}

export default function Message({ type, content, mode, loading = false }) {
  const modeData = MODES[mode] || MODES.general;
  
  if (type === 'user') {
    let displayContent = '';
    if (mode === 'chef') {
      if (Array.isArray(content)) {
        displayContent = content.join(', ');
      } else if (typeof content === 'string') {
        displayContent = content;
      } else {
        displayContent = String(content || '');
      }
    } else {
      displayContent = typeof content === 'string' ? content : String(content || '');
    }
    
    return (
      <div className="message user-message">
        <div className="message-content">
          <div className="message-text">
            {mode === 'chef' ? (
              <div>
                <strong>Ingredients:</strong> {displayContent}
              </div>
            ) : (
              <div>{displayContent}</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'assistant') {
    const renderContent = () => {
      if (loading) {
        return <LoadingIndicator />;
      }
      
      if (!content || typeof content !== 'string') {
        return <div className="message-text response-text">No response available.</div>;
      }
      
      const lines = content.split('\n');
      const elements = [];
      
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmedLine = line.trim();
        const prevLine = i > 0 ? lines[i - 1].trim() : '';
        const prevLineEmpty = prevLine === '';
        
        // Handle markdown headings
        if (trimmedLine.startsWith('#')) {
          const level = trimmedLine.match(/^#+/)[0].length;
          const text = trimmedLine.replace(/^#+\s*/, '');
          elements.push(renderHeading(level, text, i, prevLineEmpty));
          continue;
        }
        
        // Handle bullet points
        if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
          elements.push(
            <div key={i} style={{ 
              marginLeft: '24px', 
              marginBottom: '6px',
              lineHeight: '1.7',
              color: '#333'
            }}>
              • {trimmedLine.replace(/^[-*]\s*/, '')}
            </div>
          );
          continue;
        }
        
        // Handle numbered lists
        if (/^\d+\.\s/.test(trimmedLine)) {
          elements.push(
            <div key={i} style={{ 
              marginLeft: '24px', 
              marginBottom: '6px',
              lineHeight: '1.7',
              color: '#333'
            }}>
              {trimmedLine}
            </div>
          );
          continue;
        }
        
        // Handle empty lines
        if (trimmedLine === '') {
          elements.push(<div key={i} style={{ height: '8px' }} />);
          continue;
        }
        
        // Handle code blocks (simple detection)
        if (trimmedLine.startsWith('```')) {
          continue; // Skip code block markers
        }
        
        // Regular paragraphs
        elements.push(
          <p key={i} style={{ 
            marginBottom: '12px', 
            lineHeight: '1.7',
            color: '#333'
          }}>
            {line}
          </p>
        );
      }
      
      return <div className="message-text response-text">{elements}</div>;
    };
    
    return (
      <div className="message assistant-message">
        <div className="message-header">
          <span className="assistant-icon">{modeData.icon}</span>
          <span className="assistant-name">{modeData.name}</span>
        </div>
        <div className="message-content">
          {renderContent()}
        </div>
      </div>
    );
  }

  return null;
}
