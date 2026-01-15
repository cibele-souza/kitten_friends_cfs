import { useState, useEffect } from 'react'

import CardList from './components/cardlist/cardlist.component';
import SearchBox from './components/searchbox/searchbox.component';

import './App.css'


const App = () => {
   const [kittens, setKittens] = useState([]);
   const [filteredKittens, setFilteredKittens] = useState([]);

   useEffect(() => {
      fetch('https://jsonplaceholder.typicode.com/users')
         .then((response) => response.json())
         .then((data) => {
            setKittens(data);
            setFilteredKittens(data);
         }); // changes the state -> triggers re-render of App()
   }, []);

   const onSearchChange = (event) => {
      const searchString = event.target.value.toLowerCase();
      const newFilteredKittens = kittens.filter((kitten) =>
         kitten.name.toLowerCase().includes(searchString)
      );
      setFilteredKittens(newFilteredKittens);
   }

   return (
      <div className='app-container'>
         <h1 className='app-title'>Kitten Friends</h1>
         <SearchBox onChangeHandler={onSearchChange} />
         <CardList kittens={filteredKittens} />
      </div>
   );
};

export default App
