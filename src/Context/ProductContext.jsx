import { createContext, useEffect, useState } from "react";
import axios from 'axios'


const AppContext = createContext()
const API = "https://api.pujakaitem.com/api/products"
const AppProvider =  ({children})=>{
    const [data,setData] = useState([])

   const getProducts = async(url)=>{
    const res= await axios.get(url)
    if(res.status === 200){
        const products = await res.data
        setData(products)
    }
   }



    useEffect(()=>{
        getProducts(API)
    },[])

    return <AppContext.Provider value={data}>{children}</AppContext.Provider>
}

export {AppContext,AppProvider}
