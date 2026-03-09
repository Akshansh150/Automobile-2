import React, { useContext, useEffect, useState } from 'react';
import { FaChevronRight, FaChevronDown } from "react-icons/fa";
import Title from '../component/Title';
import { shopDataContext } from '../context/ShopContext';
import Card from '../component/Card';

function Collections() {
  const [showFilter, setShowFilter] = useState(false);
  const { products, search, showSearch } = useContext(shopDataContext);
  const [filterProduct, setFilterProduct] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relavent");

  // Hardcoded categories and subcategories
  const categories = ["Bike", "Car"];
  const subCategoryMap = {
    Bike: ["Xpluse", "KTM", "Royal Enfield", "Duke", "Pulsar", "RS15"],
    Car: ["BMW", "Polo", "Audi", "Mercedes"]
  };

  const toggleCategory = (e) => {
    const value = e.target.value;
    setCategory(prev =>
      prev.includes(value)
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  };

  const toggleSubCategory = (e) => {
    const value = e.target.value;
    setSubCategory(prev =>
      prev.includes(value)
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  };

  const applyFilter = () => {
    let filtered = [...products];

    if (showSearch && search) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category.length > 0) {
      filtered = filtered.filter(item => category.includes(item.category));
    }

    if (subCategory.length > 0) {
      filtered = filtered.filter(item => subCategory.includes(item.subCategory));
    }

    setFilterProduct(filtered);
  };

  const sortProducts = () => {
    let sorted = [...filterProduct];
    switch (sortType) {
      case "low-high":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "high-low":
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        applyFilter();
        return;
    }
    setFilterProduct(sorted);
  };

  useEffect(() => {
    setFilterProduct(products);
  }, [products]);

  useEffect(() => {
    applyFilter();
  }, [category, subCategory, search, showSearch]);

  useEffect(() => {
    sortProducts();
  }, [sortType]);

  return (
    <div className='w-[99vw] min-h-[100vh] bg-gradient-to-l from-[#141414] to-[#0c2025] flex items-start flex-col md:flex-row pt-[70px] overflow-x-hidden z-[2] pb-[110px]'>
      {/* Sidebar */}
      <div className={`md:w-[30vw] lg:w-[20vw] w-[100vw] ${showFilter ? "h-auto" : "h-[100vh]"} p-[5px] border-r-[1px] border-gray-400 text-[#aaf5fa] lg:fixed bg-[#ffbb00]`}>
        <p className='text-[25px] font-semibold text-black flex gap-[5px] items-center cursor-pointer' onClick={() => setShowFilter(prev => !prev)}>
          FILTERS {showFilter ? <FaChevronDown className='text-[18px]  md:hidden' /> : <FaChevronRight className='text-[18px] md:hidden' />}
        </p>

        {/* Categories */}
        <div className={`  pl-5 py-1 mt-4 rounded-md bg-transparent text-black ${showFilter ? "" : "hidden"} md:block`}>
          <p className='text-[18px] text-[#000000]'>CATEGORIES</p>
          <div className='flex flex-col gap-[10px] mt-2'>
            {categories.map((cat, idx) => (
              <label key={idx} className='text-[16px] font-light flex items-center gap-2'>
                <input type="checkbox" value={cat} onChange={toggleCategory} className='w-3 h-3' /> {cat}
              </label>
            ))}
          </div>
        </div>

        {/* Sub-Categories */}
        <div className={`pl-5 py-1 mt-4 rounded-md bg-transparent ${showFilter ? "" : "hidden"} md:block`}>
          <p className='text-[18px] text-[#000000]'>SUB-CATEGORIES</p>
          <div className='flex flex-col gap-[15px] mt-2 text-black '>
            {Object.entries(subCategoryMap).map(([cat, subs]) => (
              <div key={cat}>
                <p className='font-semibold text-[16px]'>{cat}</p>
                <div className='ml-3 mt-1 flex flex-col gap-2'>
                  {subs.map((sub, idx) => (
                    <label key={idx} className='text-[15px] font-light flex items-center gap-2'>
                      <input type="checkbox" value={sub} onChange={toggleSubCategory} className='w-3 h-3' /> {sub}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products Display */}
      <div className='lg:pl-[20%] md:py-[10px] w-full'>
        <div className='md:w-[80vw] w-[100vw] flex justify-between flex-col lg:flex-row lg:px-[50px]'>
          <Title text1={"ALL"} text2={"COLLECTIONS"} />
          <select
            className='bg-slate-600 w-[60%] md:w-[200px] h-[50px] px-[10px] text-white rounded-lg hover:border-[#46d1f7] border-[2px]'
            onChange={(e) => setSortType(e.target.value)}
          >
            <option value="relavent">Sort By: Relevance</option>
            <option value="low-high">Sort By: Low to High</option>
            <option value="high-low">Sort By: High to Low</option>
          </select>
        </div>

        {/* Cards */}
        <div className='lg:w-[80vw] md:w-[60vw] w-[100vw] min-h-[70vh] flex flex-wrap justify-center gap-[30px]'>
          {filterProduct.length === 0 ? (
            <p className='text-white text-lg mt-10'>No products match the filters.</p>
          ) : (
            filterProduct.map((item, index) => (
              <Card key={index} id={item._id} name={item.name} price={item.price} image={item.image1} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Collections;
