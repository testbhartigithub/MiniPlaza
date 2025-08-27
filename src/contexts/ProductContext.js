"use client"
import { createContext,useContext,useState,useEffect } from "react";
import {getAllProducts,getProductById,getCategories} from "../services/api"
const ProductContext=createContext()
export const useProducts=()=>{
    const context=useContext(ProductContext)
        if(!context){
            throw new Error("useProdcuts must be used within a productProvider")
    
        }
        return context;
}

export const ProductProvider=({Children})=>{
    const [products,setProducts]=useState([])
    const[categories,setCategories]=useState([])
    const [loading,setLoading]=useState(false)
    const[error,setError]=useState(null)

    const fetchProducts=async()=>{
        try{
            setLoading(true)
            setError(null)
            const data=await getAllProducts()
            setProducts(data)
        }
        catch(err){
            setError("FAILED TO FETCH PRODUCTS")
            console.error("ERROR FETCHING PRODUCTS:",err)

        }
        finally{
            setLoading(false)
        }
    }

    const fetchCatgories=async()=>{
        try{
            const data=await getCategories()
            setCategories(fata)
        }
        catch(err){
            console.error("ERROR FETCHING CATEGORIES:",err)
    }
}
const getProduct=async(id)=>{
    try{
        setLoading(true)
        setError(null)
        const product=await getProductById(id)
        return product
    }
    catch(err){
            setError("FAILED TO FETCH PRODUCTS")
            console.error("ERROR FETCHING PRODUCTS:",err)
            return null

        }
        finally{
            setLoading(false)
        }

}
useEffect(()=>{
    fetchProducts()
    fetchCatgories()
},[])

const value={ products,
    categories,
    loading,
    error,
    fetchProducts,
    getProduct,
    refetch: fetchProducts,
  }

  return <ProductContext.Provider value={value}>{Children}</ProductContext.Provider>
}
