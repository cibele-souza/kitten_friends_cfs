import { useState, useEffect, ChangeEvent } from 'react'

import CardList from './components/cardlist/cardlist.component.tsx';
import SearchBox from './components/searchbox/searchbox.component.tsx';
import { getData } from './utils/data.utils';

import './App.css'

export type Kitten = {
   id: string;
   name: string;
   email: string;
}

const App = () => {
   const [searchField, setSearchField] = useState('') 
   const [kittens, setKittens] = useState<Kitten[]>([]);
   const [filteredKittens, setFilteredKittens] = useState<Kitten[]>([]);

   useEffect(() => {
      const fetchUsers = async () => {
         const users = await getData<Kitten[]>('https://jsonplaceholder.typicode.com/users');
         setKittens(users)
      }

      fetchUsers();
   } , []);

   useEffect(()=> {
      const newFilteredKittens = kittens.filter((kitten) =>
         kitten.name.toLowerCase().includes(searchField)
      );

      setFilteredKittens(newFilteredKittens);
   }, [kittens, searchField]);

   const onSearchChange = (event: ChangeEvent<HTMLInputElement> ): void => {
      const searchFieldString = event.target.value.toLowerCase();
      setSearchField(searchFieldString)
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
