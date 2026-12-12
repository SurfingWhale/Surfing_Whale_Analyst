-- Schema shaped like the SurfingWhale ledger, cut down to what this study needs.
CREATE TABLE accounts (
  code TEXT PRIMARY KEY, name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('asset','liability','equity','income','expense')),
  parent_code TEXT REFERENCES accounts(code));
CREATE TABLE journal_entries (entry_id INTEGER PRIMARY KEY, date TEXT NOT NULL, description TEXT, source TEXT);
CREATE TABLE journal_lines (
  line_id INTEGER PRIMARY KEY, entry_id INTEGER NOT NULL REFERENCES journal_entries(entry_id),
  account_code TEXT NOT NULL REFERENCES accounts(code),
  debit INTEGER NOT NULL DEFAULT 0, credit INTEGER NOT NULL DEFAULT 0);
CREATE TABLE calendar (date TEXT PRIMARY KEY, is_workday INTEGER, is_ramadan INTEGER);
