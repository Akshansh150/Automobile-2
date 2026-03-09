import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { shopDataContext } from '../context/ShopContext'
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import RelatedProduct from '../component/RelatedProduct';
import Loading from '../component/Loading';

function ProductDetail() {
    let {productId} = useParams()
    let {products,currency ,addtoCart ,loading} = useContext(shopDataContext)
    let [productData,setProductData] = useState(false)

    const [image, setImage] = useState('')
  const [image1, setImage1] = useState('')
  const [image2, setImage2] = useState('')
  const [image3, setImage3] = useState('')
  const [image4, setImage4] = useState('')
  const [size, setSize] = useState('')



   const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item)
        console.log(productData)
        setImage1(item.image1)
        setImage2(item.image2)
        setImage3(item.image3)
        setImage4(item.image4)
        setImage(item.image1)

        return null;
      }

    })
  }

  useEffect(() => {
    fetchProductData()
  }, [productId, products])
  return productData ? (
    <div >
        <div className=' w-[99vw] h-[130vh] md:h-[100vh] bg-gradient-to-l from-[#141414] to-[#0c2025] flex items-center justify-start flex-col lg:flex-row gap-[20px]'>
            <div className='lg:w-[50vw] md:w-[90vw] lg:h-[90vh] h-[50vh] mt-[70px] flex items-center justify-center md:gap-[10px] gap-[30px] flex-col-reverse lg:flex-row'>
                <div className='lg:w-[20%] md:w-[80%] h-[10%] lg:h-[80%] flex items-center justify-center gap-[50px] lg:gap-[20px] lg:flex-col flex-wrap '>
                    <div className='md:w-[100px]  w-[50px] h-[50px] md:h-[110px] bg-slate-300 border-[1px] border-[#80808049] rounded-md'>
                        <img src={image1} alt="" className='w-[100%] h-[100%]  cursor-pointer rounded-md' onClick={()=>setImage(image1)}/>
                    </div>
                    <div className='md:w-[100px]  w-[50px] h-[50px] md:h-[110px] bg-slate-300 border-[1px] border-[#80808049] rounded-md'>
                        <img src={image2} alt="" className='w-[100%] h-[100%]  cursor-pointer rounded-md' onClick={()=>setImage(image2)}/>
                    </div>
                    <div className='md:w-[100px]  w-[50px] h-[50px] md:h-[110px] bg-slate-300 border-[1px] border-[#80808049] rounded-md'>
                        <img src={image3} alt="" className='w-[100%] h-[100%]  cursor-pointer rounded-md' onClick={()=>setImage(image3)}/>
                    </div>
                    <div className='md:w-[100px]  w-[50px] h-[50px] md:h-[110px] bg-slate-300 border-[1px] border-[#80808049] rounded-md'>
                        <img src={image4} alt="" className='w-[100%] h-[100%]  cursor-pointer rounded-md' onClick={()=>setImage(image4)}/>
                    </div>

                </div>
                <div className='lg:w-[60%] w-[80%] lg:h-[78%] h-[70%] border-[1px] border-[#80808049] rounded-md  overflow-hidden'>
                    <img src={image} alt="" className=' w-[100%] lg:h-[100%] h-[100%] text-[30px] text-white  text-center rounded-md object-fill ' />
                </div>
            </div>

            <div className='lg:w-[50vw] w-[100vw] lg:h-[75vh] h-[40vh] lg:mt-[80px] flex items-start justify-start flex-col py-[20px] px-[30px] md:pb-[20px] md:pl-[20px] lg:pl-[0px] lg:px-[0px] lg:py-[0px] gap-[10px]'>
                <h1 className='text-[40px] font-semibold text-[aliceblue]'>{productData.name.toUpperCase()}</h1>
                <div className='flex items-center gap-1 '>
                    <FaStar className='text-[20px] fill-[#FFD700]' />
                    <FaStar className='text-[20px] fill-[#FFD700]' />
                    <FaStar className='text-[20px] fill-[#FFD700]' />
                    <FaStar className='text-[20px] fill-[#FFD700]' />
                    <FaStarHalfAlt className='text-[20px] fill-[#FFD700]' />
                    <p className='text-[18px] font-semibold pl-[5px] text-[white]'>(124)</p>
                </div>
                <p className='text-[30px] font-semibold pl-[5px] text-[#ffffff]'>{currency} {productData.price}</p>

                <p className=' w-[80%] md:w-[60%] text-[15px]  pl-[5px] text-[white]'>{productData.description}🚗 Sleek, durable automobile accessory designed for modern vehicles. Easy to install, built for long-lasting performance, and adds a touch of style to your ride</p>
                <div className='flex flex-col gap-[10px] my-[10px] '>
                    
          <div className='flex gap-2'>
            {
              productData.sizes.map((item, index) => (
                <button key={index} className={`border py-2 px-4 bg-slate-300 rounded-md 
                  ${item === size ? 'bg-black text-[#2f97f1] text-[20px]' : ''}`} onClick={() => setSize(item)}  >{item}</button>
              ))
            }
          </div>
           <button className='text-[16px] active:bg-orange-300 cursor-pointer bg-[#ff8800] py-[10px] px-[20px] rounded-3xl mt-[10px] border-[1px] border-[#80808049] text-black shadow-md shadow-black' onClick={()=>addtoCart(productData._id , size)} >{loading? <Loading/> : "Add to Cart"}</button>
                </div>
            <div className='w-[90%] h-[1px] bg-slate-700'></div>
            <div className='w-[80%] text-[16px] text-white '>

          <p>✅ 100% Original Product.</p>
<p>🚚 Vehicle available on Cash on Delivery.</p>
<p>🔄 Easy return and exchange policy within 7 days.</p>

          
            </div>
            </div>


        </div>

        <div className='w-[100%] min-h-[70vh] bg-gradient-to-l from-[#141414] to-[#0c2025] flex items-start justify-start flex-col  overflow-x-hidden'>

            <div className='flex px-[20px] mt-[90px] lg:ml-[80px] ml-[0px]  lg:mt-[0px]  '>

     <p className='border px-5 py-3 text-sm text-white'>
       Description
      </p>
      <p className='border px-5 py-3 text-sm text-white'>
       Reviews (124)
      </p>
     </div>

     <div className='w-[30%] md:h-[65px] h-[220px] bg-[#3336397c] border text-white text-[5px] md:text-[10px]  px-[10px] md:px-[30px] lg:ml-[100px] ml-[20px]'>
        <p className=' flex items-center justify-center '>Upgrade your drive with premium automobile accessories, available now on Automobile_Accessories. Crafted from high-quality, durable materials, they offer enhanced comfort, functionality, and style. Easy to install and built to last, these accessories are a must-have for drivers who value both performance and aesthetics.
      </p>
     </div>

     <RelatedProduct category={productData.category} subCategory={productData.subCategory} currentProductId={productData._id}/>
        </div>
      
    </div>
  ) :<div className='opacity-0'></div>
}

export default ProductDetail
