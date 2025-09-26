// src/App.jsx
import React, { useState } from "react";
import Header from "./components/home_page/header/Header";
import Hero from "./components/home_page/hero/Hero";
import CollectionsHero from "./components/home_page/collectionshero/CollectionsHero";
import FeaturedCollection from "./components/home_page/featuredcollection/FeaturedCollection";
import CategoryPage from "./components/home_page/common/CategoryPage";
import products from "./data/products";
import DiamondsSection from "./components/home_page/diamondssection/DiamondsSection";
import GiftCarousel from "./components/home_page/giftcarousel/GiftCarousel";
import ShapeOfRings from "./components/home_page/shapeofrings/ShapeOfRings";
import "./index.css";
import CustomerReviews from "./components/home_page/customerreviews/CustomerReviews";
import Spotlight from "./components/home_page/spotlight/Spotlight";
import Footer from "./components/home_page/Footer/Footer";
import logo from "./assets/logo_image.png";

export default function App() {
   const [selectedCategory, setSelectedCategory] = useState(null);
const SAMPLE_CARDS = [
  {
    id: 1,
    authorName: "Sophie lee",
    title: "How Technology is Shaping Our World",
    avatar: "/images/avatar.png",   // put these in public/images/
    hero: "/images/hero.png",
    excerpt: "Technology is revolutionizing every aspect of our lives, from how we communicate to how we work .",
    date: "19 Jan 2002",
    link: "#"
  },
  {
    id: 2,
    authorName: "Sophie lee",
    title: "How Technology is Shaping Our World",
    avatar: "/images/avatar.png",
    hero: "/images/hero.png",
    excerpt: "Technology is revolutionizing every aspect of our lives, from how we communicate to how we work .",
    date: "19 Jan 2002",
    link: "#"
  },
  {
    id: 3,
    authorName: "Sophie lee",
    title: "How Technology is Shaping Our World",
    avatar: "/images/avatar.png",
    hero: "/images/hero.png",
    excerpt: "Technology is revolutionizing every aspect of our lives, from how we communicate to how we work .",
    date: "19 Jan 2002",
    link: "#"
  }
];
  // Add more items as needed

    // add more items...
  ;
 

  // when a category is clicked in Header:
  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    // scroll to top to mimic navigation
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header selectedCategory={selectedCategory} onSelectCategory={handleSelectCategory} />
      {/* If user selected ENGAGEMENT, show the CategoryPage below header */}
      {selectedCategory === "ENGAGEMENT" ? (
        <CategoryPage products={products.filter((p) => p.category === "ENGAGEMENT")} />
        
      ) : (
        <>
          <Hero autoplay={true} interval={6000} />
          <CollectionsHero />
          <FeaturedCollection />
          <DiamondsSection />
            <GiftCarousel />
              <ShapeOfRings />
              <CustomerReviews />
             <Spotlight initialData={SAMPLE_CARDS} />
               <Footer logoSrc={logo} />
        </>
      )}
    </>
  );
}



// import Header from "./components/Header";
// import Hero from "./components/Hero";
// import CollectionsHero from "./components/CollectionsHero";
// import Home from "./pages/Home";
// import FeaturedCollection from "./components/FeaturedCollection";


// export default function App(){
//   return (
//     <>
//       <Header />
//       <Hero autoplay={true} interval={6000} />
//       <CollectionsHero />
//       <FeaturedCollection />
//       <main><Home /></main>
//     </>
//   );
// }



