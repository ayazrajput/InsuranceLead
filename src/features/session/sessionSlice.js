import { createSlice } from "@reduxjs/toolkit"

const getSessionId = () => {
  const key = "session_id"
  let id = localStorage.getItem(key)
  if (!id) {
    id = crypto.randomUUID()
    localStorage.setItem(key, id)
  }
  return id
}

const sessionSlice = createSlice({
  name: "session",
  initialState: {
    sessionId: getSessionId(),
    landingPage: window.location.pathname,
    createdAt: new Date().toISOString(),
  },
  reducers: {},
})

export default sessionSlice.reducer
