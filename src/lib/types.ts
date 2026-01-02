export type User = {
  card_id: string;
  name: string;
  email: string;
  phone: string;
  balance: number;
  status: 'active' | 'inactive';
  password?: string;
  role?: 'admin' | 'member';
};

export type Transaction = {
  id: string;
  from: string;
  to: string;
  amount: number | string;
  timestamp: string;
  type: string;
  status?: 'completed' | 'pending' | 'failed';
  action?: string;
  item?: string;
  admin_action?: boolean;
};

export type Terminal = {
  id: string;
  location: string;
  merchant: string;
  status: 'active' | 'inactive';
};

export type Config = {
    currency: string;
    last_updated: string;
    support_contact: string;
    system_balance: number;
    system_name: string;
    version: string;
}

export type Admin = {
    Email: string;
    password?: string;
}

export type Merchant = {
    items: { [key: string]: number };
    location: string;
    name: string;
}
