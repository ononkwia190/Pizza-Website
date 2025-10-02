import React from "react";
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import About from "./components/About";
import PizzaTypes from "./components/PizzaTypes";
import Items from "./components/Items";
import footer from "./components/footer";







class App extends React.Component{
  render(){
    return <div>
      <Navbar/>
      <Carousel/>
    </div>

  }
}

export default App;