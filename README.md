# Metro-booking--new

# 🚆 MetroConnect India — Smart Rail & Metro Booking PWA

A modern, full-featured intercity & metro rail booking web application covering **205 real Indian cities**, Haversine distance routing, OTP security, UPI payments, live train tracking, and offline AFC gate QR/Code-128B passes.

## ✨ Key Features
- **205 Real Indian Cities & Haversine Routing:** Calculates exact rail distances (with 1.14x track curvature factor), estimated travel durations, and dynamic fares across AC, Non-AC, and First Class coaches.
- **Multi-Step Ticket Booking:** Includes Passenger Manifest entry (names, ages, gender, ID tags), **Messenger/SMS & Email 6-Digit OTP Verification**, and **UPI App Checkout** (Paytm, Google Pay, PhonePe, BHIM).
- **Scannable 21×21 QR Matrix & Code-128B Barcode:** Generates offline-cached digital boarding passes with a high-contrast turnstile brightness boost and AFC optical gate scanner simulator.
- **Live Train Status & Timetable:** Interactive GPS progress simulation that tracks any booked Ticket ID/PNR in real time, plus a visual departure timeline chart.
- **Passenger Complaint Box:** Built-in feedback and complaint logging system.

## 🛠️ Tech Stack
- **Frontend:** React 18, Tailwind CSS, Framer Motion, Lucide Icons
- **PWA & Offline Storage:** Web App Manifest, Service Worker, Cache API, `localStorage`
