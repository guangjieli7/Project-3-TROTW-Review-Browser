import { useState, useEffect } from "react";
import "./App.css";
import ReviewCard from "./components/ReviewCard.jsx";
import SearchBar from "./components/SearchBar.jsx";
import SortReviews from "./components/SortReviews.jsx";
import useFetch from "./hooks/useFetch";

function App() {
 const [query, setQuery] = useState("");
 const [sort, setSort] = useState("date");
 const [order, setOrder] = useState("desc");
 const [visibleCount, setVisibleCount] = useState(15);


 const {data, loading, error, retry, retryCount} = useFetch("https://thereportoftheweekapi.com/api/v1/reports/")
 // Error test
 // const {data, loading, error, retry, retryCount} = useFetch("https://wronglink.com/api/v1/wrongdata/")

 const filteredReviews = (data ?? []).filter((review) => {
  const text = `${review.product ?? ""} ${review.manufacturer ?? ""}`.toLowerCase();
  return review.category === "Running On Empty" && text.includes(query.trim().toLowerCase());
 });

 const sortedReviews = [...filteredReviews].sort((a, b) => {
  const valA = sort === "rating" ? Number(a.rating) : new Date(a.dateReleased).getTime();
  const valB = sort === "rating" ? Number(b.rating) : new Date(b.dateReleased).getTime();
  return order === "asc" ? valA - valB : valB - valA;
 });

 useEffect(() => {
  setVisibleCount(15);
 }, [query, sort, order]);

 const visibleReviews = sortedReviews.slice(0, visibleCount);

 return (
  <>
   {loading && (
    <>
     <p className="status-text">Loading...</p>
     <div className="cardContainer skeleton" aria-busy="true">
      {Array.from({ length: 6 }, (_, i) => (
       <div className="card" key={i} aria-hidden="true" />
      ))}
     </div>
    </>
   )}
   {error && (
    <>
     <p className="status-text">Error: {error}</p>
     <button className="button" onClick={retry}>
      Try again ({retryCount} attempts)
     </button>
    </>
   )}
   {!loading && !error && (
    <div className="flex-row">
     <SearchBar query={query} onChange={setQuery}></SearchBar>
     <SortReviews
      sort={sort}
      onSortChange={setSort}
      order={order}
      onOrderChange={setOrder}
     ></SortReviews>
    </div>
   )}
   {!loading && !error && (
    <>
     <div className="cardContainer">
      {visibleReviews.map((review) => (
       <ReviewCard
        key={review.id}
        product={review.product}
        manufacturer={review.manufacturer}
        videoCode={review.videoCode}
        rating={review.rating}
        date={review.dateReleased}
       ></ReviewCard>
      ))}
     </div>
     {visibleCount < sortedReviews.length && (
      <button className="button" onClick={() => setVisibleCount((count) => count + 15)}>
       Show more
      </button>
     )}
    </>
   )}
  </>
 );
}

export default App;
