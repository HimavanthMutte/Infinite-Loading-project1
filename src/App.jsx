import { useState , useEffect } from "react"

import CoinItem from "./components/CoinItem"
import Loader from "./components/Loader"


const App = () => {
  const [page,setPage] = useState(1)
  const [loading,setLoading] = useState(true)
  const [coinsData,setCoinsData] = useState([])

  useEffect(()=>{
    const fetchData = async() =>{
      try {
      setLoading(true)
      const resposne = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=12&page=${page}&sparkline=false`)
      const data = await resposne.json()
      setCoinsData(prev=>[...prev,...data])
      }
      finally {
        setLoading(false)
      }
    } 
    fetchData()
  },[page])

  const handleScroll = () =>{
    if( document.documentElement.scrollTop + window.innerHeight + 1 >= document.documentElement.scrollHeight) {
      console.log("triggered")
      setPage(prev=>prev + 1)
    }
  }

  useEffect(()=>{
    window.addEventListener("scroll",handleScroll)
    return () => {
    window.removeEventListener("scroll", handleScroll)
  }
  },[])

  return (
    <div className="min-h-screen bg-blue-600 py-[60px] px-5">
      <h1 className="text-center text-white font-bold font-sans text-3xl">Bitcoin Cards</h1>
      <div className="w-full mt-5 flex justify-center">
        <ul className="mt-3 bg-white w-[90%] p-3 rounded-sm shadow-lg grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {
            coinsData.map(coin=>{
              return(
              <li key={coin.id} className="border-slate-200 rounded-md shadow-lg h-[200px]">
                <CoinItem name={coin.name} image={coin.image} />
              </li>
              )
            })
          }
        </ul>
      </div>
    </div>
  )
}

export default App