import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container } from 'react-bootstrap';

const Form_bootstrap = () => {
  return (
    <Container>
        <h2>Conact Form</h2>
        <Form style={{width:0}}>
            <Form.Group classname = 'mb-3'>
            <FormLabel>Name</FormLabel>
            <Form.Control type='text' placeholder = 'Enter your Name'></Form.Control>
            </Form.Group>

            <Form.Group classname = 'mb-3'>
            <FormLabel>Name</FormLabel>
            <Form.Control type='text' placeholder = 'Enter your Name'></Form.Control>
            </Form.Group>

            <Form.Group classname = 'mb-3'>
            <FormLabel>Name</FormLabel>
            <Form.Control type='text' placeholder = 'Enter your Name'></Form.Control>
            </Form.Group>
            <Button type = 'sumbit' variant = 'primary'>Send</Button>
        </Form>
    </Container>
  )
}

export default Form_bootstrap
