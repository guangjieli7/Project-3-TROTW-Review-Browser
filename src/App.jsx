import { useState, useEffect } from 'react'
import './App.css'
import ReviewCard from './components/ReviewCard.jsx'

function App() {
 const [data, setData] = useState(null)
 const [loading, setLoading] = useState(true)
 const [error, setError] = useState(null)

 useEffect(() => {
 fetch("https://thereportoftheweekapi.com/api/v1/reports/")
  .then (res =>
   {if (!res.ok) throw new Error(`Request failed: ${res.status}`)
   return res.json()}
  )
  .then (json => setData(json.reports))
  .catch(err => setError(err.message))
  .finally(() => {setLoading(false)})
  }, [])
 return (
 <>
  {loading && <p>Loading...</p>}
  {error && <p>Error: {error}</p>}
  {!loading && !error && (
   <div className = "cardContainer">
    {data?.filter(review => review.category === "Running On Empty").map(review => 
     <ReviewCard product = {review.product} manufacturer = {review.manufacturer} videoCode = {review.videoCode} rating = {review.rating}></ReviewCard>
    )}
   </div>
  )}
 </>
 )
}

export default App
