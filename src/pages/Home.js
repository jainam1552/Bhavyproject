import React from "react";
import images from "../Images/Container.png";
import SecondPage from "../body/secondpage";
import ThierrPage from "../body/thierrpage";
import Footer from "../Foter/Foter";

function Home() {
  return (
    <main>
      <h1>Home Page</h1>
      <img src={images} alt="Home" />
      <p>Start shaping your layout here.</p>
      <SecondPage />
      <ThierrPage />
      <Footer />

     
    </main>
  );
}

export default Home;
