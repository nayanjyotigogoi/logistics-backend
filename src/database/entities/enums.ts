export enum PartyType {
  CONSIGNEE = 'consignee',
  SHIPPER = 'shipper',
  CARRIER = 'carrier',
  VENDOR = 'vendor',
}

export enum PortOrAirportType {
  PORT = 'port',
  AIRPORT = 'airport',
}

export enum CarrierType {
  AIRLINE = 'airline',
  SHIPPING = 'shipping',
}

export enum JobType {
  EXPORT = 'export',
  IMPORT = 'import',
}

export enum JobStatus {
  OPEN = 'open',
  INVOICED = 'invoiced',
  CLOSED = 'closed',
}

export enum AWBStatus {
  DRAFT = 'draft',
  ISSUED = 'issued',
  CANCELLED = 'cancelled',
}

export enum CostCenterStatus {
  PROVISIONAL = 'provisional',
  FINAL = 'final',
}

export enum InvoiceType {
  PROFORMA = 'proforma',
  FINAL = 'final',
}

export enum InvoiceStatus {
  DRAFT = 'draft',
  CONFIRMED = 'confirmed',
  PAID = 'paid',
}

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
}

export enum ReferenceType {
  INVOICE = 'invoice',
  BILL = 'bill',
}
