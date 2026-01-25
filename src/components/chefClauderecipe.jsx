export default function Recipefetched({ recipe, mode = 'chef' }) {
  if (!recipe) return null;

  const modeColors = {
    chef: '#F33B3B',
    study: '#4A90E2',
    general: '#50C878',
    code: '#9B59B6'
  };

  const borderColor = modeColors[mode] || modeColors.general;

  return (
    <section style={{
      fontFamily: 'Poppins',
      margin: '40px auto',
      maxWidth: '900px',
      padding: '30px',
      backgroundColor: '#fafafa',
      borderRadius: '16px',
      border: `2px solid ${borderColor}`,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
    }}>
      <div style={{
        whiteSpace: 'pre-wrap',
        lineHeight: '1.8',
        color: '#333',
        fontSize: '16px'
      }}>
        {recipe}
      </div>
    </section>
  );
}
