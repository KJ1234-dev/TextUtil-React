import React, {useState} from 'react'



export default function TextForm(props) {
  const handleUpClick=()=>{
    console.log("Uppercase was clicked"+text);
    let newText=text.toUpperCase();
     setText(newText);
      props.showAlert("Converted to Upper Case","success");

  }
  const handleLoClick=()=>{
    console.log("Lowercase was clicked"+text);
    let newText=text.toLowerCase();
     setText(newText);
     props.showAlert("Converted to Lower Case","success");

  }
  const handleclearClick=()=>{
    console.log("Clear Text was clicked");
    let newText="";
    setText(newText);
     props.showAlert("Text Cleared","success");
  }
  const speak = () => {
  let msg = new SpeechSynthesisUtterance();
  msg.text = text;
  window.speechSynthesis.speak(msg);
}
  const handleOnChange=(event)=>{
    console.log("On Change");
    setText(event.target.value);

   

  }
  const [text,setText]=useState('');
//  text="new text";  //wrong way to change the state
 // setText("new text");  //correct way to change the state
  return (
   <>
<div className="container" style={{color:props.mode==='dark'?'white':'black'}}>
    <h1>{props.heading}</h1>
<div className="mb-3">
<textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor:props.mode==='light'?'white':'grey' ,color:props.mode==='dark'?'white':'black'}} id="myBox" rows="8"></textarea>
</div>
<button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to Uppercase</button>
<button className="btn btn-primary mx-1" onClick={handleLoClick}>Convert to Lowercase</button>
<button className="btn btn-primary mx-1" onClick={handleclearClick}>Clear Text</button>
<button type="submit" onClick={speak} className="btn btn-warning mx-2 my-2">Speak</button>
</div>
<div className="cotainer my-3" style={{color:props.mode==='dark'?'white':'black'}}>
  <h2>Your Text Summary</h2>
  <p><b>{text.split(" ").length}</b> words ,   <b>{text.length}</b> characters</p>
  <p> {text.split(" ").length *0.008} Minutes Read</p>
  <h2>Preview</h2>
  <p>{text.length>0?text:"Enter something in the textbox above to preview it here"}</p>
</div>
</>


  )
}
