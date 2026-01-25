import NavBar from './components/recipeExHeader.jsx'
import Input from './components/Form.jsx'
import Tag from "./components/Button.jsx"
import ModeSwitcher from './components/ModeSwitcher.jsx'
import { useState, useEffect, useRef } from 'react'
import Recipe from "./components/chefClauderecipe.jsx"
import IngreList from './components/ingredientList.jsx'
import { getResponseFromAI } from "./Ai.js"

export default function Home() {
  const [mode, setMode] = useState('chef');
  const [ingredients, setIngredient] = useState([]);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const responseSection = useRef(null);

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
    setLoading(true);
    try {
      let input;
      if (inputOverride !== null) {
        input = inputOverride;
      } else if (mode === 'chef') {
        input = ingredients;
      } else {
        input = query;
      }
      
      const responseMarkdown = await getResponseFromAI(mode, input);
      setResponse(responseMarkdown);
    } catch (error) {
      setResponse("Sorry, I encountered an error. Please try again.");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (response !== "" && responseSection.current !== null) {
      responseSection.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [response]);

  useEffect(() => {
    // Reset state when mode changes
    setIngredient([]);
    setQuery('');
    setResponse('');
  }, [mode]);

  const modeColors = {
    chef: '#F33B3B',
    study: '#4A90E2',
    general: '#50C878',
    code: '#9B59B6'
  };

  const currentColor = modeColors[mode] || modeColors.general;

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <NavBar currentMode={mode} />
      <ModeSwitcher currentMode={mode} onModeChange={setMode} />
      
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        <Input 
          onAdd={handleAdd} 
          Display={Pusher} 
          mode={mode} 
          onSubmit={getResponse}
        />
        
        {mode === 'chef' && (
          <>
            <IngreList Array={ingredients} ref={responseSection} />
            {ingredients.length >= 3 && (
              <div style={{
                backgroundColor: "white",
                padding: "24px",
                borderRadius: "12px",
                margin: "30px auto",
                maxWidth: "800px",
                boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
                border: `2px solid ${currentColor}`
              }}>
                <p style={{ margin: "0 0 8px 0", fontWeight: "600", fontFamily: 'Poppins', fontSize: '18px' }}>
                  Ready for a recipe?
                </p>
                <p style={{ margin: "0 0 16px 0", fontFamily: 'Poppins', color: '#666' }}>
                  Generate a recipe from your list of ingredients.
                </p>
                <Tag
                  backgroundColor={currentColor}
                  width="180px"
                  text={loading ? "Generating..." : "Get Recipe"}
                  onClick={getResponse}
                />
              </div>
            )}
          </>
        )}

        <div ref={responseSection}>
          {response && <Recipe recipe={response} mode={mode} />}
        </div>
      </div>
    </div>
  );
}
