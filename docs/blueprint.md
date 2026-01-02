# **App Name**: SmartPay IoT

## Core Features:

- ESP32 Payment Terminal: ESP32-based smart payment terminal for card tap payments.
- Card Tap (RFID/NFC) Payments: Implement card tap functionality using RFID/NFC.
- Cloud-Based Wallet System: Develop a cloud-based wallet system for managing user balances.
- Peer-to-Peer and Merchant Payments: Enable peer-to-peer and merchant payment options.
- Admin and Member Dashboards: Develop admin and member dashboards for managing the system.
- Real-Time Analytics and Transaction History: Provide real-time analytics and transaction history for both users and admins.
- Secure and Reliable Transaction Handling: Ensure secure and reliable transaction handling throughout the system.
- Fixed-Amount ESP32 Payments: Implement fixed-amount payments directly from the ESP32 terminal upon card tap.
- Dynamic Amount Payments (App-Based): Allow users to enter payment amounts via a web/mobile app, creating a pending transaction confirmed by card tap on the ESP32.
- Peer-to-Peer Transactions: Enable users to send money to each other via ID/number within the system.
- ESP32-to-Client Payments: Allow the ESP32 to act as a merchant wallet, receiving money from users.
- Admin Panel: Admin panel to manage users, terminals, and system settings.
- Member Panel (User Dashboard): Member panel with wallet balance, transaction history, and analytics.
- Analytics Features: Provide member and admin analytics on spending trends, transaction frequency, and system usage.
- User Authentication: Authenticate users based on mobile number, unique ID, or NFC card number via Firebase Authentication.
- Wallet Balance Storage: Store wallet balances in Firestore, associated with the user's unique identifier.
- ESP32 Terminal Registration: Register ESP32 terminals with unique IDs and associate them with specific locations/administrators.
- Payment Creation: Create pending payments via a web interface or directly from the ESP32 terminal. The amount can be entered from a web/app or via a keyboard connected to the ESP32.
- Transaction Confirmation: Confirm transactions upon NFC card tap on the ESP32 terminal. The ESP32 sends a confirmation request to Firebase Functions to finalize the transaction, after verifiying that the tapped user id has the authority.
- Balance Deduction and Credit: Deduct the payment amount from the user's wallet balance and credit it to a designated admin/merchant account (also stored in Firestore).
- Transaction History: Store transaction history in Firestore, logging details such as timestamp, user, terminal ID, amount, and status (pending, completed, failed).
- Admin Panel - User Management: View, enable/disable user accounts, set/modify wallet balance, set daily transaction limits, and assign user roles.
- Admin Panel - Terminal Management: View, enable/disable ESP32 terminals, and set fixed payment amounts.
- Admin Panel - Transaction Monitoring: Monitor real-time wallet balances and view complete transaction history.
- Role-Based Access Control (RBAC): Implement role-based access control to restrict access to admin functionalities based on user roles (admin, member, merchant).
- Member Analytics Dashboard: Provide members with a personal dashboard showing wallet balance, transaction history, spending summaries, and spending trends.

## Style Guidelines:

- Primary color: UET Peshawar's green (#00796B) to represent the university and technology focus.
- Background color: Light gray (#F5F5F5) for a clean and modern look.
- Accent color: Gold (#FFC107) to add a touch of sophistication and highlight key elements, analogous to the green.
- Body and headline font: 'Inter', a sans-serif font for clear readability on digital interfaces.
- Use minimalist icons to represent payment methods, transaction status, and user actions.
- Implement a responsive layout that adapts to different screen sizes, ensuring usability on both web and ESP32 terminal interfaces.
- Use subtle animations and transitions to provide feedback to user actions and enhance the overall user experience.