import React, { useState, useEffect, useContext } from 'react'
import Nav from '../component/Nav'
import Sidebar from '../component/Sidebar'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'
import { RiDeleteBin6Line } from "react-icons/ri"
import { toast } from 'react-toastify'

function Orders() {
  const [orders, setOrders] = useState([])
  const { serverUrl } = useContext(authDataContext)

  const fetchAllOrders = async () => {
    try {
      const result = await axios.post(serverUrl + '/api/order/list', {}, { withCredentials: true })
      setOrders(result.data.reverse())
    } catch (error) {
      console.log(error)
    }
  }

  const statusHandler = async (e, orderId) => {
    try {
      const result = await axios.post(serverUrl + '/api/order/status', {
        orderId,
        status: e.target.value
      }, { withCredentials: true })
      if (result.data) {
        await fetchAllOrders()
        toast.success("Status updated")
      }
    } catch (error) {
      console.log(error)
      toast.error("Failed to update status")
    }
  }

  const cancelOrderHandler = async (orderId) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return

    try {
      const result = await axios.post(serverUrl + '/api/order/cancel', { orderId }, { withCredentials: true })
      if (result.data.success) {
        toast.success("Order cancelled")
        fetchAllOrders()
      } else {
        toast.error("Failed to cancel order")
      }
    } catch (error) {
      console.log(error)
      toast.error("Error cancelling order")
    }
  }

  const deleteOrderHandler = async (orderId) => {
    if (!window.confirm("Do you want to delete this order?")) return

    try {
      const result = await axios.post(serverUrl + '/api/order/delete', { orderId }, { withCredentials: true })
      if (result.data.success) {
        toast.success("Order deleted")
        fetchAllOrders()
      } else {
        toast.error("Failed to delete order")
      }
    } catch (error) {
      console.log(error)
      toast.error("Error deleting order")
    }
  }

  useEffect(() => {
    fetchAllOrders()
  }, [])

  return (
    <div className='w-[99vw] min-h-[100vh] bg-gradient-to-l from-[#141414] to-[#0c2025] text-white'>
      <Nav />
      <div className='w-full h-full flex items-center lg:justify-start justify-center'>
        <Sidebar />
        <div className='lg:w-[85%] md:w-[70%] h-full lg:ml-[310px] md:ml-[250px] mt-[70px] flex flex-col gap-8 overflow-x-hidden py-12 ml-[100px]'>
          <div className='w-[400px] h-[50px] text-[28px] md:text-[40px] mb-5 text-white'>All Orders List</div>

          {orders.map((order, index) => (
            <div key={index} className='w-[90%] bg-slate-600 rounded-xl flex lg:items-center items-start justify-between flex-col lg:flex-row p-5 gap-5'>

              {/* First Product Image as Thumbnail */}
              {order.items[0]?.image || order.items[0]?.image1 ? (
                <img
                  src={order.items[0].image || order.items[0].image1}
                  alt="product"
                  className='w-[60px] h-[60px] object-cover rounded-lg bg-white'
                />
              ) : (
                <div className='w-[60px] h-[60px] bg-white rounded-lg flex items-center justify-center text-black text-sm'>
                  No Image
                </div>
              )}

              {/* Product Details */}
              <div className='flex flex-col gap-3 text-[#56dbfc] text-sm'>
                {order.items.map((item, idx) => (
                  <div key={idx} className='border-b border-sky-300 pb-2 mb-2'>
                    <p><strong>{item.name.toUpperCase()}</strong> × {item.quantity}</p>
                    <p><span className='text-white'>Product ID:</span> {item.productId || item._id || "N/A"}</p>
                  </div>
                ))}
              </div>

              {/* Shipping Address */}
              <div className='text-green-100 text-[15px]'>
                <p>{order.address.firstName} {order.address.lastName}</p>
                <p>{order.address.street},</p>
                <p>{order.address.city}, {order.address.state}, {order.address.country}, {order.address.pinCode}</p>
                <p>{order.address.phone}</p>
              </div>

              {/* Summary and Payment Info */}
              <div className='text-green-100 text-[15px] flex flex-col gap-1'>
                <p>Items: {order.items.length}</p>
                <p>Method: {order.paymentMethod}</p>
                <p>Payment: {order.payment ? '✅ Done' : '⏳ Pending'}</p>
                <p>Date: {new Date(order.date).toLocaleDateString()}</p>
                <p className='text-[20px] text-white'>₹ {order.amount}</p>
              </div>

              {/* Status Controls */}
              <div className='flex flex-col gap-2 items-start'>
                <select
                  value={order.status}
                  className='px-3 py-2 bg-slate-500 rounded-lg border border-[#96eef3]'
                  onChange={(e) => statusHandler(e, order._id)}
                >
                  <option value="Order Placed">Order Placed</option>
                  <option value="Packing">Packing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>

                {!order.payment && order.status !== "Delivered" && (
                  <button
                    onClick={() => cancelOrderHandler(order._id)}
                    className='bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700 text-sm'
                  >
                    Cancel Order
                  </button>
                )}

                
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Orders
