import Card from '../card/card.component';
import './cardlist.styles.css'

const CardList = ({ kittens }) => {

   return (
      <div className='card-list-container'>
         {kittens.map(({ name, email, id }, idx) => {   // instead of kittens.map((kitten, idx), we destructure name and email
            return (
               <Card
                  key={`${name}-${idx}`}
                  name={name}
                  email={email}
                  id={id}
               ></Card>
            );
         })}
      </div>
   )

}

export default CardList;