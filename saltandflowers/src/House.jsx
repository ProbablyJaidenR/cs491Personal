import './App.css'
import Room from './Room.jsx'
const House = (props) => (
    <>
      <div>This is a house called {props.name}</div>
      <Room name="bedroom" house={props.name}></Room>
    </>
)

export default House