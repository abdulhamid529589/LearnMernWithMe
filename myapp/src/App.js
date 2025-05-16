import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import NavScrollExample from './Components/Navbar';
import SizesExample from './Components/Form';
import TextControlsExample from './Components/TextArea';
import ResponsiveExample from './Components/Table';

function App() {
  return (
    <div className="App">
      <NavScrollExample about="About Us" wish="Jo Man Mey Ayeee"/>
      <div className="container">
        <SizesExample/>
        <TextControlsExample title="Enter the text to analyze" yourmind="What's on your mind"/>
      </div>
      <ResponsiveExample/>
    </div>
  );
}

export default App;
