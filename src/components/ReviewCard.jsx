function ReviewCard({ product, manufacturer, videoCode, rating, date }) {
 const thumbLink = `https://img.youtube.com/vi/${videoCode}/mqdefault.jpg`;
 const vidLink = `https://www.youtube.com/watch?v=${videoCode}`;
 const score = !Number(rating) ? "" : rating >= 8 ? "high" : rating >= 5 ? "medium" : "low";
 return (
  <>
   <div className={`card ${score}`}>
    <h2>{manufacturer}</h2>
    <h1>{product}</h1>
    <img src={thumbLink}></img>
    <p>Rating: {rating ?? "None"}</p>
    <p>Review Date: {date}</p>
    <a href={vidLink}>Watch Review Video</a>
   </div>
  </>
 );
}

export default ReviewCard;
