const StepTwo = ({ state, dispatch }) => {
  return (
    <div>
      <h2>Step 2: Account Details</h2>

      <input
        type="text"
        placeholder="Username"
        value={state.formData.username}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "username",
            value: e.target.value,
          })
        }
      />

      <br />

      <input
        type="password"
        placeholder="Password"
        value={state.formData.password}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "password",
            value: e.target.value,
          })
        }
      />

      <br /><br />

      <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
        Back
      </button>

      <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
        Next
      </button>
    </div>
  );
};

export default StepTwo;
