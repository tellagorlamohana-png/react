import React, { useReducer } from "react";
import { formReducer, initialState } from "../reducer/formReducer";
import StepOne from "./StepOne";
import StepTwo from "./StepTwo";
import StepThree from "./StepThree";

const MultiStepForm = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  return (
    <div>
      {state.step === 1 && <StepOne state={state} dispatch={dispatch} />}
      {state.step === 2 && <StepTwo state={state} dispatch={dispatch} />}
      {state.step === 3 && <StepThree state={state} dispatch={dispatch} />}
    </div>
  );
};

export default MultiStepForm;
