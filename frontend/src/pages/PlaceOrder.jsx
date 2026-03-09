import React, { useContext, useState } from 'react'
import Title from '../component/Title'
import CartTotal from '../component/CartTotal'
import razorpay from '../assets/Razorpay.jpg'
import { shopDataContext } from '../context/ShopContext'
import { authDataContext } from '../context/authContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Loading from '../component/Loading'

function PlaceOrder() {
  const [method, setMethod] = useState('cod')
  const navigate = useNavigate()
  const { cartItem, setCartItem, getCartAmount, delivery_fee, products } = useContext(shopDataContext)
  const { serverUrl } = useContext(authDataContext)
  const [loading, setLoading] = useState(false)

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    pinCode: '',
    country: '',
    phone: ''
  })

  const onChangeHandler = (e) => {
    const name = e.target.name
    const value = e.target.value
    setFormData(data => ({ ...data, [name]: value }))
  }

  const initPay = (order) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: 'Order Payment',
      description: 'Order Payment',
      order_id: order.id,
      receipt: order.receipt,
      handler: async (response) => {
        const { data } = await axios.post(serverUrl + '/api/order/verifyrazorpay', response, { withCredentials: true })
        if (data) {
          setCartItem({})
          navigate("/order")
        }
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      let orderItems = []

      for (const productId in cartItem) {
        const quantity = cartItem[productId]
        const product = products.find(p => p._id === productId)

        if (product && quantity > 0) {
          orderItems.push({
            _id: product._id,
            name: product.name,
            price: product.price,
            image1: product.image1,
            quantity
          })
        }
      }

      if (orderItems.length === 0) {
        toast.error("Your cart is empty.")
        setLoading(false)
        return
      }

      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivery_fee
      }

      switch (method) {
        case 'cod': {
          const result = await axios.post(serverUrl + "/api/order/placeorder", orderData, { withCredentials: true })
          if (result.data) {
            setCartItem({})
            toast.success("Order Placed")
            navigate("/order")
          } else {
            toast.error("Order Placing Error")
          }
          break
        }

        case 'razorpay': {
          const resultRazorpay = await axios.post(serverUrl + "/api/order/razorpay", orderData, { withCredentials: true })
          if (resultRazorpay.data) {
            initPay(resultRazorpay.data)
            toast.success("Redirecting to payment")
          }
          break
        }

        default:
          break
      }

    } catch (error) {
      console.log("Error placing order:", error)
      toast.error("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='w-[100vw] min-h-[100vh] bg-gradient-to-l from-[#141414] to-[#0c2025] flex items-center justify-center flex-col md:flex-row gap-[50px] relative'>
      <div className='lg:w-[50%] w-[100%] h-[100%] flex items-center justify-center lg:mt-[0px] mt-[90px]'>
        <form onSubmit={onSubmitHandler} className='lg:w-[70%] w-[95%] lg:h-[70%] h-[100%]'>
          <div className='py-[10px]'>
            <Title text1={'DELIVERY'} text2={'INFORMATION'} />
          </div>

          {/* Address Inputs */}
          <div className='w-full flex flex-wrap gap-4 px-2'>
            <input type="text" name="firstName" value={formData.firstName} onChange={onChangeHandler} required placeholder="First Name" className='w-[48%] h-[50px] rounded-md bg-slate-700 placeholder:text-white text-lg px-4' />
            <input type="text" name="lastName" value={formData.lastName} onChange={onChangeHandler} required placeholder="Last Name" className='w-[48%] h-[50px] rounded-md bg-slate-700 placeholder:text-white text-lg px-4' />
            <input type="email" name="email" value={formData.email} onChange={onChangeHandler} required placeholder="Email" className='w-full h-[50px] rounded-md bg-slate-700 placeholder:text-white text-lg px-4' />
            <input type="text" name="street" value={formData.street} onChange={onChangeHandler} required placeholder="Street" className='w-full h-[50px] rounded-md bg-slate-700 placeholder:text-white text-lg px-4' />
            <input type="text" name="city" value={formData.city} onChange={onChangeHandler} required placeholder="City" className='w-[48%] h-[50px] rounded-md bg-slate-700 placeholder:text-white text-lg px-4' />
            <input type="text" name="state" value={formData.state} onChange={onChangeHandler} required placeholder="State" className='w-[48%] h-[50px] rounded-md bg-slate-700 placeholder:text-white text-lg px-4' />
            <input type="text" name="pinCode" value={formData.pinCode} onChange={onChangeHandler} required placeholder="Pin Code" className='w-[48%] h-[50px] rounded-md bg-slate-700 placeholder:text-white text-lg px-4' />
            <input type="text" name="country" value={formData.country} onChange={onChangeHandler} required placeholder="Country" className='w-[48%] h-[50px] rounded-md bg-slate-700 placeholder:text-white text-lg px-4' />
            <input type="text" name="phone" value={formData.phone} onChange={onChangeHandler} required placeholder="Phone" className='w-full h-[50px] rounded-md bg-slate-700 placeholder:text-white text-lg px-4' />
          </div>

          <div className='mt-6 text-right pr-4'>
            <button type='submit' className='bg-[#3bcee848] text-white px-6 py-3 rounded-xl border border-slate-400 hover:bg-[#33a6b0] transition'>
              {loading ? <Loading /> : "PLACE ORDER"}
            </button>
          </div>
        </form>
      </div>

      {/* Cart + Payment Section */}
      <div className='lg:w-[50%] w-[100%] flex flex-col items-center gap-6'>
        <CartTotal />
        <Title text1="PAYMENT" text2="METHOD" />
        <div className='flex gap-6'>
          <button onClick={() => setMethod('razorpay')} className={`w-[150px] h-[50px] rounded-sm ${method === 'razorpay' ? 'border-[5px] border-blue-900' : ''}`}>
            <img src={razorpay} className='w-full h-full object-fill rounded-sm' alt="Razorpay" />
          </button>
          <button onClick={() => setMethod('cod')} className={`w-[200px] h-[50px] bg-gradient-to-t from-[#95b3f8] to-white text-sm px-4 rounded-sm text-[#332f6f] font-bold ${method === 'cod' ? 'border-[5px] border-blue-900' : ''}`}>
            CASH ON DELIVERY
          </button>
        </div>
      </div>
    </div>
  )
}

export default PlaceOrder
