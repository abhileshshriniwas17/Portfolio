function Stars() {
  const stars = Array.from({ length: 70 });

  return (
    <div className="fixed inset-0 overflow-hidden -z-10">
      {stars.map((_, i) => (
        <span
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random(),
          }}
        />
      ))}
    </div>
  );
}

export default Stars;