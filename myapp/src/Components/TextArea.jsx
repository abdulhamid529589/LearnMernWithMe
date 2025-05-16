import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/esm/Button';
import React, { useState, useEffect } from 'react';


function TextControlsExample(props) {
    const handleUpClick = () =>{
        console.log("Upercase was clicked " + text);
        let newText = text.toUpperCase();
        setText(newText)
    }

    const handleOnChange = (event) =>{
        console.log("ON Change");
        setText(event.target.value)
    }

    const [text, setText] = useState("Enter text here");
    useEffect(() => {
        setText('Mohammad Abdul Hamid');
    }, []);     // Correct way to change text
  return (
    <>
    <div>
        <Form>
            <h1 className='my-4'>{props.yourmind}</h1>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
            <Form.Label>{props.title}</Form.Label>
            <Form.Control as="textarea" rows={6} value={text} onChange={handleOnChange}/>
        </Form.Group>
        </Form>
        <Button className="btn btn-primary" onClick={handleUpClick}>Convert to Uppercase</Button>
    </div>
    <div className="container my-4">
        <h1>Your content summary</h1>
        <p>{text.split(" ").length} words and {text.length} characters</p>
        <p>{0.004 * text.split(" ").length} Minutes Read</p>
        <h2>Preview</h2>
        <p>{text}</p>
    </div>
    </>
  );
}

export default TextControlsExample;