import React, { useContext, useState } from 'react';
import Nav from '../component/Nav';
import Sidebar from '../component/Sidebar';
import upload from '../assets/upload image.jpg';
import { authDataContext } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import Loading from '../component/Loading';

function Add() {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Bike");
  const [price, setPrice] = useState("");
  const [subCategory, setSubCategory] = useState("Xpluse");
  const [bestseller, setBestSeller] = useState(false);
  const [loading, setLoading] = useState(false);
  const { serverUrl } = useContext(authDataContext);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("image1", image1);
      formData.append("image2", image2);
      formData.append("image3", image3);
      formData.append("image4", image4);

      const result = await axios.post(`${serverUrl}/api/product/addproduct`, formData, { withCredentials: true });

      toast.success("Product Added Successfully");
      if (result.data) {
        setName("");
        setDescription("");
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice("");
        setBestSeller(false);
        setCategory("Bike");
        setSubCategory("Xpluse");
      }
    } catch (error) {
      console.log(error);
      toast.error("Add Product Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-[100vw] min-h-[100vh] bg-gradient-to-l from-[#141414] to-[#0c2025] text-white overflow-x-hidden relative'>
      <Nav />
      <Sidebar />

      <div className='w-[82%] h-[100%] flex items-center justify-start overflow-x-hidden absolute right-0 bottom-[5%]'>
        <form onSubmit={handleAddProduct} className='w-full md:w-[90%] h-full mt-[70px] flex flex-col gap-[30px] py-[90px] px-[30px] md:px-[60px]'>
          <div className='text-[15px] md:text-[35px]'>ADD PRODUCT</div>

          {/* Image Upload */}
          <div className='w-[80%] flex flex-col gap-[10px]'>
            <p className='text-[10px] md:text-[20px] font-semibold'>Upload Images</p>
            <div className='flex gap-3'>
              {[image1, image2, image3, image4].map((img, i) => (
                <label key={i} htmlFor={`image${i + 1}`} className='w-[65px] h-[65px] md:w-[100px] md:h-[100px] cursor-pointer'>
                  <img src={!img ? upload : URL.createObjectURL(img)} alt='' className='w-full h-full rounded-lg shadow-2xl border-[2px]' />
                  <input type="file" id={`image${i + 1}`} hidden required onChange={(e) => {
                    const setImage = [setImage1, setImage2, setImage3, setImage4][i];
                    setImage(e.target.files[0]);
                  }} />
                </label>
              ))}
            </div>
          </div>

          {/* Name */}
          <div className='w-[80%] flex flex-col gap-[10px]'>
            <p className='text-[20px] md:text-[25px] font-semibold'>Product Name</p>
            <input type="text" placeholder='Type here.......' className='w-full max-w-[600px] h-[40px] rounded-lg border-[2px] bg-slate-600 px-[20px] text-[18px]' onChange={(e) => setName(e.target.value)} value={name} required />
          </div>

          {/* Description */}
          <div className='w-[80%] flex flex-col gap-[10px]'>
            <p className='text-[20px] md:text-[25px] font-semibold'>Product Description</p>
            <textarea placeholder='Type here......' className='w-full max-w-[600px] h-[100px] rounded-lg border-[2px] bg-slate-600 px-[20px] py-[10px] text-[18px]' onChange={(e) => setDescription(e.target.value)} value={description} required />
          </div>

          {/* Category & Subcategory */}
          <div className='w-[80%] flex flex-wrap gap-[30px]'>
            <div className='w-[100%] md:w-[30%] flex flex-col gap-[10px]'>
              <p className='text-[20px] md:text-[25px] font-semibold'>Product Category</p>
              <select className='bg-slate-600 px-[10px] py-[7px] rounded-lg border-[2px]' value={category} onChange={(e) => {
                setCategory(e.target.value);
                setSubCategory(""); // Reset subcategory when main category changes
              }}>
                <option value="Bike">Bike</option>
                <option value="Car">Car</option>
              </select>
            </div>

            <div className='w-[100%] md:w-[30%] flex flex-col gap-[10px]'>
              <p className='text-[20px] md:text-[25px] font-semibold'>Sub-Category</p>
              <select className='bg-slate-600 px-[10px] py-[7px] rounded-lg border-[2px]' value={subCategory} onChange={(e) => setSubCategory(e.target.value)}>
                {category === "Bike" && (
                  <>
                    <option value="Xpluse">Xpluse</option>
                    <option value="KTM">KTM</option>
                    <option value="Royal Enfield">Royal Enfield</option>
                    <option value="Duke">Duke</option>
                    <option value="Pulsar">Pulsar</option>
                    <option value="R15">R15</option>
                  </>
                )}
                {category === "Car" && (
                  <>
                    <option value="BMW">BMW</option>
                    <option value="Polo">Polo</option>
                    <option value="Audi">Audi</option>
                    <option value="Mercedes">Mercedes</option>
                  </>
                )}
              </select>
            </div>
          </div>

          {/* Price */}
          <div className='w-[80%] flex flex-col gap-[10px]'>
            <p className='text-[20px] md:text-[25px] font-semibold'>Product Price</p>
            <input type="number" placeholder='₹ 2000' className='w-full max-w-[600px] h-[40px] rounded-lg border-[2px] bg-slate-600 px-[20px] text-[18px]' onChange={(e) => setPrice(e.target.value)} value={price} required />
          </div>

          {/* Bestseller */}
          <div className='w-[80%] flex items-center gap-[10px]'>
            <input type="checkbox" id='checkbox' className='w-[25px] h-[25px] cursor-pointer' onChange={() => setBestSeller(prev => !prev)} />
            <label htmlFor="checkbox" className='text-[18px] md:text-[22px] font-semibold'>Add to Bestseller</label>
          </div>

          {/* Submit Button */}
          <button className='w-[140px] py-[5px] rounded-xl bg-[#65d8f7] text-black flex items-center justify-center gap-[10px] active:bg-slate-700 active:text-white active:border-[2px] border-white'>
            {loading ? <Loading /> : "Add Product"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Add;

