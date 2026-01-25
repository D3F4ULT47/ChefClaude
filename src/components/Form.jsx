import { useState } from "react"
import Tag from "./Button.jsx"

export default function Input({ onAdd, Display, mode = 'chef', onSubmit }) {
  const [input, setInput] = useState('');
  
  const handleClick = () => {
    if (input.trim() === '') return;
    const inputValue = input.trim();
    Display(inputValue); 
    onAdd(inputValue);
    if (mode !== 'chef' && onSubmit) {
      // For non-chef modes, trigger submission immediately with the input
      onSubmit(inputValue);
    }
    setInput(''); 
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleClick();
    }
  };

  const isChefMode = mode === 'chef';
  const placeholders = {
    chef: "e.g., oregano, tomatoes, chicken...",
    study: "Ask me anything about your studies...",
    general: "Ask me anything...",
    code: "Ask me about coding, debugging, or algorithms..."
  };

  return (
    <>
      {isChefMode ? (
        <div style={{
          display: "flex",
          margin: "30px auto",
          alignItems: "center",
          maxWidth: "800px",
          gap: "12px"
        }}>
          <input
            type="text"
            placeholder={placeholders[mode]}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{
              height: 50,
              borderRadius: 12,
              paddingLeft: 16,
              paddingRight: 16,
              fontSize: 16,
              flexGrow: 1,
              minWidth: 200,
              border: "2px solid #e0e0e0",
              fontFamily: "Poppins",
              transition: "border-color 0.3s",
              outline: "none"
            }}
            onFocus={(e) => e.target.style.borderColor = "#F33B3B"}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
          <Tag
            backgroundColor="#F33B3B"
            width="180px"
            text="Add ingredient"
            onClick={handleClick}
          />
        </div>
      ) : (
        <div style={{
          margin: "30px auto",
          maxWidth: "900px"
        }}>
          <textarea
            placeholder={placeholders[mode]}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{
              width: "100%",
              minHeight: 120,
              borderRadius: 12,
              padding: 16,
              fontSize: 16,
              border: "2px solid #e0e0e0",
              fontFamily: "Poppins",
              resize: "vertical",
              transition: "border-color 0.3s",
              outline: "none",
              lineHeight: "1.6"
            }}
            onFocus={(e) => {
              const modeColors = { study: "#4A90E2", general: "#50C878", code: "#9B59B6" };
              e.target.style.borderColor = modeColors[mode] || "#50C878";
            }}
            onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
          />
          <div style={{ marginTop: "12px", display: "flex", justifyContent: "flex-end" }}>
            <Tag
              backgroundColor={mode === 'study' ? "#4A90E2" : mode === 'code' ? "#9B59B6" : "#50C878"}
              width="150px"
              text={onSubmit ? "Submit Query" : "Set Query"}
              onClick={handleClick}
            />
          </div>
        </div>
      )}
    </>
  );
}
