// Component SearchBox will only be responsible for handling the input,
// not for filtering the results

// TS: Code with ChangeEvent from React:
import { ChangeEvent } from 'react';

import './searchbox.styles.css';

type SearchBoxProps = {
   onChangeHandler: (event: ChangeEvent<HTMLInputElement>) => void;
};

const SearchBox = ({ onChangeHandler }: SearchBoxProps) => {
   return (
      <input
         className='search-box-container'
         type='search'
         placeholder='search kittens'
         onChange={onChangeHandler}
      />
   );
};

export default SearchBox;

/*
// TS: Code with ChangeEventHandler from React:

import { ChangeEventHandler } from 'react';

import './searchbox.styles.css';

type SearchBoxProps = {
   onChangeHandler: ChangeEventHandler<HTMLInputElement>;
};

const SearchBox = ({ onChangeHandler }: SearchBoxProps) => {
   return (
      <input
         className='search-box-container'
         type='search'
         placeholder='search kittens'
         onChange={onChangeHandler}
      />
   );
};

export default SearchBox;
*/
