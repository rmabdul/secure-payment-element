export type PaymentResponse =
  | { status: "success"; transactionId: string }
  | { status: "failure"; reason: string };

  export async function makePayment(token: string) {
    const response = await fetch("/api/make-payment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ token })
    });
  
    return response.json();
  }
  
  
