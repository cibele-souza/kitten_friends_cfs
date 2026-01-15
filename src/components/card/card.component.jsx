import './card.styles.css'

const Card = ({ name, email, id }) => {   // instead of (props), we destructure the props object => name, email
   return (
   <div className='card-container'>
      <img src={`https://robohash.org/${id}?set=set4`} />
      <h3>{name}</h3>
      <p>{email}</p>
   </div>
   )
   ;
};

export default Card;


