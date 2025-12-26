import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { offersData } from "@/components/constants/StaticData";
import { OfferData } from "@/types/offers";

interface OffersState {
  offers: OfferData[];
  loading: boolean;
  error: string | null;
  selectedOffer: OfferData | null;
}

const initialState: OffersState = {
  offers: [],
  loading: false,
  error: null,
  selectedOffer: null,
};

export const fetchOffers = createAsyncThunk<OfferData[]>(
  "offers/fetchOffers",
  async (_, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return offersData;
    } catch {
      return rejectWithValue("Failed to fetch offers");
    }
  }
);

const offersSlice = createSlice({
  name: "offers",
  initialState,
  reducers: {
    setOffers: (state, action: PayloadAction<OfferData[]>) => {
      state.offers = action.payload;
    },
    setSelectedOffer: (state, action: PayloadAction<OfferData | null>) => {
      state.selectedOffer = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOffers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOffers.fulfilled, (state, action) => {
        state.loading = false;
        state.offers = action.payload;
      })
      .addCase(fetchOffers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});


export const { setOffers, setSelectedOffer, clearError, setLoading } =
  offersSlice.actions;

export default offersSlice.reducer;