import { Card }  from '../card/card.component.tsx';
import './cardlist.styles.css'
import { Kitten } from '../../App';

type CardListProps = {
   kittens: Kitten[]
}


const CardList = ({ kittens }: CardListProps) => {

   return (
      <div className='card-list-container'>
         {kittens.map((kitten, idx) => {
            return (
               <Card
                  key={`${kitten.id}-${idx}`}
                  kitten={kitten}
               ></Card>
            );
         })}
      </div>
   )

}

export default CardList;