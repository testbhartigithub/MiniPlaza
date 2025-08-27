"use client"
import { useState,useEffect } from "react";
import "./ProductListing.css";

const ProductListing=()=>{
    const{products,categories,loading,error,fetchProducts}=useProducts()
    const{addToCart}=useCart()
    const[searchTerm,setSearchTerm]=useState("")
    const[selectedCategory,setSelectedCategory]=useState("")
    
useEffect(()=>{
    fetchProducts()
},[])

const filteredProducts=products.filter((product)=>{
    const matchesSearch=product.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory=selectedCategory===""||product.category===selectedCategory
    return matchesSearch && matchesCategory
})
const handleAddToCart=(product)=>{
    addToCart(product,1)
}
if(loading)
    return <LoadingSpinner/>
if(error)
    return <div className="erro-message">Error:{error}</div>


return (
    <div className="product-listing">
        <div className="filters">
            <input type="text"
            placeholder="Search products here..."
            value={searchTerm}
            onChange={(e)=>setSearchTerm(e.target.value)}
            className="search-input"/>

            <select
            value={selectedCategory}
            onChange={(e)=>setSelectedCategory(e.target.value)} className="category-select">
                <option value="">All Categories</option>
                {categories.map((category)=>(
                    <option key={category} value={category}>
                        {category.chartAt(0).toUpperCase()+category.slice(1)}
                    </option>
                ))}

            </select>
        </div>
        <div className="products-grid">
            {filteredProducts.map((product)=>{
                <div key={product.id} className="product-card">
                    <img src={product.image|| "/placeholder.svg"} alt={product.title} className="product-image"/>
                    <div className="product-info">
                        <h3 className="product-title">{product.title}</h3>
                        <div className="product-rating">
                            <span className="stars">{"★".repeat(Math.floor(product.rating.rate))}</span>
                            <span className="rating-text">({product.rating.count})</span>
            
                        </div>
                        <div className="product-price">${product.price}</div>
                        <button className="add-to-cart-btn" onClick={()=>handleAddToCart(product)}>Add to Cart</button>
                    </div>
                </div>
            })}
        </div>
    </div>
)


}
export default ProductListing;