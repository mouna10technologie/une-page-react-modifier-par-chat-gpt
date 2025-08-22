import "./Cartes.css";

function Cartes({ image, titre, description }) {
  return (
    <div className="div_cartes">
      <img src={image} alt="image mosque" width="250" height="250" />
      <h1>{titre}</h1>
      <p>{description}</p>
    </div>
  );
}

export default Cartes;
