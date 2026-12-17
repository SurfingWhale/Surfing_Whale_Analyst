-- name: unbalanced_entries
-- Every journal entry must balance. Expect zero rows.
SELECT entry_id, SUM(debit) AS dr, SUM(credit) AS cr
FROM journal_lines GROUP BY entry_id HAVING SUM(debit) <> SUM(credit);

-- name: month_end_balances
-- Running balance per balance-sheet account, read at each month end.
-- Assets carry debit balances; liabilities are flipped so they read as positive debt.
WITH months AS (
  SELECT DISTINCT substr(date, 1, 7) AS month, MAX(date) OVER (PARTITION BY substr(date, 1, 7)) AS month_end
  FROM calendar
),
moves AS (
  SELECT substr(e.date, 1, 7) AS month, l.account_code, SUM(l.debit - l.credit) AS net
  FROM journal_lines l JOIN journal_entries e USING (entry_id)
  JOIN accounts a ON a.code = l.account_code
  WHERE a.type IN ('asset', 'liability')
  GROUP BY 1, 2
),
grid AS (
  SELECT m.month, a.code AS account_code, a.type
  FROM (SELECT DISTINCT month FROM months) m CROSS JOIN accounts a
  WHERE a.type IN ('asset', 'liability') AND a.parent_code IS NOT NULL
)
SELECT g.month, g.account_code,
       CASE g.type WHEN 'liability' THEN -1 ELSE 1 END *
       SUM(COALESCE(mv.net, 0)) OVER (PARTITION BY g.account_code ORDER BY g.month) AS balance
FROM grid g LEFT JOIN moves mv ON mv.month = g.month AND mv.account_code = g.account_code
ORDER BY g.month, g.account_code;

-- name: monthly_flows
-- Income and expense per account per month (income as positive numbers).
SELECT substr(e.date, 1, 7) AS month, a.code, a.type,
       SUM(CASE a.type WHEN 'income' THEN l.credit - l.debit ELSE l.debit - l.credit END) AS amount
FROM journal_lines l JOIN journal_entries e USING (entry_id)
JOIN accounts a ON a.code = l.account_code
WHERE a.type IN ('income', 'expense') AND e.source <> 'opening'
GROUP BY 1, 2, 3 ORDER BY 1, 2;

-- name: loan_principal
-- Principal repaid each month. It leaves the bank account but is not an expense.
SELECT substr(e.date, 1, 7) AS month, SUM(l.debit) AS principal
FROM journal_lines l JOIN journal_entries e USING (entry_id)
WHERE l.account_code = '2200' AND l.debit > 0
GROUP BY 1;

-- name: budget_methods
-- Two ways to set next month's budget from the three months before it:
--   flat:    the plain average of the last three months
--   prorate: spending per working day over the last three months, times this month's working days
WITH cats AS (SELECT code FROM accounts WHERE code IN ('5100', '5200', '5300', '5400', '5500', '5700')),
moved AS (
  SELECT substr(e.date, 1, 7) AS month, l.account_code, SUM(l.debit - l.credit) AS amount
  FROM journal_lines l JOIN journal_entries e USING (entry_id)
  WHERE l.account_code IN (SELECT code FROM cats)
  GROUP BY 1, 2
),
-- every month for every category, so a month with no spending counts as zero
spend AS (
  SELECT m.month, c.code AS account_code, COALESCE(mv.amount, 0) AS actual
  FROM (SELECT DISTINCT substr(date, 1, 7) AS month FROM calendar) m CROSS JOIN cats c
  LEFT JOIN moved mv ON mv.month = m.month AND mv.account_code = c.code
),
wd AS (SELECT substr(date, 1, 7) AS month, SUM(is_workday) AS workdays FROM calendar GROUP BY 1),
x AS (
  SELECT s.month, s.account_code, s.actual, w.workdays,
         AVG(s.actual) OVER win AS flat,
         SUM(s.actual) OVER win * 1.0 / SUM(w.workdays) OVER win AS per_workday,
         COUNT(*) OVER win AS n
  FROM spend s JOIN wd w USING (month)
  WINDOW win AS (PARTITION BY s.account_code ORDER BY s.month ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING)
)
SELECT month, account_code, actual, workdays, ROUND(flat) AS flat, ROUND(per_workday * workdays) AS prorate
FROM x WHERE n = 3 ORDER BY account_code, month;

-- name: daily_spending
-- Spending per day that the person chooses day to day: expense accounts only (so transfers and
-- card bills never count twice), leaving out rent, utilities, subscriptions and loan interest.
SELECT c.date, COALESCE(SUM(l.debit - l.credit), 0) AS spent
FROM calendar c
LEFT JOIN journal_entries e ON e.date = c.date AND e.source NOT IN ('opening', 'revaluation')
LEFT JOIN journal_lines l ON l.entry_id = e.entry_id
  AND l.account_code IN (SELECT code FROM accounts WHERE type = 'expense')
  AND l.account_code NOT IN ('5100', '5200', '5600', '5950')
GROUP BY c.date ORDER BY c.date;
