import React, { useState } from "react";
import {
  isValidCardNumber,
  isValidExpiry,
  isValidCVC,
  isValidPostal
} from "./validation";

/**
 * Cross-browser safe token generator
 */
function generateToken() {
  return (
    "tok_" +
    Math.random().toString(36).substring(2, 10) +
    Date.now().toString(36)
  );
}

type PaymentFormProps = {
  onChange?: (state: { valid: boolean }) => void;
  onToken?: (token: string) => void;
};

const PaymentForm: React.FC<PaymentFormProps> = ({ onChange, onToken }) => {
  const [values, setValues] = useState({
    cardNumber: "",
    expiry: "",
    cvc: "",
    postal: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isFormValid, setIsFormValid] = useState(false);

  function validateField(name: string, value: string): string {
    switch (name) {
      case "cardNumber":
        return isValidCardNumber(value)
          ? ""
          : "Card number must be 16 digits";
      case "expiry":
        return isValidExpiry(value)
          ? ""
          : "Expiry must be in MM/YY format";
      case "cvc":
        return isValidCVC(value)
          ? ""
          : "CVC must be 3 or 4 digits";
      case "postal":
        return isValidPostal(value)
          ? ""
          : "Postal code is invalid";
      default:
        return "";
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;

    const updatedValues = { ...values, [name]: value };
    const errorMessage = validateField(name, value);
    const updatedErrors = { ...errors, [name]: errorMessage };

    setValues(updatedValues);
    setErrors(updatedErrors);

    const formValid =
      Object.values(updatedValues).every(Boolean) &&
      !Object.values(updatedErrors).some(Boolean);

    setIsFormValid(formValid);
    onChange?.({ valid: formValid });
  }

  function handlePay() {
    console.log("🔥 handlePay clicked");
    if (!isFormValid) return;

    const token = generateToken();
    console.log("🔥 token generated in React:", token);

    // Clear sensitive data immediately
    setValues({
      cardNumber: "",
      expiry: "",
      cvc: "",
      postal: ""
    });

    setErrors({});
    setIsFormValid(false);

    onToken?.(token);
  }

  return (
    <form aria-label="Secure payment form">
      <h2>Payment Details</h2>

      {/* Card Number */}
      <div>
        <label htmlFor="cardNumber">Card Number</label>
        <input
          id="cardNumber"
          name="cardNumber"
          type="text"
          inputMode="numeric"
          placeholder="1234 5678 9012 3456"
          value={values.cardNumber}
          onChange={handleChange}
          aria-invalid={!!errors.cardNumber}
          aria-describedby="cardNumber-error"
        />
        <span id="cardNumber-error" role="alert">
          {errors.cardNumber}
        </span>
      </div>

      {/* Expiry */}
      <div>
        <label htmlFor="expiry">Expiry (MM/YY)</label>
        <input
          id="expiry"
          name="expiry"
          type="text"
          placeholder="MM/YY"
          value={values.expiry}
          onChange={handleChange}
          aria-invalid={!!errors.expiry}
          aria-describedby="expiry-error"
        />
        <span id="expiry-error" role="alert">
          {errors.expiry}
        </span>
      </div>

      {/* CVC */}
      <div>
        <label htmlFor="cvc">CVC</label>
        <input
          id="cvc"
          name="cvc"
          type="password"
          inputMode="numeric"
          placeholder="123"
          value={values.cvc}
          onChange={handleChange}
          aria-invalid={!!errors.cvc}
          aria-describedby="cvc-error"
        />
        <span id="cvc-error" role="alert">
          {errors.cvc}
        </span>
      </div>

      {/* Postal Code */}
      <div>
        <label htmlFor="postal">Postal Code</label>
        <input
          id="postal"
          name="postal"
          type="text"
          placeholder="ZIP / Postal Code"
          value={values.postal}
          onChange={handleChange}
          aria-invalid={!!errors.postal}
          aria-describedby="postal-error"
        />
        <span id="postal-error" role="alert">
          {errors.postal}
        </span>
      </div>

      <button
        type="button"
        onClick={handlePay}
        disabled={!isFormValid}
      >
        Pay
      </button>
    </form>
  );
};

export default PaymentForm;
