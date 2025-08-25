import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ProductState, Product, ProductsResponse } from '../types';
import { productService } from '../services/productService';

const initialState: ProductState = {
  products: [],
  currentProduct: null,
  isLoading: false,
  isLoadingMore: false,
  error: null,
  hasMore: true,
  skip: 0,
  limit: 20,
};

// Async thunks
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ skip = 0, limit = 20 }: { skip?: number; limit?: number }, { rejectWithValue }) => {
    try {
      const response = await productService.getProducts(skip, limit);
      return { ...response, isInitialLoad: skip === 0 };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch products');
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (id: number, { rejectWithValue }) => {
    try {
      const product = await productService.getProductById(id);
      return product;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch product');
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ id, title }: { id: number; title: string }, { rejectWithValue }) => {
    try {
      const updatedProduct = await productService.updateProduct(id, { title });
      return updatedProduct;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to update product');
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetProducts: (state) => {
      state.products = [];
      state.skip = 0;
      state.hasMore = true;
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch products
      .addCase(fetchProducts.pending, (state, action) => {
        const { skip } = action.meta.arg;
        if (skip === 0) {
          state.isLoading = true;
        } else {
          state.isLoadingMore = true;
        }
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        const { products, total, skip, isInitialLoad } = action.payload;
        
        state.isLoading = false;
        state.isLoadingMore = false;
        
        if (isInitialLoad) {
          state.products = products;
        } else {
          state.products = [...state.products, ...products];
        }
        
        state.skip = skip + products.length;
        state.hasMore = state.products.length < total;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.isLoadingMore = false;
        state.error = action.payload as string;
      })
      // Fetch product by ID
      .addCase(fetchProductById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentProduct = action.payload;
        state.error = null;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      // Update product
      .addCase(updateProduct.fulfilled, (state, action) => {
        const updatedProduct = action.payload;
        
        // Update in products list
        const index = state.products.findIndex(p => p.id === updatedProduct.id);
        if (index !== -1) {
          state.products[index] = updatedProduct;
        }
        
        // Update current product if it's the same
        if (state.currentProduct?.id === updatedProduct.id) {
          state.currentProduct = updatedProduct;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const { clearError, resetProducts, clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;
