import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

function ShoppingList() {
  // Define the initial list outside of the component
  const threeItems = ["Milk", "Bread", "Eggs"];
  // Use useState to store the list of items
  const [items, setItems] = useState(threeItems);

  const markBought = (index) => {
    // create a new array
    const newItems = [...items];
    const item = newItems[index];
    
    // Check if the item is already marked
    if (!item.startsWith("✓")) {
      newItems[index] = "✓" + item;

      // Update the state
      setItems(newItems);
    };
  };

  const resetList = () => {
    // Set the state back to the threeItems list value
    setItems(threeItems);
  };

  return (
    <>
    <div className='container'>
      <h2>Shopping List</h2>
      <div className='container-shopping-list'>
        <ul>
          {/* .map(), it create a new array on every single element */}
          {items.map((item, index) => (
            <li key={index} className={item.startsWith('✓') ? 'bought' : ''}>{item} {/* this item display in the li */}
              <button className="bought-btn"onClick={()=>markBought(index)}>
                Bought
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button className='reset-btn' onClick={resetList}>
        Reset
      </button>
    </div>
    </>
  )
}

export default ShoppingList
