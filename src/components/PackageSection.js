// import "./PackageSection.css";
// import { Link } from "react-router-dom";
// import { PackageCard } from "./PackageCard";
// import himachal from "../media/himachalbg.jpg";
// import dubai from "../media/dubai.jpg";
// import europe from "../media/europebg.jpg";
// import kerala from "../media/keralabg.jpg";
// import maldives from "../media/himachalbg.jpg";
// import rajasthan from "../media/rajasthan.jpg";
// import thailand from "../media/thailandbg.jpg";
// import goa from "../media/goa.jpg";

// export const PackageSection = () => {
//   const packageInfoRow1 = [
//     {
//       place: "himachal",
//       info: "Renowned for its snow-capped mountains,hill stations, adventure sports,and scenic landscapes.",
//       img: himachal,
//       price: "4000-5000 INR",
//     },
//     {
//       place: "goa",
//       info: "Famous for its sun-kissed beaches,Portuguese heritage,vibrant nightlife,and water sports.So love & like your life.",     
//       img: goa,
//       price: "4000-5000 INR",
//     },
//     {
//       place: "kerala",
//       info: "Known as “God’s Own Country,” famous for its backwaters, lush greenery, beaches, and Ayurvedic traditions.",
//       img: kerala,
//       price: "4000-5000 INR",
//     },
//     {
//       place: "rajasthan",
//       info: "Known for its majestic forts, royal palaces, desert landscapes,culture and colorful festivals",
//       img: rajasthan,
//       price: "4000-5000 INR",
//     },
//   ];
//   const packageInfoRow2 = [
//     {
//       place: "dubai",
//       info: "Renowned for its luxury shopping,iconic skyscrapers,desert adventures,and modern attractions.",
//       img: dubai,
//       price: "4000-5000 INR",
//     },
//     {
//       place: "europe",
//       info: "Famous for its historic cities,iconiclandmarks, rich culture,diverse cuisineand sceniclandscapes.",
//       img: europe,
//       price: "4000-5000 INR",
//     },
//     {
//       place: "thailand",
//       info: "Known for its tropical beachesornate templesvibrantmarkets, rich culture, and bustling nightlife.",
//       img: thailand,
//       price: "4000-5000 INR",
//     },
//     {
//       place: "maldives",
//       info: "Famous for its pristine beaches, crystal-clear waters, luxury resorts, and  vibrant marine life.",
//       img: maldives,
//       price: "4000-5000 INR",
//     },
//   ];
//   return (
//     <>
//       <div className="container3">
//         <section className="packages" id="packages">
//           <h1>Best Destinations</h1>
//           <div className="outerbox">
//             <h2>
//               Domestic Locations
              
//             </h2>
//             <div className="row1">
//               {packageInfoRow1.map((element) => {
//                 return (
//                   <PackageCard
//                     placeName={element.place}
//                     img={element.img}
//                     info={element.info}
//                     price={element.price}
//                     location={element.place}
//                   />
//                 );
//               })}
//             </div>
//             <h2>International Locations              
//             </h2>
//             <div className="row2">
//               {packageInfoRow2.map((element) => {
//                 return (
//                   <PackageCard
//                     placeName={element.place}
//                     img={element.img}
//                     info={element.info}
//                     price={element.price}
//                     location={element.place}
//                   />
//                 );
//               })}
//             </div>
//             <div className="morebtn">
//               <Link to="/locations">
//                 <button className="more-btn">Explore all</button>
//               </Link>
//             </div>
//           </div>
//         </section>
//       </div>
//     </>
//   );
// };

import "./PackageSection.css";
import { Link } from "react-router-dom";
import { PackageCard } from "./PackageCard";
import himachal from "../media/himachalbg.jpg";
import dubai from "../media/dubai.jpg";
import europe from "../media/europebg.jpg";
import kerala from "../media/keralabg.jpg";
import maldives from "../media/himachalbg.jpg";
import rajasthan from "../media/rajasthan.jpg";
import thailand from "../media/thailandbg.jpg";
import goa from "../media/goa.jpg";

export const PackageSection = () => {
  const packageInfoRow1 = [
    {
      place: "himachal",
      info: "Renowned for its snow-capped mountains, hill stations, adventure sports, and scenic landscapes.",
      img: himachal,
      price: "4000-5000 INR",
    },
    {
      place: "goa",
      info: "Famous for its sun-kissed beaches, Portuguese heritage, vibrant nightlife, and water sports.",
      img: goa,
      price: "4000-5000 INR",
    },
    {
      place: "kerala",
      info: "Known as “God’s Own Country,” famous for its backwaters, lush greenery, beaches, and Ayurvedic traditions.",
      img: kerala,
      price: "4000-5000 INR",
    },
    {
      place: "rajasthan",
      info: "Known for its majestic forts, royal palaces, desert landscapes, culture and colorful festivals.",
      img: rajasthan,
      price: "4000-5000 INR",
    },
  ];

  const packageInfoRow2 = [
    {
      place: "dubai",
      info: "Renowned for its luxury shopping, iconic skyscrapers, desert adventures, and modern attractions.",
      img: dubai,
      price: "4000-5000 INR",
    },
    {
      place: "europe",
      info: "Famous for its historic cities, iconic landmarks, rich culture, diverse cuisine and scenic landscapes.",
      img: europe,
      price: "4000-5000 INR",
    },
    {
      place: "thailand",
      info: "Known for its tropical beaches, ornate temples, vibrant markets, rich culture, and bustling nightlife.",
      img: thailand,
      price: "4000-5000 INR",
    },
    {
      place: "maldives",
      info: "Famous for its pristine beaches, crystal-clear waters, luxury resorts, and vibrant marine life.",
      img: maldives,
      price: "4000-5000 INR",
    },
  ];

  return (
    <div className="container3">
      <section className="packages" id="packages">
        <h1>Best Destinations</h1>
        <div className="outerbox">
          <h2>Domestic Locations</h2>
          <div className="row1">
            {packageInfoRow1.map((element, index) => (
              <PackageCard
                key={index}
                placeName={element.place}
                img={element.img}
                info={element.info}
                price={element.price}
                location={element.place}
              />
            ))}
          </div>

          <h2>International Locations</h2>
          <div className="row2">
            {packageInfoRow2.map((element, index) => (
              <PackageCard
                key={index}
                placeName={element.place}
                img={element.img}
                info={element.info}
                price={element.price}
                location={element.place}
              />
            ))}
          </div>

          <div className="morebtn">
            <Link to="/locations">
              <button className="more-btn">Explore all</button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
