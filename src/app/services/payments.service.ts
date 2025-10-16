import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

// Request DTO for initiating payment
export interface PaymentRequest {
  amount: number; // in rupees
}

// Response DTO from backend
export interface PaymentInitResponse {
  orderId?: string;
  amount?: number;   // in paise (Razorpay expects this)
  currency?: string; // e.g., 'INR'
  key?: string;      // Razorpay public key
  error?: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentsService {

  // Change to your backend base URL
  private baseUrl = 'http://localhost:8080/api/payments';

  constructor(private http: HttpClient) {}

  /**
   * Initiates a payment by calling the backend /initiate endpoint.
   * @param amount Amount in rupees
   */
  initiatePayment(amount: number): Observable<PaymentInitResponse> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const body: PaymentRequest = { amount };
    return this.http.post<PaymentInitResponse>(
      `${this.baseUrl}/initiate`,
      body,
      { headers }
    );
  }

  /**
   * Verifies a payment by sending Razorpay's response to the backend /verify endpoint.
   * Backend returns plain text like "Payment verified successfully".
   * @param payload Object containing razorpay_order_id, razorpay_payment_id, razorpay_signature
   */
  verifyPayment(payload: {
    razorpay_order_id: string;
    razorpay_payment_id: string;
    razorpay_signature: string;
  }): Observable<string> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<string>(
      `${this.baseUrl}/verify`,
      payload,
      { headers, responseType: 'text' as 'json' } // ✅ Fix: tells Angular to expect plain text
    );
  }
}