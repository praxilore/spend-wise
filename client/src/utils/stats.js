export const sumOf = (rows, test) => rows.filter(test).reduce((a, r) => a + r.total, 0);
const isUdhar = (r) => r.category.startsWith('Udhar');
export function getStats(rows) {
  const by = (category) => sumOf(rows, (r) => r.category === category);
  return {
    income: sumOf(rows, (r) => r.type === 'income' && !isUdhar(r)),
    expense: sumOf(rows, (r) => r.type === 'expense' && !isUdhar(r)),
    balance: sumOf(rows, (r) => r.type === 'income') - sumOf(rows, (r) => r.type === 'expense'),
    toReceive: by('Udhar given') - by('Udhar returned'),
    toPay: by('Udhar taken') - by('Udhar repaid'),
  };
}
