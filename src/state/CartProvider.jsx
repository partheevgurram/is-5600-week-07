import React, { useReducer, useContext } from 'react';

// Initialize the context
const CartContext = React.createContext();

// Define the default state
const initialState = {
  itemsById: {},
  allItems: [],
};

// Define reducer actions
const ADD_ITEM = 'ADD_ITEM';
const REMOVE_ITEM = 'REMOVE_ITEM';
const UPDATE_ITEM_QUANTITY = 'UPDATE_ITEM_QUANTITY';

// Define the reducer
const cartReducer = (state, action) => {
  const { payload } = action;

  switch (action.type) {
    case ADD_ITEM: {
      const newState = {
        ...state,
        itemsById: {
          ...state.itemsById,
          [payload._id]: {
            ...payload,
            quantity: state.itemsById[payload._id]
              ? state.itemsById[payload._id].quantity + 1
              : 1,
          },
        },
        // Use `Set` to remove all duplicates
        allItems: Array.from(new Set([...state.allItems, payload._id])),
      };
      return newState;
    }

    case REMOVE_ITEM: {
      const updatedItemsById = Object.entries(state.itemsById)
        .filter(([key]) => key !== payload._id)
        .reduce((obj, [key, value]) => {
          obj[key] = value;
          return obj;
        }, {});

      const updatedState = {
        ...state,
        itemsById: updatedItemsById,
        allItems: state.allItems.filter((itemId) => itemId !== payload._id),
      };
      return updatedState;
    }

    case UPDATE_ITEM_QUANTITY: {
      const { _id, quantity } = payload;

      // if item not in cart or quantity invalid, just return state
      if (!state.itemsById[_id] || quantity <= 0) {
        return state;
      }

      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [_id]: {
            ...state.itemsById[_id],
            quantity,
          },
        },
      };
    }

    default:
      return state;
  }
};

// Define the provider
const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Remove an item from the cart
  const removeFromCart = (product) => {
    dispatch({ type: REMOVE_ITEM, payload: product });
  };

  // Add an item to the cart
  const addToCart = (product) => {
    dispatch({ type: ADD_ITEM, payload: product });
  };

  // Update the quantity of an item in the cart
  // Note: we accept a "delta" here (-1 or +1) from the UI,
  // but we dispatch an absolute quantity to the reducer.
  const updateItemQuantity = (productId, delta) => {
    const item = state.itemsById[productId];
    if (!item) return;

    const newQuantity = item.quantity + delta;

    // If quantity goes to 0 or below, remove item from cart
    if (newQuantity <= 0) {
      dispatch({ type: REMOVE_ITEM, payload: { _id: productId } });
      return;
    }

    dispatch({
      type: UPDATE_ITEM_QUANTITY,
      payload: { _id: productId, quantity: newQuantity },
    });
  };

  // Get the total price of all items in the cart
  const getCartTotal = () => {
    return getCartItems().reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  const getCartItems = () => {
    return state.allItems.map((itemId) => state.itemsById[itemId]) ?? [];
  };

  return (
    <CartContext.Provider
      value={{
        cartItems: getCartItems(),
        addToCart,
        removeFromCart,
        updateItemQuantity,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

const useCart = () => useContext(CartContext);

export { CartProvider, useCart };
