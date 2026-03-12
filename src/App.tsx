import React, { useState, useEffect } from 'react'
import './App.css'

interface SearchSchema {
  account_id: number,
  avatarfull: string,
  personaname: string,
  last_match_time: Date,
  similarity: number
}

function App() {
  const [searches, setSearches] = useState<SearchSchema[]>()
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const BASE_URL = 'http://localhost:8000'

   const fetchData = async () => {
      setLoading(true)
      try {
        const response = await fetch(`${BASE_URL}/search?q=${searchQuery}`)
        const result = await response.json()

        setSearches(result); 
      } catch(err) {
        console.error("Failed to Fetch: ", err)
      } finally {
        setLoading(false)
      }
    }
    

  useEffect(() => {
    fetchData()
  }, [])


  
  const handleInputChange = (event: any) => {
    setSearchQuery(event.target.value)
  }

  const handleButtonClick = () => {
    fetchData()
  }

  return (
    
    <div>
      <input value={searchQuery} onChange={handleInputChange}/>
      <button onClick={handleButtonClick}>Search</button>
      <p>TEST</p>
      {
          loading ? (
            <p>Fetching searches</p>
          ) : 
          searches && searches.length > 0 && searches?.map(data => (
            <div key={data.account_id}>
              <p>{data?.account_id}</p>
              <p>{data?.personaname}</p>
              <img src={data?.avatarfull} width="100" height="100" />
            </div>
          ))
        
      }
    </div>
  )
}

export default App
