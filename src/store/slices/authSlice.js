import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../utils/api";

export const login = createAsyncThunk("auth/login", async(loginData, {rejectWithValue}) => {
    try {
        const res = await api.post("/api/auth/login", loginData);
        localStorage.setItem("token", res?.data?.token);
        return res.data;
    } catch (error) {
        return rejectWithValue(error?.response?.data?.error || "Login failed")
    }
})

const loginSlice = createSlice({
    name: "auth",
    initialState: {
        loading: false,
        error: null,
        user: null
    },
    reducers: {
      logout: (state, action) => {
        state.user = null
      }
    },
    extraReducers: (builder) => {
        builder
          .addCase(login.pending, (state, action) => {
            state.loading = true;
            state.error = null;
          })
          .addCase(login.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload.user;
          })
          .addCase(login.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
          })
    }
})

export default loginSlice.reducer;
export const {logout} = loginSlice.actions;