function ReviewCard({product, manufacturer, videoCode, rating, date}){
 const thumbLink = `https://img.youtube.com/vi/${videoCode}/mqdefault.jpg`
 return(
  <>
   <div className="card">
    <h2>{manufacturer}</h2>
    <h1>{product}</h1>
    <img src={thumbLink}></img>
    <p>Rating: {rating}</p>
    <p>Date Released: {date}</p>
   </div>
  </>
 )
}

export default ReviewCard