const StepOne = ({ state, dispatch }) => {
  return (
    <div>
      <h2>Step 1: Personal Details</h2>

      <input
        type="text"
        placeholder="Name"
        value={state.formData.name}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "name",
            value: e.target.value,
          })
        }
      />

      <br />

      <input
        type="email"
        placeholder="Email"
        value={state.formData.email}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "email",
            value: e.target.value,
          })
        }
      />

      <br /><br />

      <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
        Next
      </button>
    </div>
  );
};

export default StepOne;
