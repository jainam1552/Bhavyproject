import React from "react";
import images from "../../assets/images/Container.png";
import SecondPage from "../../body/secondpage";
import ThierrPage from "../../body/thierrpage";
import thpage from "../../body/thpage";
import Footer from "../../components/Footer/Footer";
import forthpage from "../../body/forthpage";
import fifthpage from "../../body/fifthpage";
import sixthpage from "../../body/sixthpage";
import PrivacyPolicy from "../../body/PrivacyPolicy";

function Home() {
  return (
    <main>
      <h1>Home Page</h1>
      <img src={images} alt="Home" />
      <p>Start shaping your layout here.</p>
      
      <SecondPage />
      <ThierrPage />
      {thpage()}
      {forthpage()}
      

      {fifthpage()}
      {sixthpage()}
      <PrivacyPolicy />
    
      <Footer />
    </main>
  );
}

export default Home;
