import React from 'react';
import NavBar from './NavBar';

const About = () => {
  return (
   <>
    <NavBar></NavBar>;
    <div>
      <ul className="steps steps-vertical">
  <li className="step step-primary">Register</li>
  <li className="step step-primary">Choose plan</li>
  <li className="step">Purchase</li>
  <li className="step">Receive Product</li>
</ul>
    </div>
   
   </>
  );
};

export default About;