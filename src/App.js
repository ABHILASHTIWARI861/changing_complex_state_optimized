import React, { useState } from "react";
import App2 from "./App2";

function App() {
  const [touched, settouche] = useState(false);
  // const [head1, first_Name] = useState(" ");
  // const [head2, Sec_Name] = useState(" ");
  const [is_click, set_comp] = useState(false);

  // function update_first_name(event) {
  //   console.log(event.target.value);
  //   var text_val = event.target.value;
  //   first_Name(text_val);
  // }

  // function update_sec_name(event){
  //   var text_val = event.target.value;
  //   Sec_Name(text_val);
  // }

  const [name_me ,set_name]=useState({
    fName:"",
    lName:""
  })



  function updateName(event){
  // var updated_naam=event.target.value;
  // const existing_name=event.target.name;

  // or
   
  const{name:existing_name,value:updated_naam}=event.target;
  set_name(props=>{
  if(existing_name==="fName"){
  return({fName:updated_naam,
          lName:props.lName})
  }
  else if (existing_name==="lName"){
   return({fName:props.fName,
          lName:updated_naam})
  }
  })
  }


  function clicked(event) {
    set_comp(true);
    event.preventDefault();
  }

  function touch() {
    settouche(true);
  }

  function moved() {
    settouche(false);
  }

  return (
    <div className="container">
      <div className="box">
        {is_click?<App2/>:<h1>{"Hello! "+name_me.fName +" "+name_me.lName}</h1>}
        <form onSubmit={clicked}>
          <input onChange={updateName} placeholder="First Name" name="fName" value={name_me.fName} /> <br></br>
          <input onChange={updateName} placeholder="SecName" name="lName" value={name_me.lName} />
          <br />
          <button
            style={{ backgroundColor: touched ? "yellow" : "red" }}
            onMouseEnter={touch}
            onMouseLeave={moved}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
