export function aggregateByCategory(
  transactions: { category: string; amount: number }[],
) {
  return transactions.reduce(
    (acc, transaction) => {
      const existing = acc.find(
        (item) => item.category === transaction.category,
      );
      if (existing) {
        existing.amount += transaction.amount;
      } else {
        acc.push({
          category: transaction.category,
          amount: transaction.amount,
        });
      }
      return acc;
    },
    [] as { category: string; amount: number }[],
  );
}

export function formatRM(n: number) {
  return `RM ${n.toFixed(2)}`;
}

export function calculateTotalAmount(transactions: { amount: number }[]) {
  return transactions.reduce((sum, transaction) => sum + transaction.amount, 0);
}

export function getTopCategory(data: { category: string; amount: number }[]) {
  if (data.length === 0) return null;

  const topItem = data.reduce((top, current) => {
    return current.amount > top.amount ? current : top;
  });

  return topItem.category;
}

export function getTop5Merchants(
  data: { description: string; amount: number }[],
) {
  const grouped = data.reduce(
    (acc, { description, amount }) => {
      acc[description] = (acc[description] ?? 0) + amount;
      return acc;
    },
    {} as Record<string, number>,
  );

  return Object.entries(grouped)
    .map(([description, amount]) => ({ description, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 10);
}
