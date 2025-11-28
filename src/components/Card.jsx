const Card = ({ title, children, bg }) => (
  <div style={{ backgroundColor:bg, padding:'20px', borderRadius:'10px', width:'260px', margin:'10px' }}>
    <h3>{title}</h3>
    {children}
  </div>
);
export default Card;