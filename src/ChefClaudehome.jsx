import NavBar from './components/recipeExHeader.jsx'
import Input from './components/Form.jsx'
import Tag from "./components/Button.jsx"
import ModeSwitcher from './components/ModeSwitcher.jsx'
import Message from './components/Message.jsx'
import { useState, useEffect, useRef } from 'react'
import IngreList from './components/ingredientList.jsx'
import { getResponseFromAI } from "./Ai.js"

export default function Home() {
  const [mode, setMode] = useState('chef');
  const [ingredients, setIngredient] = useState([]);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState(null);
  const messagesEndRef = useRef(null);

  const handleAdd = (inputValue) => {
    if (mode === 'chef') {
      setIngredient([...ingredients, inputValue]);
    } else {
      setQuery(inputValue);
    }
  };

  const Pusher = (inputInc) => {
    if (mode === 'chef') {
      setIngredient([...ingredients, inputInc]);
    } else {
      setQuery(inputInc);
    }
  };

  async function getResponse(inputOverride = null) {
    let input;
    if (inputOverride !== null) {
      input = inputOverride;
    } else if (mode === 'chef') {
      input = ingredients;
    } else {
      input = query;
    }

    // Ensure input is valid
    if (!input || (Array.isArray(input) && input.length === 0) || (typeof input === 'string' && input.trim() === '')) {
      return;
    }

    // Add user message - ensure content is always serializable
    const userMessage = {
      type: 'user',
      content: Array.isArray(input) ? input : (typeof input === 'string' ? input : String(input)),
      mode: mode
    };
    setMessages(prev => [...prev, userMessage]);
    setCurrentPrompt(Array.isArray(input) ? input : (typeof input === 'string' ? input : String(input)));
    setLoading(true);

    // Scroll to bottom
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    try {
      const responseMarkdown = await getResponseFromAI(mode, input);
      
      // Ensure response is a string
      const responseText = typeof responseMarkdown === 'string' ? responseMarkdown : String(responseMarkdown || 'No response received.');
      
      // Add assistant response
      setMessages(prev => [...prev, {
        type: 'assistant',
        content: responseText,
        mode: mode
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        type: 'assistant',
        content: "Sorry, I encountered an error. Please try again.",
        mode: mode
      }]);
      console.error("Error:", error);
    } finally {
      setLoading(false);
      setCurrentPrompt(null);
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  useEffect(() => {
    // Reset state when mode changes
    setIngredient([]);
    setQuery('');
    setMessages([]);
    setCurrentPrompt(null);
  }, [mode]);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f7f7f8', display: 'flex', flexDirection: 'column' }}>
      <NavBar currentMode={mode} />
      <ModeSwitcher currentMode={mode} onModeChange={setMode} />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
        {mode === 'chef' && (
          <div style={{ padding: '20px' }}>
            <IngreList Array={ingredients} />
            {ingredients.length >= 3 && (
              <div style={{
                backgroundColor: "white",
                padding: "20px",
                borderRadius: "8px",
                margin: "20px auto",
                maxWidth: "800px",
                boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
                border: "1px solid #e5e5e5"
              }}>
                <p style={{ margin: "0 0 12px 0", fontWeight: "600", fontFamily: 'Poppins', fontSize: '16px', color: '#333' }}>
                  Ready for a recipe?
                </p>
                <Tag
                  backgroundColor="#4a4a4a"
                  width="150px"
                  text={loading ? "Generating..." : "Get Recipe"}
                  onClick={() => getResponse()}
                />
              </div>
            )}
          </div>
        )}

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {messages.map((message, index) => (
              <Message
                key={index}
                type={message.type}
                content={message.content}
                mode={message.mode}
              />
            ))}
            {loading && currentPrompt && (
              <Message
                type="assistant"
                content=""
                mode={mode}
                loading={true}
              />
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        <div style={{ padding: '20px', backgroundColor: 'white', borderTop: '1px solid #e5e5e5' }}>
          <Input 
            onAdd={handleAdd} 
            Display={Pusher} 
            mode={mode} 
            onSubmit={getResponse}
          />
        </div>
      </div>
    </div>
  );
}
