const FloatingShapes = () => {
  const shapes = ['📊', '🤖', '📈', '🔬'];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0 opacity-20">
      {shapes.map((shape, index) => (
        <div
          key={index}
          className="absolute text-4xl animate-float"
          style={{
            top: `${10 + index * 20}%`,
            left: index % 2 === 0 ? `${10 + index * 5}%` : 'auto',
            right: index % 2 === 1 ? `${10 + index * 5}%` : 'auto',
            animationDelay: `${index * 1.5}s`,
          }}
        >
          {shape}
        </div>
      ))}
    </div>
  );
};

export default FloatingShapes;
