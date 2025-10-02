import React, { Component } from "react";
import Items from "./Items";

class PizzaTypes extends React.Component {
    render(){
        return <div>
           <h1>Pizza Types</h1>
            <Items/>
             <Items/>
              <Items/>
               <Items/>
        </div>;
    }
    
  
}

export default PizzaTypes;

