import axios from "axios";
import { createContext, useEffect, useState } from "react";

const ProductContext = createContext()
const API = "https://api.pujakaitem.com/api/products"

const ProductProvider = ({children})=>{
    const [ProductData,setProductData] = useState([])

    const getProductData = async(url)=>{
        const res =  await axios.get(url)
        const data =await  res.data
        setProductData(data)
    } 

    useEffect(()=>{
        getProductData(API)
    },[])


    return <ProductContext.Provider value={ProductData}>{children}</ProductContext.Provider>

}

export {ProductContext,ProductProvider}