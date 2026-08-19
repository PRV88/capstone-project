import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  savedAddress: {
    useSaved: true,
    firstName: "Pravin",
    lastName: "Vegare",
    addressLine: "Flat 402, Green Valley Apartments",
    email: "pravin.vegare@example.com",
    city: "Mumbai",
    pin: "400001",
    phone: "9876543210",
    state: "Maharashtra",
    country: "India"
  },
  currentAddress: {
    useSaved: false,
    firstName: "",
    lastName: "",
    addressLine: "",
    email: "",
    city: "",
    pin: "",
    phone: "",
    state: "",
    country: "India"
  }
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateAddress: (state, action) => {
      state.currentAddress = { ...state.currentAddress, ...action.payload };
    },
    toggleUseSavedAddress: (state, action) => {
      const useSaved = action.payload;
      state.savedAddress.useSaved = useSaved;
      if (useSaved) {
        state.currentAddress = { ...state.savedAddress, useSaved: true };
      } else {
        state.currentAddress = {
          useSaved: false,
          firstName: "",
          lastName: "",
          addressLine: "",
          email: "",
          city: "",
          pin: "",
          phone: "",
          state: "",
          country: "India"
        };
      }
    }
  }
});

export const { updateAddress, toggleUseSavedAddress } = userSlice.actions;
export default userSlice.reducer;
