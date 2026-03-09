import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { suggestionService } from '../services/api';

export const fetchSuggestions = createAsyncThunk(
  'suggestions/fetch',
  async (_, { rejectWithValue }) => {
    try {
      const response = await suggestionService.getSuggestions();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch suggestions');
    }
  }
);

const suggestionSlice = createSlice({
  name: 'suggestions',
  initialState: {
    data: null,      // { suggestions: [...], totalValue: number }
    loading: false,
    error: null,
  },
  reducers: {
    clearSuggestions: (state) => {
      state.data = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuggestions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSuggestions.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSuggestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSuggestions } = suggestionSlice.actions;
export default suggestionSlice.reducer;
