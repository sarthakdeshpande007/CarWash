/*import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Customer {

  constructor() { }
}*/

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { CustomerLeaderboard } from '../components/customer/models/customer-leaderboard.model';
import { WashPackage } from '../models/WashPackage';
import { Washer } from '../models/washer.model';
import { FeedbackDTO } from '../models/FeedbackDTO';
import { RatingRequestDTO } from '../models/RatingRequestDTO';
import { WasherRatingDTO } from '../models/WasherRatingDTO';
import { Order } from '../models/Order';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {
  private baseUrl = 'http://localhost:8080/api/customers';
  private paymentbaseUrl = 'http://localhost:8080/api/payments';

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No token found. Please log in.');
    }
    return new HttpHeaders().set('Authorization', `Bearer ${token}`);
  }

  getCustomerProfile(): Observable<any> {
    try {
      const headers = this.getAuthHeaders();
      return this.http.get(`${this.baseUrl}/profile`, { headers });
    } catch (err) {
      return throwError(() => err);
    }
  }

  updateProfile(customer: any): Observable<string> {
    try {
      const headers = this.getAuthHeaders();
      return this.http.put(`${this.baseUrl}/update`, customer, {
        headers,
        responseType: 'text'
      });
    } catch (err) {
      return throwError(() => err);
    }
  }

getFeedback(orderId: number): Observable<FeedbackDTO> {
    return this.http.get<FeedbackDTO>(`${this.baseUrl}/orders/${orderId}/feedback`, {
      headers: this.getAuthHeaders()
    });
  }

  // Submit rating
  submitRating(orderId: number, dto: RatingRequestDTO): Observable<string> {
    return this.http.post(`${this.baseUrl}/orders/${orderId}/rate`, dto, {
      headers: this.getAuthHeaders(),
      responseType: 'text'
    });
  }

  // View all washer ratings
  getAllWasherRatings(): Observable<WasherRatingDTO[]> {
    return this.http.get<WasherRatingDTO[]>(`${this.baseUrl}/washers/ratings`, {
      headers: this.getAuthHeaders()
    });
  }
getAllWashPackages(): Observable<WashPackage[]> {
  const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  return this.http.get<WashPackage[]>(`${this.baseUrl}/view-wash-packages`, { headers });
}


getAllWashers(): Observable<Washer[]> {
  const headers = new HttpHeaders({ 'Authorization': `Bearer ${localStorage.getItem('token')}` });
  return this.http.get<Washer[]>(`${this.baseUrl}/washers/all`, { headers });
}

// initiatePayment(amount: number): Observable<any> {
//   const headers = this.getAuthHeaders();
//   return this.http.post<any>(`${this.baseUrl}/initiate/?amount=${amount}`, {}, { headers });
// }

// initiatePayment(amount: number): Observable<any> {
//   const headers = this.getAuthHeaders(); // assuming this method sets auth headers
//   const url = `http://localhost:8080/api/customers/initiate?amount=${amount}`;
//   return this.http.post<any>(url, {}, { headers });
// }

initiatePayment(amount: number): Observable<any> {
  const headers = this.getAuthHeaders(); // Ensure this includes 'Content-Type': 'application/json'
  const url = 'http://localhost:8082/api/customers/initiate';
  const body = { amount: amount.toString() }; // amount as string, as per your example
  return this.http.post<any>(url, body, { headers });
}



 getLeaderboard(): Observable<CustomerLeaderboard[]> {
    try {
      const headers = this.getAuthHeaders();
          return this.http.get<CustomerLeaderboard[]>(`${this.baseUrl}/washers/leaderboard`, { headers });

    } catch (err) {
      return throwError(() => err);
    }
  }




// placeOrder(order: OrderRequestDTO): Observable<string> {
//     return this.http.post(`${this.baseUrl}/place-order`, order, {
//       headers: this.getAuthHeaders(),
//       responseType: 'text'
//     });
//   }

//   // Get orders filtered by status: unassigned/current/past
//   getOrders(status: string): Observable<any[]> {
//     return this.http.get<any[]>(`${this.baseUrl}/orders?status=${status}`, {
//       headers: this.getAuthHeaders()
//     });
//   }

//   // Update order
//   updateOrder(id: number, order: OrderRequestDTO): Observable<string> {
//     return this.http.put(`${this.baseUrl}/orders/${id}`, order, {
//       headers: this.getAuthHeaders(),
//       responseType: 'text'
//     });
//   }

//   // Delete order
//   deleteOrder(id: number): Observable<string> {
//     return this.http.delete(`${this.baseUrl}/orders/${id}`, {
//       headers: this.getAuthHeaders(),
//       responseType: 'text'
//     });
//   }

// // 

placeOrder(orderData: any): Observable<any> {
  const token = localStorage.getItem('token'); // ✅ get token after login
  const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
  return this.http.post(`${this.baseUrl}/place-order`, orderData, { headers });
}
 
 
// Get orders (returns array of Orders)
getOrders(status: string): Observable<Order[]> {
  return this.http.get<Order[]>(`${this.baseUrl}/orders?status=${status}`, {
    headers: this.getAuthHeaders()
  });
}
 
// Update order -> expect updated Order back
updateOrder(id: number, order: Order): Observable<Order> {
  return this.http.put<Order>(`${this.baseUrl}/orders/${id}`, order, {
    headers: this.getAuthHeaders()
  });
}
 
// Delete order -> if backend returns no body, use void; if it returns message, use string
deleteOrder(id: number): Observable<void> {
  return this.http.delete<void>(`${this.baseUrl}/orders/${id}`, {
    headers: this.getAuthHeaders()
   
  });
}

  deleteProfile(): Observable<string> {
    try {
      const headers = this.getAuthHeaders();
      return this.http.delete(`${this.baseUrl}/delete`, {
        headers,
        responseType: 'text'
      });
    } catch (err) {
      return throwError(() => err);
    }
  }
}
