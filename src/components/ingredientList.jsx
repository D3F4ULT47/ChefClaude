import react from "react"
export default function IngreList(props){
  return ( 
   <div ref={props.ref} style={{ maxWidth: '800px', margin: '0 auto' }}> 
    {props.Array.length === 0 && (
      <p style={{
        fontFamily:'Poppins',
        margin: '20px auto',
        padding: '20px',
        textAlign: 'center',
        color: '#888',
        backgroundColor: 'white',
        borderRadius: '12px',
        maxWidth: '600px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)'
      }}>
        No ingredients added yet. Add at least 3 ingredients to generate a recipe.
      </p>
    )}
   {props.Array.length > 0 && (
    <div style={{
      backgroundColor: 'white',
      padding: '24px',
      borderRadius: '12px',
      margin: '30px auto',
      maxWidth: '800px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e5e5'
    }}>
      <h2 style={{
        margin: '0 0 16px 0',
        fontFamily:'Poppins',
        fontSize: '22px',
        fontWeight: 600,
        color: '#333'
      }}>
        Ingredients on hand:
      </h2>
      <ul style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px'
      }}>
        {props.Array.map((ingredient, index) => {
          const ingredientText = typeof ingredient === 'string' ? ingredient : String(ingredient || '');
          return (
            <li key={index} style={{
              fontFamily: "Poppins",
              padding: '8px 16px',
              backgroundColor: '#f0f0f0',
              color: '#666',
              borderRadius: '20px',
              fontSize: '14px',
              fontWeight: 500,
              display: 'inline-block'
            }}>
              {ingredientText}
            </li>
          );
        })}
      </ul>
    </div>
    )}
   </div>
  )
}
