
const initialState = {
  user: {
    name: "Alex",
    email: "alex@example.com"
  },
  loading: false
};

function reducer(state = initialState, action) {
  switch (action.type) {
    case "UPDATE_USER":
      // Directly mutating the existing state
      state.user.name = action.payload;
      return state;

    case "SET_LOADING":
      state.loading = action.payload;
      return state;

    default:
      return state;
  }
}

export default reducer;
