import "./Locations.css";
import himachal from "../media/himachalbg.jpg";
import dubai from "../media/dubai.jpg";
import europe from "../media/europebg.jpg";
import kerala from "../media/keralabg.jpg";
import maldives from "../media/himachalbg.jpg";
import rajasthan from "../media/rajasthan.jpg";
import thailand from "../media/thailandbg.jpg";
import goa from "../media/goa.jpg";
import { PackageCard } from "../components/PackageCard";
import { Searchbox } from "../components/Searchbox";
import { useState, useEffect } from "react";

export const Locations = () => {
           
  const packageInfoRow1 = [
    {
      place: "chennai",
      info: "A vibrant city blending historic temples, colonial landmarks, beaches, and rich South Indian culture.",
      img: himachal,
      price: "4000-5000 INR",
    },
    {
      place: "delhi",
      info: "The capital of India, Delhi offers a mix of historic monuments, bustling markets, celebrating landmarks.",
      img: goa,
      price: "4000-5000 INR",
    },
    {
      place: "goa",
      info:"Famous for its sun-kissed beaches, Portuguese heritage, vibrant nightlife, and water sports.",
      img: kerala,
      price: "4000-5000 INR",
    },
    {
      place: "gujrat",
      info:"Known for its cultural heritage, Gir National Park, Rann of Kutch, historic temples, and vibrant festivals.",
      img: rajasthan,
      price:"4000-5000 INR",
    },
    {
      place: "himachal",
      info: "Renowned for its snow-capped mountains, hill stations, adventure sports, and scenic landscapes.",
      img: himachal,
      price: "4000-5000 INR",
    },
    // {
    //   place: "jammu",
    //   info: "",
    //   img: goa,
    //   price: "4000-5000 INR",
    // },
    {
      place: "karnataka",
      info: "Famous for its ancient temples, lush hills, wildlife sanctuaries, palaces, and rich cultural heritage.",
      img: kerala,
      price: "4000-5000 INR",
    },
    {
      place: "rajasthan",
      info: "Known for its royal palaces, desert forts, vibrant culture, colorful festivals, and the Thar Desert.",
      img: rajasthan,
      price: "4000-5000 INR",
    },
    {
      place: "uttarakhand",
      info: "Famous for its Himalayan landscapes, hill stations, pilgrimage sites, rivers, and adventure activities.",
      img: dubai,
      price: "4000-5000 INR",
    },
    {
      place: "dubai",
      info: "Renowned for its luxury shopping, iconic skyscrapers, desert adventures, and modern attractions.",
      img: dubai,
      price: "4000-5000 INR",
    },
    {
      place: "europe",
      info: "Famous for its historic cities, iconic landmarks, rich culture, diverse cuisine, and scenic landscapes.",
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
    // {
    //   place: "Thailand",
    //   info: "",
    //   img: thailand,
    //   price: "4000-5000 INR",
    // },
    // {
    //   place: "Maldives",
    //   info: "",
    //   img: maldives,
    //   price: "4000-5000 INR",
    // },
  ];

  const [searchField, setSearchField] = useState("");
  const [places] = useState(packageInfoRow1);
  const [filteredPlaces, setFilteredPlaces] = useState(places);

  useEffect(() => {
    const newfilteredPlaces = places.filter((place) => {
      return place.place.toLocaleLowerCase().includes(searchField);
    });

    setFilteredPlaces(newfilteredPlaces);
  }, [places, searchField]);

  const handleOnChange = (e) => {
    const search = e.target.value.toLocaleLowerCase();
    setSearchField(search);
  };
  return (
    <>
      <section className="packages">
        <div className="package-container">
          <h2>
            All Locations
          </h2>
          <Searchbox handleOnChange={handleOnChange} />

          <div className="p-row">
            {filteredPlaces.map((element) => {
              return (
                <PackageCard
                  placeName={element.place}
                  img={element.img}
                  info={element.info}
                  price={element.price}
                  location={element.place}
                />
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
