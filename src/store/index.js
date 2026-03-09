import { configureStore } from '@reduxjs/toolkit';
import productReducer from './productSlice';
import rawMaterialReducer from './rawMaterialSlice';
import productMaterialReducer from './productMaterialSlice';
import suggestionReducer from './suggestionSlice';

const store = configureStore({
  reducer: {
    products: productReducer,
    rawMaterials: rawMaterialReducer,
    productMaterials: productMaterialReducer,
    suggestions: suggestionReducer,
  },
});

export default store;
