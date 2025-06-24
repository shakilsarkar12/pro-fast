import { useRef } from "react";

const EnterCode = () => {
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (!/^[0-9]?$/.test(value)) return;

    // Set value
    inputs.current[index].value = value;

    // Move to next input if value exists
    if (value && index < 5) {
      inputs.current[index + 1].focus();
    }

    // Move to previous on backspace if empty
    if (
      !value &&
      e.nativeEvent.inputType === "deleteContentBackward" &&
      index > 0
    ) {
      inputs.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = inputs.current.map((input) => input.value).join("");
    console.log("Entered Code:", code);
    // TODO: handle verify logic
  };

  return (
    <div className="flex items-center justify-center bg-white px-4 py-8  font-medium">
      <div className="max-w-sm w-full space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-black">Enter Code</h2>
          <p className="text-gray-600">
            Enter 6 digit code that we sent in your email address
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex justify-between gap-2">
            {Array.from({ length: 6 }).map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                className="input focus:outline-none focus:border-primary focus:shadow-none"
                onChange={(e) => handleChange(e, index)}
                ref={(el) => (inputs.current[index] = el)}
              />
            ))}
          </div>

          <button
            type="submit"
            className="btn w-full bg-lime-300 text-black hover:bg-lime-400 border-none"
          >
            Verify Code
          </button>
        </form>
      </div>
    </div>
  );
};

export default EnterCode;
