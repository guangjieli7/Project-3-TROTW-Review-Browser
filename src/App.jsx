import { useState, useEffect } from 'react'
import './App.css'
import ReviewCard from './components/ReviewCard.jsx'
import SearchBar from './components/SearchBar.jsx'
import SortReviews from './components/SortReviews.jsx'

function App() {
 const [data, setData] = useState(null)
 const [loading, setLoading] = useState(true)
 const [error, setError] = useState(null)
 const [query, setQuery] = useState("")
 const [sort, setSort] = useState("rating")
 const [order, setOrder] = useState("desc")
 const [visibleCount, setVisibleCount] = useState(15)

 const filteredReviews = (
  (data ?? []).filter((review) => {
   const text = (`${review.product ?? ""} ${review.manufacturer ?? ""}`).toLowerCase()
  return (review.category === "Running On Empty" && text.includes(query.trim().toLowerCase())
 )}))

 const sortedReviews = (
  [...filteredReviews].sort((a, b) => {
   const valA = sort === "rating" ? Number(a.rating) : new Date(a.dateReleased).getTime()
   const valB = sort === "rating" ? Number(b.rating) : new Date(b.dateReleased).getTime()
  return order === "asc" ? valA - valB : valB - valA
  })
 )

 useEffect(() => {setVisibleCount(15)}, [query, sort, order])

 const visibleReviews = sortedReviews.slice(0, visibleCount)

 useEffect(() => {
 fetch("https://thereportoftheweekapi.com/api/v1/reports/")
  .then (res =>
   {if (!res.ok) throw new Error(`Request failed: ${res.status}`)
   return res.json()}
  )
  .then (json => setData(json.reports))
  .catch(err => setError(err.message))
  .finally(() => {
   // Test loading
   //setTimeout(() => 
    setLoading(false)
   //, 0)
   })
  }, [])
 return (
 <>
  {loading && <p>Loading...</p>}
  {error && <p>Error: {error}</p>}
  {!loading && !error && (
   <div className='flex-row'>
    <SearchBar query = {query} onChange = {setQuery}></SearchBar>
    <SortReviews sort = {sort} onSortChange = {setSort} order = {order} onOrderChange = {setOrder}></SortReviews>
   </div>
  )}
  {!loading && !error && (
   <>
    <div className = "cardContainer">
     {visibleReviews.map((review) =>
      <ReviewCard
       key = {review.id}
       product = {review.product}
       manufacturer = {review.manufacturer}
       videoCode = {review.videoCode}
       rating = {review.rating}
       date = {review.dateReleased}>
      </ReviewCard>
     )}
    </div>
    {visibleCount < sortedReviews.length && (
     <button className = "load-button" onClick={() => setVisibleCount((count) => count + 15)}>Show more</button>
    )}
   </>
  )}
 </>
 )
}

export default App
