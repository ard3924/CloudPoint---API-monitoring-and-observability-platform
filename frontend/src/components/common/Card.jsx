const Card = ({ children, className = "" }) => {
  return (
    <div
      className={`
        rounded-xl
        border
        border-slate-200
        bg-white
        shadow-sm
        transition
        duration-200
        hover:shadow-md
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;