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
        setText('new text');
    }, []);     // Correct way to change text
  return (
    <div>
        <Form>
            <h1>{props.yourmind}</h1>
        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
            <Form.Label>{props.title}</Form.Label>
            <Form.Control as="textarea" rows={6} value={text} onChange={handleOnChange}/>
        </Form.Group>
        </Form>
        <Button className="btn btn-primary" onClick={handleUpClick}>Convert to Uppercase</Button>
    </div>
  );
}

export default TextControlsExample;