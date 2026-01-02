# ESP32 to Cloud Firestore Integration Guide

This document outlines the recommended approach for connecting the ESP32 payment terminal to Cloud Firestore to send real-time card tap events.

## 1. Architecture Overview

The ESP32 will not connect directly to Firestore using a client SDK. Instead, it will send data by making a secure HTTP POST request to the **Firestore REST API**. This approach is more lightweight for microcontrollers and avoids the complexity of managing a full Firebase SDK on the device.

The workflow is as follows:
1.  **User Taps Card:** The ESP32's NFC reader scans the card's UID.
2.  **ESP32 Sends HTTP Request:** The ESP32 constructs a JSON payload and sends it via an HTTP POST request to a specific Firestore collection endpoint (`card_taps`).
3.  **Firestore Creates Document:** Firestore receives the request, authenticates it, and creates a new document in the `card_taps` collection.
4.  **Web App Listens for Changes:** The Next.js web application has a real-time listener attached to the `card_taps` collection. It is instantly notified of the new document.
5.  **UI Updates:** The web app's UI updates to show a notification (e.g., "Card tap detected!") and begins processing the payment logic.

## 2. ESP32 Arduino Code (Example)

This example demonstrates how to send a card tap event to Firestore using the `HTTPClient` library in the Arduino environment.

**Dependencies:**
*   `WiFi.h`
*   `HTTPClient.h`
*   A library for your NFC reader (e.g., `MFRC522.h`)

```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h> // Recommended for building the JSON payload

// --- Firebase Project Configuration ---
// IMPORTANT: Do not hardcode secrets. Use a secure method to store and retrieve them.
const char* WIFI_SSID = "YOUR_WIFI_SSID";
const char* WIFI_PASSWORD = "YOUR_WIFI_PASSWORD";
const char* FIREBASE_PROJECT_ID = "YOUR_FIREBASE_PROJECT_ID"; 
// Example: "esp-32-payment"

// You will need a secure way to get an auth token. 
// For production, this could involve a service account and JWTs.
// For prototyping, you can use a temporary OAuth 2.0 token.
String getFirebaseAuthToken() {
  // This is a placeholder. Implement a secure token retrieval method.
  return "YOUR_FIRESTORE_AUTH_TOKEN"; 
}

// Function to get current time in ISO 8601 format
String getISOTime() {
  time_t now;
  time(&now);
  char buf[sizeof "2011-10-08T07:07:09Z"];
  strftime(buf, sizeof buf, "%FT%TZ", gmtime(&now));
  return String(buf);
}


// --- Main Function to Send Data ---
void sendCardTapToFirestore(String cardUID) {
  if (WiFi.status() != WL_CONNECTED) {
    Serial.println("Error: No WiFi connection.");
    return;
  }

  HTTPClient http;
  
  // Construct the Firestore REST API URL
  String url = "https://firestore.googleapis.com/v1/projects/" + String(FIREBASE_PROJECT_ID) + "/databases/(default)/documents/card_taps";
  
  String authToken = getFirebaseAuthToken();
  if (authToken.length() == 0) {
    Serial.println("Error: Failed to get auth token.");
    return;
  }

  // Prepare JSON payload
  // Using ArduinoJson is highly recommended for safety and correctness.
  JsonDocument doc;
  JsonObject fields = doc.createNestedObject("fields");

  fields["card_id"]["stringValue"] = cardUID;
  fields["terminal_id"]["stringValue"] = "ESP32_TERMINAL_01"; // Or get from device config
  fields["timestamp"]["timestampValue"] = getISOTime();
  fields["amount"]["doubleValue"] = 120.0; // Example fixed amount
  fields["status"]["stringValue"] = "pending";

  String payload;
  serializeJson(doc, payload);

  // Send the request
  http.begin(url);
  http.addHeader("Authorization", "Bearer " + authToken);
  http.addHeader("Content-Type", "application/json");
  
  Serial.println("Sending card tap to Firestore...");
  Serial.println(payload);

  int httpCode = http.POST(payload);
  
  if (httpCode > 0) {
    String response = http.getString();
    Serial.printf("[HTTP] POST... code: %d\n", httpCode);
    Serial.println(response);
    if (httpCode == HTTP_CODE_OK) {
        Serial.println("Card tap sent successfully!");
    }
  } else {
    Serial.printf("[HTTP] POST... failed, error: %s\n", http.errorToString(httpCode).c_str());
  }
  
  http.end();
}

// --- Example Usage in your main loop ---
void loop() {
  // if (new card is tapped) {
  //   String uid = readCardUID();
  //   sendCardTapToFirestore(uid);
  // }
  delay(1000); 
}
```

## 3. Firestore Security Rules

The following rules should be placed in your `firestore.rules` file. They allow a client with a valid auth token to create documents in the `card_taps` collection but restrict reads to authenticated application users.

```javascript
// firestore.rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Allow authenticated clients (like the ESP32 with a service account token) 
    // to create new card tap events.
    match /card_taps/{tapId} {
      allow create: if request.auth != null &&
                      request.resource.data.keys().hasAll(['card_id', 'terminal_id', 'amount', 'timestamp', 'status']);
      
      // Allow authenticated app users (members, admins) to read these events.
      allow read: if request.auth != null; 
      
      // Taps should be immutable once created.
      allow update, delete: if false;
    }
    
    // User data can only be read by authenticated users, and only a user 
    // can write to their own document.
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }

    // Only authenticated users can read transactions and terminals.
    // Writing should be handled by a secure backend function after payment processing.
    match /transactions/{transactionId} {
      allow read: if request.auth != null;
      allow create, update, delete: if false; // Should be done server-side
    }

    match /terminals/{terminalId} {
      allow read: if request.auth != null;
      allow write: if false; // Only admins should modify this
    }
  }
}
```

This setup provides a secure and scalable way for your ESP32 terminals to communicate in real-time with your web application.
