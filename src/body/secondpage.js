import React from 'react'
import images from "../assets/images/image2.png";

function secondpage() {
  return (
    <div>
      <h1>Success stories</h1>
      <p>Discover the startups and campaigns that changed everything. From first dollar to series funding, see how founders built their dreams on FundLaunch.</p>
      <img src={images} alt="Second" />
      <p>Continue your journey here.</p>
    </div>
  )
}

export default secondpage
