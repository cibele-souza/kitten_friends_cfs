import { Kitten } from '../../App';

import './card.styles.css'

type CardProps = {
   kitten: Kitten;
}

export const Card = ({ kitten }: CardProps) => {
   const { id, name, email } = kitten
   
   return (
   <div className='card-container'>
      <img src={`https://robohash.org/${id}?set=set4`} />
      <h3>{name}</h3>
      <p>{email}</p>
   </div>
   )
   ;
};



