import { useState, useEffect } from 'react'
import './App.css'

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
  .finally(() => {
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
  <ul>
   {data?.map(review => <li key={review.id}>{review.product}: {review.rating}</li>)}
  </ul>
  )}
 </>
 )
}

export default App
