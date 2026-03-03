import { useState } from 'react'
import './App.css'
import { Form, Button, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css'; 


const addItem = (newItem, groceryList, setGroceryList, setItem) => {
  console.log('Adding item ' + newItem);
  const nextId = groceryList.length + 1;
  const newItemObject = { id: nextId, name: newItem };

  setGroceryList([...groceryList, newItemObject]);
  setItem('');
}

const removeItem = (id, groceryList, setGroceryList) => {
  console.log('Removing item with id ' + id);
  const newGroceryList = groceryList.filter((item) => item.id !== id);
  setGroceryList(newGroceryList);
}

function App() {
  const [groceryList, setGroceryList] = useState([])
  const [item, setItem] = useState(''); 

  return (
    <>
      <h1>Grocery List</h1>
      <Container>
        <Form> 
          <Form.Label>Enter an item</Form.Label>
          <Form.Control type="text" placeholder="Enter an item" value={item} onChange={(e) => setItem(e.target.value)} />
          <Button variant="primary" onClick={() => addItem(item, groceryList, setGroceryList, setItem)}>+</Button>
        </Form>

      </Container>
      {/* 
      <input type="text" placeholder="Enter an item" value ={item} onChange={(e) => setItem(e.target.value)}/>
      <button onClick={() => addItem(item, groceryList, setGroceryList, setItem)}>+</button>
      */}

      <div className="card">
        <ul>
          {groceryList.map((listItem) => (
            <li key={listItem.id}>{listItem.name} <Button variant="danger" onClick={() => removeItem(listItem.id, groceryList, setGroceryList)}>Remove</Button></li>
            /*You cannot remove by name, so you must remove by id (which is unique for each list item). By putting a function to delete the element by id for every printed out item, we can seamlessly remove any item from the list. */
          ))}
        </ul>
      </div>

    </>
  )
}

export default App
