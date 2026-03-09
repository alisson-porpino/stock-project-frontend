import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { rawMaterialService } from '../services/api';

export const fetchRawMaterials = createAsyncThunk(
  'rawMaterials/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await rawMaterialService.getAll();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch raw materials');
    }
  }
);

export const createRawMaterial = createAsyncThunk(
  'rawMaterials/create',
  async (data, { rejectWithValue }) => {
    try {
      const response = await rawMaterialService.create(data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create raw material');
    }
  }
);

export const updateRawMaterial = createAsyncThunk(
  'rawMaterials/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await rawMaterialService.update(id, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update raw material');
    }
  }
);

export const deleteRawMaterial = createAsyncThunk(
  'rawMaterials/delete',
  async (id, { rejectWithValue }) => {
    try {
      await rawMaterialService.delete(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete raw material');
    }
  }
);

const rawMaterialSlice = createSlice({
  name: 'rawMaterials',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearRawMaterialError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRawMaterials.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRawMaterials.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchRawMaterials.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createRawMaterial.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createRawMaterial.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createRawMaterial.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateRawMaterial.fulfilled, (state, action) => {
        const index = state.items.findIndex(rm => rm.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateRawMaterial.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(deleteRawMaterial.fulfilled, (state, action) => {
        state.items = state.items.filter(rm => rm.id !== action.payload);
      })
      .addCase(deleteRawMaterial.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { clearRawMaterialError } = rawMaterialSlice.actions;
export default rawMaterialSlice.reducer;
