// Basic lead analytics: counts items by a field (computed from saved data, no tracking scripts)
export function countBy(list, getKey) {
  const counts = {};
  list.forEach((item) => {
    const key = getKey(item) || 'Not specified';
    counts[key] = (counts[key] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}
