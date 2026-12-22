import { useState, useEffect } from 'react'
import './App.css'
import ReviewCard from './components/ReviewCard.jsx'
import SearchBar from './components/SearchBar.jsx'

function App() {
 const [data, setData] = useState(null)
 const [loading, setLoading] = useState(true)
 const [error, setError] = useState(null)
 const [query, setQuery] = useState("")

 const filteredReviews = (
  data?.filter((review) => {
   const text = (`${review.product ?? ""} ${review.manufacturer ?? ""}`).toLowerCase()
  return (review.category === "Running On Empty" && text.includes(query.trim().toLowerCase())
 )}))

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
   <SearchBar query={query} onChange={setQuery}></SearchBar>
  )}
  {!loading && !error && (
   <div className = "cardContainer">
    {filteredReviews.map((review) =>
     <ReviewCard
      key = {review.id}  product = {review.product} manufacturer = {review.manufacturer} videoCode = {review.videoCode} rating = {review.rating}>
     </ReviewCard>
    )}
   </div>
  )}
 </>
 )
}

export default App
