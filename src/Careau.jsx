import Cartes from "./Cartes";
import "./Careau.css";

function Careau({ carrer }) {
  return (
    <div className="div_careau">
      {carrer.map((valeur, index) => (
        <Cartes
          key={index}
          image={valeur.image}
          titre={valeur.titre}
          description={valeur.description}
        />
      ))}
    </div>
  );
}

export default Careau;
