import { FaHeart } from "react-icons/fa";
import Footer from "./Footer";
import Careau from "./Careau";
import Body from "./Body";
import Header from "./Header";
import "./App.css";

function App() {
  const box = [
    [
      {
        image: "https://iconshots.com/wp-content/uploads/2018/06/word-image-16.jpeg",
        titre: "mosquée",
        description:
          "C’est un lieu de transmission du savoir islamique et d’enseignement du Coran.",
      },
      {
        image:
          "https://2.bp.blogspot.com/-j9jBd-TjeNk/UzW7V-QrQ0I/AAAAAAAAAEk/oZjNQpli_8U/s1600/La+Mosqu%C3%A9e+Cheikh+Zayed+Abu+Dhabi.jpg",
        titre: "mosquée",
        description: "Une mosquée est un lieu sacré où les fidèles se rassemblent pour prier.",
      },
      {
        image:
          "https://th.bing.com/th/id/OIP.GuA8HQo2WfZ8Do9LDJpnZwHaEw?w=244&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
        titre: "mosquée",
        description: "C’est un édifice spirituel reconnaissable à son minaret qui s’élève vers le ciel.",
      },
      {
        image:
          "https://th.bing.com/th/id/OIP.IKdGZlm-N_3AhbJhjW1y1QHaEK?w=293&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
        titre: "mosquée",
        description: "La mosquée est un havre de paix et de recueillement pour la communauté musulmane.",
      },
    ],

    [
      {
        image:
          "https://tse1.mm.bing.net/th/id/OIP.A2PKQppc7G22gyJht2QH2AAAAA?pid=ImgDet&w=178&h=236&c=7&dpr=1.5&o=7&rm=3",
        titre: "mosquée",
        description: "La mosquée rassemble les croyants chaque vendredi pour la grande prière.",
      },
      {
        image:
          "https://th.bing.com/th/id/R.324e445beb5a9fb5b49ba08f1a68686f?rik=VQzULOk1adMBtQ&pid=ImgRaw&r=0",
        titre: "mosquée",
        description: "Elle accueille les cinq prières quotidiennes dans une ambiance sereine.",
      },
      {
        image:
          "https://tse2.mm.bing.net/th/id/OIP.dBvEHqcjZvCisyD2UVGXIAHaFA?pid=ImgDet&w=474&h=320&rs=1&o=7&rm=3",
        titre: "mosquée",
        description: "Elle symbolise la présence de l’islam dans la ville ou le quartier.",
      },
      {
        image:
          "https://www.edreams.fr/blog/wp-content/uploads/sites/6/2013/07/4128588527_f144e1b144_b.jpg",
        titre: "mosquée",
        description: "C’est un centre religieux et culturel au cœur de la vie musulmane.",
      },
    ],

    [
      {
        image: "https://www.travelplandubai.com/wp-content/uploads/2018/03/2-11-1024x683.jpg",
        titre: "mosquée",
        description: "Une mosquée résonne du chant de l’appel à la prière, le adhan.",
      },
      {
        image:
          "https://onepeterfive.com/wp-content/uploads/2019/04/AbuDhabi-1-1500x926.jpg",
        titre: "mosquée",
        description:
          "Les tapis soignés et l’orientation vers la qibla définissent l’espace intérieur.",
      },
      {
        image:
          "https://geo.img.pmdstatic.net/scale/~1~geo~2023~03~10~0d648f10-c671-4a88-a826-70b5f0cdd2cb.jpeg/autox600/quality/65/crop-from/center/picture.jpeg",
        titre: "mosquée",
        description:
          "Les tapis soignés et l’orientation vers la qibla définissent l’espace intérieur.",
      },
      {
        image: "https://www.arabnews.com/sites/default/files/2020/10/28/2326016-982648127.jpg",
        titre: "mosquée",
        description:
          "Elle est souvent ornée de calligraphies arabes et de motifs géométriques.",
      },
    ],
  ];

  return (
    <>
      <Header />
      <Body />
      <div className="div_globale">
        {box.map((carrer, index) => (
          <div key={index}>
            <Careau carrer={carrer} />
            <div className="image_coeur">
              <FaHeart size={100} color="red" className="coeur" />
              <img
                className="caligraphie"
                src="https://static.vecteezy.com/system/resources/previews/009/463/144/non_2x/islamic-calligraphic-name-of-god-allah-and-name-of-prophet-muhamad-arabic-letter-illustration-free-vector.jpg"
                alt="image caligraphique"
                width="100%"
                height="200px"
              />
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}

export default App;
