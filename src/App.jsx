import { useState } from 'react'
import './App.css'
import {Story} from "./components/Story.jsx";
import my_pic1 from "./assets/img_3.jpeg"
import my_pic2 from "./assets/img_2.jpeg"
import my_pic3 from "./assets/img_1.jpeg"

function Article(){
  return (
      <div>
          <h2 className="title">My Article</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi aperiam dicta earum eos fugit hic illo illum iure iusto modi nemo nostrum odit officia possimus praesentium quaerat reprehenderit similique, tenetur!</p>
        <hr/>
      </div>)
}


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
        <p className="text-center text-success">Bonjour</p>
        <Article/>
        <Article/>
        {/*<img src={my_pic1} alt=""/>*/}
        
        <Story pic={my_pic1} title="My life As a dev" desc="Description of a life As a dev"/>
        <Story pic={my_pic2} title="Why react is easy" desc={'Reasons for using react components'}/>
        <Story pic={my_pic3} title="Django and React " desc={"Creating React components and Django apis "}/>
    </div>
  )
}

export default App

//components
