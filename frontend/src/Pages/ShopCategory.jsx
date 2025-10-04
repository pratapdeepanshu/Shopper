import React, { useEffect, useState } from "react";
import "./CSS/ShopCategory.css";
import dropdown_icon from '../Components/Assets/dropdown_icon.png'
import Item from "../Components/Item/Item";
import { Link } from "react-router-dom";

const ShopCategory = (props) => {

  const [allproducts, setAllProducts] = useState([]);
  const [sortOption, setSortOption] = useState('default');
  const [showDropdown, setShowDropdown] = useState(false);

  const fetchInfo = () => { 
    fetch('http://localhost:4000/allproducts') 
            .then((res) => res.json()) 
            .then((data) => setAllProducts(data))
    }

    useEffect(() => {
      fetchInfo();
    }, [])

    const getSortedProducts = () => {
      const categoryProducts = allproducts.filter(item => props.category === item.category);
      
      switch(sortOption) {
        case 'price-low-high':
          return categoryProducts.sort((a, b) => a.new_price - b.new_price);
        case 'price-high-low':
          return categoryProducts.sort((a, b) => b.new_price - a.new_price);
        case 'latest':
          return categoryProducts.sort((a, b) => new Date(b.date) - new Date(a.date));
        default:
          return categoryProducts;
      }
    };

    const handleSortChange = (option) => {
      setSortOption(option);
      setShowDropdown(false);
    };

    const getSortLabel = () => {
      switch(sortOption) {
        case 'price-low-high': return 'Price: Low to High';
        case 'price-high-low': return 'Price: High to Low';
        case 'latest': return 'Latest';
        default: return 'Sort by';
      }
    };
    
  return (
    <div className="shopcategory">
      <img src={props.banner} className="shopcategory-banner" alt="" />
      <div className="shopcategory-indexSort">
        <p><span>Showing 1 - 12</span> out of {getSortedProducts().length} Products</p>
        <div className="shopcategory-sort" onClick={() => setShowDropdown(!showDropdown)}>
          {getSortLabel()} <img src={dropdown_icon} alt="" className={showDropdown ? 'rotated' : ''} />
          {showDropdown && (
            <div className="sort-dropdown">
              <div onClick={() => handleSortChange('default')}>Default</div>
              <div onClick={() => handleSortChange('price-low-high')}>Price: Low to High</div>
              <div onClick={() => handleSortChange('price-high-low')}>Price: High to Low</div>
              <div onClick={() => handleSortChange('latest')}>Latest</div>
            </div>
          )}
        </div>
      </div>
      <div className="shopcategory-products">
        {getSortedProducts().map((item,i) => {
          return <Item id={item.id} key={i} name={item.name} image={item.image}  new_price={item.new_price} old_price={item.old_price}/>;
        })}
      </div>
      <div className="shopcategory-loadmore">
      <Link to='/' style={{ textDecoration: 'none' }}>Explore More</Link>
      </div>
    </div>
  );
};

export default ShopCategory;
