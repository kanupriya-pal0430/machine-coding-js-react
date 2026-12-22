// PROBLEM: Best Time to Buy and Sell Stock
// prices[i] is the price on day i. Buy once and sell once later. Return the
// maximum profit (0 if none).
//
// Example:
//   Input:  [7, 1, 5, 3, 6, 4]
//   Output: 5 (buy at 1, sell at 6)
//
// Pattern: Single pass
//
// Approach:
//   1. Keep the cheapest price seen so far.
//   2. Each day, price - cheapest is today's profit. Keep the best.
//
// Time:  O(n)
// Space: O(1)

function maxProfit(prices) {
  let minPrice = Infinity;
  let best = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    best = Math.max(best, price - minPrice);
  }
  return best;
}

// Test cases: PASS means the answer matches the expected output
const check = (got, expected) =>
  console.log(JSON.stringify(got) === JSON.stringify(expected) ? "PASS" : "FAIL", JSON.stringify(got));

check(maxProfit([7, 1, 5, 3, 6, 4]), 5);
check(maxProfit([7, 6, 4, 3, 1]), 0);
