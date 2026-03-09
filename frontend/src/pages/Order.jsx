import React, { useContext, useEffect, useState } from 'react'
import Title from '../component/Title'
import { shopDataContext } from '../context/ShopContext'
import { authDataContext } from '../context/authContext'
import axios from 'axios'

function Order() {
  const [orderData, setOrderData] = useState([])
  const [loading, setLoading] = useState(true)
  const { currency } = useContext(shopDataContext)
  const { serverUrl } = useContext(authDataContext)

  const loadOrderData = async () => {
    setLoading(true)
    try {
      const result = await axios.post(
        `${serverUrl}/api/order/userorder`,
        {},
        { withCredentials: true }
      )

      if (result.data && Array.isArray(result.data)) {
        const allItems = []

        result.data.forEach(order => {
          if (order.items && Array.isArray(order.items)) {
            order.items.forEach(items => {
              allItems.push({
                ...items,
                status: order.status || 'Order Placed',
                payment: order.payment || false,
                paymentMethod: order.paymentMethod || 'COD',
                date: order.date,
              })
            })
          }
        })

        setOrderData(allItems.reverse())
      } else {
        setOrderData([])
      }
    } catch (error) {
      console.error('Error loading orders:', error)
      setOrderData([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadOrderData()
  }, [])

  return (
    <div className="w-[99vw] min-h-screen p-5 pb-40 bg-gradient-to-l from-[#141414] to-[#0c2025]">
      <div className="text-center mt-20">
        <Title text1="MY" text2="ORDER" />
      </div>

      <div className="w-full mt-8 flex flex-col gap-6">
        {loading ? (
          <div className="text-center text-white text-lg">Loading orders...</div>
        ) : orderData.length === 0 ? (
          <div className="text-center text-white text-lg">You have no orders yet.</div>
        ) : (
          orderData.map((item, index) => (
            <div
              key={index}
              className="w-full bg-[#51808048] p-4 md:p-6 rounded-2xl border border-slate-600 relative"
            >
              <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                <img
                  src={item.image1 || 'https://via.placeholder.com/130'}
                  alt={item.name}
                  className="w-[130px] h-[130px] object-cover rounded-md"
                />
                <div className="flex-1 flex flex-col gap-2">
                  <p className="text-xl md:text-2xl font-semibold text-white">{item.name}</p>
                  <div className="flex flex-wrap gap-4 text-[#aaf4e7] text-sm md:text-base">
                    <p>{currency} {item.price}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Payment Method: {item.paymentMethod}</p>
                  </div>
                  <p className="text-[#aaf4e7] text-sm md:text-base">
                    Date: <span className="text-[#e4fbff]">{item.date ? new Date(item.date).toDateString() : 'N/A'}</span>
                  </p>
                </div>

                {/* Status Indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${item.status === 'Delivered' ? 'bg-green-500' : 'bg-yellow-400'}`}></span>
                  <p className="text-white text-sm md:text-base">{item.status}</p>
                </div>

                {/* Track Button */}
                <div className="absolute bottom-4 right-4">
                  <button
                    onClick={loadOrderData}
                    className="px-4 py-2 bg-[#101919] text-white rounded-md hover:bg-slate-700 transition text-xs md:text-sm"
                  >
                    Track Order
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Order
