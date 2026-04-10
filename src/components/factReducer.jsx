export const initialValue = {
  loading: false,
  fact: "",
  error: false,
};

export const factReducer = (state, action) => {
  switch (action.type) {
    case "start_fetching":
      return { loading: true, fact: "", error: false };
    case "fetched":
      return { loading: false, fact: action.data, error: false };
    case "error_happened":
      return { loading: false, fact: "", error: true };

    default:
      return state;
  }
};
