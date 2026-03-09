import React, { createContext, useContext, useEffect, useState } from 'react';
import { authDataContext } from './authContext';
import axios from 'axios';
import { userDataContext } from './UserContext';
import { toast } from 'react-toastify';

export const shopDataContext = createContext();

function ShopContext({ children }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [cartItem, setCartItem] = useState({});
  const [loading, setLoading] = useState(false);

  const { serverUrl } = useContext(authDataContext);
  const { userData } = useContext(userDataContext);

  const currency = '₹';
  const delivery_fee = 40;

  // Fetch products from API
  const getProducts = async () => {
    try {
      const result = await axios.get(serverUrl + "/api/product/list");
      setProducts(result.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Add product to cart
  const addtoCart = async (itemId) => {
    let cartData = structuredClone(cartItem);

    if (cartData[itemId]) {
      cartData[itemId] += 1;
    } else {
      cartData[itemId] = 1;
    }

    setCartItem(cartData);

    if (userData) {
      setLoading(true);
      try {
        await axios.post(serverUrl + "/api/cart/add", { itemId }, { withCredentials: true });
        toast.success("Product Added");
      } catch (error) {
        console.error(error);
        toast.error("Add Cart Error");
      } finally {
        setLoading(false);
      }
    }
  };

  // Fetch user's cart
  const getUserCart = async () => {
    try {
      const result = await axios.post(serverUrl + '/api/cart/get', {}, { withCredentials: true });
      setCartItem(result.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Update quantity in cart
  const updateQuantity = async (itemId, quantity) => {
    let cartData = structuredClone(cartItem);
    cartData[itemId] = quantity;
    setCartItem(cartData);

    if (userData) {
      try {
        await axios.post(serverUrl + "/api/cart/update", { itemId, quantity }, { withCredentials: true });
      } catch (error) {
        console.error(error);
      }
    }
  };

  // Total quantity of items in cart
  const getCartCount = () => {
    let totalCount = 0;
    for (const itemId in cartItem) {
      if (cartItem[itemId] > 0) {
        totalCount += cartItem[itemId];
      }
    }
    return totalCount;
  };

  // Total price of items in cart
  const getCartAmount = () => {
    let totalAmount = 0;
    for (const itemId in cartItem) {
      const product = products.find(p => p._id === itemId);
      if (product && cartItem[itemId] > 0) {
        totalAmount += product.price * cartItem[itemId];
      }
    }
    return totalAmount;
  };

  useEffect(() => {
    getProducts();
  }, []);

  useEffect(() => {
    getUserCart();
  }, []);

  const value = {
    products,
    currency,
    delivery_fee,
    getProducts,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cartItem,
    setCartItem,
    addtoCart,
    updateQuantity,
    getCartCount,
    getCartAmount,
    loading
  };

  return (
    <shopDataContext.Provider value={value}>
      {children}
    </shopDataContext.Provider>
  );
}

export default ShopContext;
