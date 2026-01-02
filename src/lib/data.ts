import type { User, Transaction, Terminal, Config, Admin, Merchant } from './types';

const mockData = {
  "admin": {
    "Email": "admin@esp.com",
    "password": "admin123"
  },
  "config": {
    "currency": "PKR",
    "last_updated": "2025-01-14",
    "support_contact": "+92-300-1234567",
    "system_balance": 1000000,
    "system_name": "ESP32 Smart Payment System",
    "version": "1.0"
  },
  "esp32_terminals": {
    "esp32_001": {
      "location": "Main Canteen",
      "merchant": "canteen",
      "status": "active"
    },
    "esp32_002": {
      "location": "Library",
      "merchant": "library",
      "status": "active"
    },
     "esp32_003": {
      "location": "Student Mess",
      "merchant": "mess",
      "status": "inactive"
    }
  },
  "merchants": {
    "canteen": {
      "items": {
        "drinks": 40,
        "lunch": 120,
        "snacks": 50
      },
      "location": "Block A",
      "name": "University Canteen"
    },
    "library": {
      "items": {
        "fine": 50,
        "membership": 200,
        "photocopy": 5
      },
      "name": "Central Library"
    },
    "mess": {
      "items": {
        "breakfast": 80,
        "dinner": 120,
        "lunch": 120
      },
      "name": "Student Mess"
    }
  },
  "transactions": {
    "ADMIN_1767223577261": {
      "action": "Manual balance adjustment by admin",
      "amount": 1504,
      "from": "ADMIN_PANEL",
      "timestamp": "2025-12-31T23:26:17.261Z",
      "to": "C4D8E9F1",
      "type": "BALANCE_UPDATE"
    },
    "ADMIN_1767223589936": {
      "action": "Manual balance adjustment by admin",
      "amount": 4508,
      "from": "ADMIN_PANEL",
      "timestamp": "2025-12-31T23:26:29.936Z",
      "to": "A3F29C10",
      "type": "BALANCE_UPDATE"
    },
    "ADMIN_EDIT_1767223188980": {
      "admin_action": true,
      "amount": "4505",
      "from": "ADMIN",
      "timestamp": "2025-12-31T23:19:48.980Z",
      "to": "A3F29C10",
      "type": "BALANCE_ADJUSTMENT"
    },
    "TXN001": {
      "amount": 120,
      "from": "A3F29C10",
      "item": "lunch",
      "status": "completed",
      "timestamp": "2025-01-14T12:30:00Z",
      "to": "canteen",
      "type": "sample"
    },
    "TXN002": {
      "amount": 50,
      "from": "92AA13B0",
      "item": "snacks",
      "status": "completed",
      "timestamp": "2025-01-14T15:00:00Z",
      "to": "canteen",
      "type": "sample"
    },
     "TXN003": {
      "amount": 5,
      "from": "C4D8E9F1",
      "item": "photocopy",
      "status": "completed",
      "timestamp": "2025-01-14T11:00:00Z",
      "to": "library",
      "type": "sample"
    }
  },
  "users": {
    "92AA13B0": {
      "balance": 400,
      "card_id": "92AA13B0",
      "email": "sara@university.edu",
      "name": "Sara Ahmed",
      "password": "sara123",
      "phone": "03001234568",
      "status": "active"
    },
    "A3F29C10": {
      "balance": 4508,
      "card_id": "A3F29C10",
      "email": "ali@university.edu",
      "name": "Ali Khan",
      "password": "ali123",
      "phone": "03001234567",
      "status": "active"
    },
    "C4D8E9F1": {
      "balance": 1504,
      "card_id": "C4D8E9F1",
      "email": "ahmed@university.edu",
      "name": "Ahmed Raza",
      "password": "ahmed123",
      "phone": "03001234569",
      "status": "inactive"
    }
  }
};

// --- Processed Data ---

export const admin: Admin = mockData.admin;

export const config: Config = {
    ...mockData.config,
    system_balance: Number(mockData.config.system_balance)
};

export const users: User[] = Object.entries(mockData.users).map(([id, user]) => ({
  ...user,
  role: 'member', // Assuming all in this list are members
}));

export const terminals: Terminal[] = Object.entries(mockData.esp32_terminals).map(([id, terminal]) => ({
  id: id,
  ...terminal
}));

export const transactions: Transaction[] = Object.entries(mockData.transactions).map(([id, tx]) => ({
  id,
  ...tx,
  amount: Number(tx.amount), // Ensure amount is a number
}));

export const merchants: { [key: string]: Merchant } = mockData.merchants;
