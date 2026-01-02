# ESP32 NFC Payment Terminal: Detailed Workflow & Requirements

This document outlines the precise workflow for an ESP32-based NFC payment terminal designed to interact with a Firebase Realtime Database.

## Core Workflow

When a user taps their NFC card on the ESP32's RC522/PN532 reader, the following sequence must be executed:

1.  **Read Card UID:** The ESP32's NFC module reads the unique identifier (UID) from the tapped card.

2.  **Connect to Firebase:** The ESP32 connects to the specified Wi-Fi network and establishes a connection with the Firebase Realtime Database.

3.  **Verify Card Registration:** It queries the `users` collection in Firebase to check if a document corresponding to the scanned card UID exists.
    *   **If not found:** The transaction fails. The OLED screen displays "Card Not Registered," and the Serial Monitor logs an error.
    *   **If found:** Proceed to the next step.

4.  **Verify Balance:** The ESP32 retrieves the user's `balance` from their document in Firebase. It compares this balance against the required transaction amount. The amount is determined by:
    *   **Fixed Amount:** A predefined value set on the terminal itself (e.g., for a canteen counter).
    *   **Dynamic Amount:** An amount fetched from a `pending_transactions` collection in Firebase, initiated by the web/mobile application.

    *   **If balance is insufficient:** The transaction fails. The OLED screen displays "Insufficient Balance," and the Serial Monitor logs the failure.

5.  **Process Deduction:** If the balance is sufficient, the ESP32 updates the user's `balance` field in their Firebase document, subtracting the transaction amount.

6.  **Create Transaction Record:** The ESP32 creates a new entry in the `transactions` collection in Firebase. This record must include:
    *   `transactionId`: A unique ID for the transaction.
    *   `userId`: The UID of the user's card.
    *   `terminalId`: The unique ID of the ESP32 terminal.
    *   `amount`: The transaction amount.
    *   `timestamp`: The server timestamp of when the transaction occurred.
    *   `status`: "completed".

7.  **Provide Real-Time Feedback:**
    *   **Serial Monitor:** Immediately output a confirmation message in the format:
        ```
        RECEIVED: PKR [amount] from [user] | New Balance: PKR [balance] | Transaction ID: [txID]
        ```
    *   **Buzzer & LED:** Trigger a short buzz and flash an LED to provide clear audio-visual confirmation of a successful transaction.

8.  **OLED Display:** Display a success message on the OLED screen, such as "Payment Successful" followed by the amount.

## Security & Reliability

*   **Authentication:** All database interactions must be governed by Firebase security rules, allowing only authenticated terminals to write transaction data and update balances.
*   **Fail-Safes:** Implement logic to handle potential Wi-Fi disconnection or Firebase request failures. The system should attempt retries and avoid partial transaction states (e.g., deducting a balance without logging the transaction).
*   **Error Handling:** Gracefully handle errors for invalid cards, insufficient funds, and network issues, providing clear feedback on the OLED display and Serial Monitor.
