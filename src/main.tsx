import React from "react";
import { createRoot } from "react-dom/client";
import PaymentForm from "./PaymentForm";
import "./payment-element.css";

class SecurePaymentElement extends HTMLElement {
  private root: any;

  connectedCallback() {
    const mount = document.createElement("div");
    this.appendChild(mount);

    this.root = createRoot(mount);

    this.root.render(
      <PaymentForm
        onToken={(token) => {
          console.log("🧩 WebComponent dispatching token:", token);

          this.dispatchEvent(
            new CustomEvent("token", {
              detail: token,
              bubbles: true,
              composed: true
            })
          );
        }}
        onChange={(state) => {
          console.log("🧩 WebComponent dispatching change:", state);

          this.dispatchEvent(
            new CustomEvent("change", {
              detail: state,
              bubbles: true,
              composed: true
            })
          );
        }}
      />
    );
  }

  disconnectedCallback() {
    this.root?.unmount();
  }
}

customElements.define(
  "secure-payment-element",
  SecurePaymentElement
);
