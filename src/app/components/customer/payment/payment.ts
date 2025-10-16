// import { Component } from '@angular/core';
// import { CustomerService } from '../../../services/customer';
// import { FormsModule } from '@angular/forms';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-payment',
//   templateUrl: './payment.html',
//   styleUrls: ['./payment.scss'],
//   standalone: true,
//   imports: [CommonModule, FormsModule]
// })
// export class PaymentComponent {
//   amount: number = 0;
//   message: string = '';

//   constructor(private customerService: CustomerService) {}

//   payNow() {
//     if (this.amount <= 0) {
//       this.message = 'Enter a valid amount.';
//       return;
//     }

//     this.customerService.payForWash(this.amount).subscribe({
//       next: (res) => {
//         this.message = 'Payment initiated successfully!';
//         console.log('Razorpay Response:', res);
//         // You can parse res to show order_id, etc.
//       },
//       error: (err) => {
//         this.message = 'Payment failed: ' + err.message;
//         console.error(err);
//       }
//     });
//   }
// }

import { Component } from '@angular/core';
import { CustomerService } from '../../../services/customer';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
 
declare var Razorpay: any;
 
@Component({
  selector: 'app-payment',
  templateUrl: './payment.html',
  styleUrls: ['./payment.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class PaymentComponent {
  amount: number = 0;
 
  constructor(private customerService: CustomerService) {}
 
  payNow() {
    if (!this.amount || this.amount <= 0) {
      alert('Please enter a valid amount');
      return;
    }
 
    this.customerService.initiatePayment(this.amount).subscribe({
      next: (res: any) => {
        console.log('Payment initiation response:', res);
 
        const options: any = {
          key: res.key, // ✅ Razorpay key from backend
          amount: res.amount, // in paise
          currency: res.currency,
          name: 'Car Wash Service',
          description: 'Wash Booking Payment',
          order_id: res.orderId, // ✅ Razorpay order ID
          handler: (response: any) => {
            console.log('Payment successful:', response);
            alert('✅ Payment successful! Payment ID: ' + response.razorpay_payment_id);
 
            // Optional: Send response to backend for verification
            // this.customerService.verifyPayment(response).subscribe(...)
          },
          prefill: {
            name: 'Demo User',
            email: 'demo@example.com',
            contact: '9999999999'
          },
          theme: {
            color: '#3399cc'
          }
        };
 
        const rzp = new Razorpay(options);
        rzp.open();
      },
      error: (err) => {
        console.error('Payment initiation failed:', err);
        alert('❌ Could not initiate payment');
      }
    });
  }
}