import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { productMaterialService } from '../services/api';

export const fetchProductMaterials = createAsyncThunk(
  'productMaterials/fetchByProduct',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await productMaterialService.getByProduct(productId);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch materials');
    }
  }
);

export const addProductMaterial = createAsyncThunk(
  'productMaterials/add',
  async ({ productId, data }, { rejectWithValue }) => {
    try {
      const response = await productMaterialService.addMaterial(productId, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to add material');
    }
  }
);

export const updateProductMaterial = createAsyncThunk(
  'productMaterials/update',
  async ({ productId, materialId, data }, { rejectWithValue }) => {
    try {
      const response = await productMaterialService.updateQuantity(productId, materialId, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update quantity');
    }
  }
);

export const removeProductMaterial = createAsyncThunk(
  'productMaterials/remove',
  async ({ productId, materialId }, { rejectWithValue }) => {
    try {
      await productMaterialService.removeMaterial(productId, materialId);
      return materialId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to remove material');
    }
  }
);

const productMaterialSlice = createSlice({
  name: 'productMaterials',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearProductMaterialError: (state) => {
      state.error = null;
    },
    clearProductMaterials: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductMaterials.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductMaterials.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProductMaterials.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addProductMaterial.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(addProductMaterial.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(updateProductMaterial.fulfilled, (state, action) => {
        const index = state.items.findIndex(pm => pm.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateProductMaterial.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(removeProductMaterial.fulfilled, (state, action) => {
        state.items = state.items.filter(pm => pm.rawMaterialId !== action.payload);
      })
      .addCase(removeProductMaterial.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearProductMaterialError, clearProductMaterials } = productMaterialSlice.actions;
export default productMaterialSlice.reducer;
