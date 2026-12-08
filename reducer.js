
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
      return {
        ...state,
        user: {
          ...state.user,
          name: action.payload
        }
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload
      };

    default:
      return state;
  }
}

export default reducer;
