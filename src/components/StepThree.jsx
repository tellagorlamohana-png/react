const StepThree = ({ state, dispatch }) => {
  const { name, email, username } = state.formData;

  return (
    <div>
      <h2>Step 3: Review & Submit</h2>

      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Username:</strong> {username}</p>

      <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
        Back
      </button>

      <button onClick={() => dispatch({ type: "SUBMIT_FORM" })}>
        Submit
      </button>
    </div>
  );
};

export default StepThree;
