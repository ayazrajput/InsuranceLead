import { configureStore } from "@reduxjs/toolkit"
import sessionReducer from "../features/session/sessionSlice"
import leadReducer from "../features/lead/leadSlice"

export const store = configureStore({
  reducer: {
    session: sessionReducer,
    lead: leadReducer,
  },
})
