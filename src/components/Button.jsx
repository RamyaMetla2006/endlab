const Button = ({ text, bg, color, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: "10px 20px",
      backgroundColor: bg,
      color,
      borderRadius: "6px",
      border: "none",
      cursor: "pointer",
      margin: "5px"
    }}
  >
    {text}
  </button>
);

export default Button;
