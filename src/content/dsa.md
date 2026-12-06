# Concepts

<!--
HOW TO ADD A QUESTION
  ## Your question here
  @difficulty: easy | medium | hard      (optional)
  @tags: arrays, two-pointers            (optional, comma separated)
  @important: true                       (optional → "must-know" badge)

  Answer in normal markdown. Code blocks, tables, lists all work.
-->

## What is the time complexity of common operations on arrays, linked lists, hash maps and balanced BSTs?
@difficulty: easy
@tags: complexity, basics
@frequency: high
@important: true

| Structure | Access | Search | Insert | Delete |
|---|---|---|---|---|
| Array | O(1) | O(n) | O(n) | O(n) |
| Linked list | O(n) | O(n) | O(1)* | O(1)* |
| Hash map | n/a | O(1) avg, O(n) worst | O(1) avg | O(1) avg |
| Balanced BST | O(log n) | O(log n) | O(log n) | O(log n) |

\* given a pointer to the node / position.

## Explain the sliding window technique. When do you use it?
@difficulty: medium
@tags: arrays, sliding-window, patterns
@frequency: high
@important: true

Use it for problems on **contiguous subarrays/substrings** where you need a max / min / count that satisfies some condition.

- Keep two pointers `l` and `r` that mark a window.
- Expand `r`; when the window becomes invalid, shrink from `l`.
- Each element enters and leaves the window at most once → **O(n)**.

```cpp
// Longest substring without repeating characters
int lengthOfLongestSubstring(string s) {
    unordered_map<char,int> last;
    int best = 0, l = 0;
    for (int r = 0; r < s.size(); r++) {
        if (last.count(s[r]) && last[s[r]] >= l) l = last[s[r]] + 1;
        last[s[r]] = r;
        best = max(best, r - l + 1);
    }
    return best;
}
```

## How do you detect a cycle in a linked list?
@difficulty: easy
@tags: linked-list, two-pointers
@frequency: high
@important: true

**Floyd's tortoise and hare**: move `slow` by 1 and `fast` by 2. If they ever meet, there's a cycle; if `fast` hits `NULL`, there isn't. O(n) time, O(1) space.

To find the **start** of the cycle: after they meet, reset one pointer to `head` and move both by 1: they meet at the cycle start.

## BFS vs DFS: differences and when to use each?
@difficulty: easy
@tags: graphs, bfs, dfs
@frequency: high
@important: true

| | BFS | DFS |
|---|---|---|
| Data structure | Queue | Stack / recursion |
| Explores | Level by level | As deep as possible first |
| Shortest path (unweighted) | Yes | No |
| Memory | O(width) | O(depth) |

Use **BFS** for shortest path in unweighted graphs and level-order problems. Use **DFS** for cycle detection, topological sort, connected components, backtracking.

## Explain Dijkstra's algorithm and its complexity.
@difficulty: medium
@tags: graphs, shortest-path
@frequency: medium

Finds shortest paths from a source in a graph with **non-negative** edge weights.

1. `dist[src] = 0`, everything else ∞. Push `(0, src)` into a min-heap.
2. Pop the closest node `u`; skip if stale.
3. For each edge `u → v` with weight `w`, if `dist[u] + w < dist[v]`, update and push.

Complexity with a binary heap: **O((V + E) log V)**. Doesn't work with negative edges: use **Bellman-Ford** (O(VE)) for those.

## How do you identify a Dynamic Programming problem?
@difficulty: medium
@tags: dp, patterns
@frequency: high
@important: true

Two properties:

- **Optimal substructure**: the optimal answer is built from optimal answers to subproblems.
- **Overlapping subproblems**: the same subproblem is solved many times in plain recursion.

Approach: define the **state** (`dp[i]` = …), write the **transition**, set **base cases**, pick top-down (memo) or bottom-up (table), then optimise space if only the last few states are needed.

# Arrays

## Two Sum (LC 1)
@difficulty: easy
@tags: arrays, hashing
@frequency: high
@important: true

**Problem:** Given an array and a target, return the indices of the two numbers that add up to the target.

**Idea:** One pass with a hash map of value → index. For each number, check whether `target − num` is already in the map.

**Complexity:** O(n) time, O(n) space. The sort + two-pointer version is O(n log n) and has to keep original indices alongside the values.

> **Note on my code:** In the "2 pointer approach" block, `else if { (sum < target) left++; }` won't compile. It should be `else if (sum < target) left++;`. The 3rd approach returns the values, not the indices, because sorting loses the original positions.

**My code** (`Arrays/twoSum.cpp`)

```cpp
/* vector<int> twoSum(vector<int>&nums,int target){
    unordered_map<int,int>map;
    for(int i=0;i<nums.size();i++){
        intn complement=target-nums[i];
        if(map.find(complement)!=map.end()){
            return {map[complement],i};
        }
        map[nums[i]]=i;

    }
    return {};
} */

//best optimality

// nums = [2, 7, 11, 15]
// target = 9

// Output: [0, 1]

// Because:

// nums[0] + nums[1]
// 2 + 7 = 9

vector<int> twoSum(vector<int>& nums, int target) {

    unordered_map<int, int> mp;   // Stores: number -> index

    for (int i = 0; i < nums.size(); i++) {   // Traverse the array

        int complement = target - nums[i];    // Required number to reach target

        if (mp.find(complement) != mp.end()) { // If complement already exists
            return {mp[complement], i};        // Return indices
            // For numbers: return {nums[mp[complement]], nums[i]};
        }

        mp[nums[i]] = i;   // Store current number and its index
    }

    return {};   // No pair found
}

vector<int> twoSum(vector<int>& nums, int target) {

    unordered_map<int, int> mp;

    for (int i = 0; i < nums.size(); i++) {

        int complement = target - nums[i];

        auto it = mp.find(complement);

        if (it != mp.end()) {
            return {it->second, i};
        }

        mp[nums[i]] = i;
    }

    return {};
}

//2 pointer approach

#include <bits/stdc++.h>
using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    int n = nums.size();
    vector<pair<int,int>> arr;
    for (int i = 0; i < n; i++)
    {
        arr.push_back({nums[i], i});
    }

    sort(arr.begin(), arr.end());

    int left = 0, right = n - 1;
    while (left < right) {
        int sum = arr[left].first + arr[right].first;

        if (sum == target) 
        {
            return {arr[left].second, arr[right].second};
        }
        else if 
        {
            (sum < target) left++;
        }
        else right--;
    }
    return {};
}

// 3rd approach

// Two Sum - Sorted Array
// Find indices of two numbers that add up to target
vector<int> twoSum(vector<int>& nums, int target) {
    sort(nums.begin(), nums.end());   // required for two pointer

    int l = 0;
    int r = nums.size() - 1;

    while (l < r) {
        int sum = nums[l] + nums[r];

        if (sum == target) {
            return {nums[l], nums[r]};
        }
        else if (sum < target) {
            l++;
        }
        else {
            r--;
        }
    }

    return {};
}
```

## Two Sum II: input array is sorted (LC 167)
@difficulty: medium
@tags: arrays, two-pointers
@frequency: medium

**Problem:** The array is sorted. Find the 1-indexed positions of two numbers that add up to the target.

**Idea:** Pointers at both ends: if the sum is too small move left forward, if too big move right back.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/twoSum2.cpp`)

```cpp
class Solution
{
public:
    vector<int> twoSum(vector<int> &numbers, int target)
    {
        int left = 0;
        int right = numbers.size() - 1;

        while (left < right)
        {
            int sum = numbers[left] + numbers[right];

            if (sum == target)
            {
                return {left + 1, right + 1};
            }
            else if (sum < target)
            {
                left++;
            }
            else
            {
                right--;
            }
        }

        return {};
    }
};
```

## 3Sum (LC 15)
@difficulty: medium
@tags: arrays, two-pointers, sorting
@frequency: high
@important: true

**Problem:** Find all unique triplets that sum to zero.

**Idea:** Sort, fix one number, then two-pointer the rest for its negative. Skip equal neighbours at every level to avoid duplicate triplets.

**Complexity:** O(n²) time, O(1) extra space (besides the output).

**My code** (`Arrays/threeSum.cpp`)

```cpp
vector<vector<int>> threeSum(vector<int> &nums)
{
    // This will store all unique triplets that sum to zero
    vector<vector<int>> result;

    // Sort the array first
    // Sorting helps us:
    // 1. Easily skip duplicates
    // 2. Use two-pointer approach to find pairs efficiently
    sort(nums.begin(), nums.end());
    
    // Iterate through each number in the array as the first element of triplet
    for (int i = 0; i < nums.size(); i++)
    {
        // Skip duplicate elements to avoid duplicate triplets
        // Example: if nums[i] is same as previous, we already considered it
        if (i > 0 && nums[i] == nums[i - 1])
            continue;

        // Initialize two pointers for the remaining two numbers
        int left = i + 1;            // start right after current element
        int right = nums.size() - 1; // start at the end of array

        // Two-pointer loop: find two numbers such that sum with nums[i] is 0
        while (left < right)
        {
            // Calculate sum of the current triplet
            int sum = nums[i] + nums[left] + nums[right];

            if (sum == 0)
            {
                // Found a valid triplet
                result.push_back({nums[i], nums[left], nums[right]});

                // Move both pointers to continue searching for other triplets
                left++;
                right--;

                // Skip duplicate elements for left pointer
                // Example: nums[left] == nums[left - 1] means we already considered this number
                while (left < right && nums[left] == nums[left - 1])
                {
                    left++;
                }

                // Skip duplicate elements for right pointer
                while (left < right && nums[right] == nums[right + 1])
                {
                    right--;
                }
            }
            else if (sum < 0)
            {
                // Sum is too small, need a larger number
                // Move left pointer to the right to increase sum
                left++;
            }
            else
            {
                // Sum is too large, need a smaller number
                // Move right pointer to the left to decrease sum
                right--;
            }
        }
    }

    // Return all unique triplets found
    return result;
}

// bruteforce approach

vector<vector<int>> threeSum(vector<int> &nums)
{
    vector<vector<int>> result;
    int n = nums.size();

    // To avoid duplicate triplets
    set<vector<int>> st;

    // Try every possible triplet
    for (int i = 0; i < n; i++)
    {
        for (int j = i + 1; j < n; j++)
        {
            for (int k = j + 1; k < n; k++)
            {

                if (nums[i] + nums[j] + nums[k] == 0)
                {
                    vector<int> triplet = {nums[i], nums[j], nums[k]};

                    // Sort the triplet so order doesn't matter
                    sort(triplet.begin(), triplet.end());

                    st.insert(triplet); // set removes duplicates
                }
            }
        }
    }
   

    // Move unique triplets from set to result
    for (auto t : st)
    {
        result.push_back(t);
    }

    return result;
}

// The 3Sum problem asks us to find all unique triplets in an array such that nums[i] 
// + nums[j] + nums[k] == 0. To solve this efficiently, we first sort the array using 
// sort(nums.begin(), nums.end()), which helps in skipping duplicates and applying the 
// two-pointer technique. We then iterate through the array and fix one element at index i, 
// skipping duplicates using if (i > 0 && nums[i] == nums[i-1]) continue. For each fixed 
// element, we initialize two pointers left = i + 1 and right = n - 1 and compute the 
// sum sum = nums[i] + nums[left] + nums[right]. If the sum is zero, we store the triplet and 
// move both pointers while skipping duplicates using while (nums[left] == nums[left-1]) left++ and
//  while (nums[right] == nums[right+1]) right--. If the sum is less than zero, we increment 
//  left to increase the sum, and if the sum is greater than zero, we decrement right to reduce 
//  the sum. This process continues until all valid unique triplets are found, resulting in an 
//  overall time complexity of O(n²).


// 3rd approach

vector<vector<int>> threeSum(vector<int> &nums)
{
    // A set is used to store UNIQUE triplets
    // Each triplet is a vector of 3 integers
    // Set automatically removes duplicate triplets
    set<vector<int>> st;

    // Sort the array
    // Why sorting is needed?
    // 1. Helps apply two-pointer technique
    // 2. Ensures triplets are stored in sorted order
    sort(nums.begin(), nums.end());

    // Store the size of the array
    int n = nums.size();

    // Loop to fix the FIRST element of the triplet
    // nums[i] is the first number
    for (int i = 0; i < n; i++)
    {
        // Left pointer starts just after i
        // This will be the second number of the triplet
        int left = i + 1;

        // Right pointer starts at the end of the array
        // This will be the third number of the triplet
        int right = n - 1;

        // Move left and right pointers until they cross
        while (left < right)
        {
            // Calculate the sum of current triplet
            // nums[i]  -> first element
            // nums[left]  -> second element
            // nums[right] -> third element
            int sum = nums[i] + nums[left] + nums[right];

            // If the sum is exactly zero,
            // we found a valid triplet
            if (sum == 0)
            {
                // Insert the triplet into the set
                // Even if the same triplet appears again,
                // the set will keep only one copy
                st.insert({nums[i], nums[left], nums[right]});

                // Move both pointers to search for other combinations
                left++;
                right--;
            }
            // If the sum is less than zero,
            // we need a larger number
            // So move left pointer to the right
            else if (sum < 0)
            {
                left++;
            }
            // If the sum is greater than zero,
            // we need a smaller number
            // So move right pointer to the left
            else
            {
                right--;
            }
        }
    }

    // Convert the set of unique triplets into a vector
    // Because the function return type is vector<vector<int>>
    vector<vector<int>> result(st.begin(), st.end());

    // Return the final answer
    return result;
}



//interview preferrerd On2

class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        
        vector<vector<int>> ans;
        
        sort(nums.begin(), nums.end());
        
        int n = nums.size();
        
        for (int i = 0; i < n; i++) {
            
            // avoid duplicates
            if (i > 0 && nums[i] == nums[i-1]) continue;
            
            int l = i + 1;
            int r = n - 1;
            
            while (l < r) {
                
                int sum = nums[i] + nums[l] + nums[r];
                
                if (sum == 0) {
                    
                    ans.push_back({nums[i], nums[l], nums[r]});
                    
                    l++;
                    r--;
                    
                    // skip duplicates
                    while (l < r && nums[l] == nums[l-1]) l++;
                    while (l < r && nums[r] == nums[r+1]) r--;
                }
                
                else if (sum < 0) {
                    l++;
                }
                
                else {
                    r--;
                }
            }
        }
        
        return ans;
    }
};
```

## Container With Most Water (LC 11)
@difficulty: medium
@tags: arrays, two-pointers
@frequency: high
@important: true

**Problem:** Pick two lines from `height[]` that, with the x-axis, hold the most water.

**Idea:** Start with the widest pair. Area = min(height) × width. Always move the shorter line inward, because moving the taller one can never give more water.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/containerWithMostWater.cpp`)

```cpp
// You are given an array height, where height[i] is the height of a vertical line.

// Choose two lines that, together with the x-axis, form a container. Return the maximum amount of water the
// container can hold.

// Example
// Input: height = [1,8,6,2,5,4,8,3,7]

// Output: 49

int maxArea(vector<int> &height)
{
    // Initialize two pointers:
    // 'left' starts at the beginning of the array (index 0)
    // 'right' starts at the end of the array (last index)
    int left = 0;
    int right = height.size() - 1;
                                                       
    // Variable to store the maximum area found so far
    int maxArea = 0;

    // Run the loop until the two pointers meet
    while (left < right)
    {
        // Step 1: Find the height of the container.
        // The height of water is determined by the shorter line,
        // because water would spill over the shorter one.
        int h = min(height[left], height[right]);

        // Step 2: Find the width of the container.
        // Width = distance between left and right pointers.
        int width = right - left;

        // Step 3: Calculate the area = height * width.
        // Then update maxArea if the current area is larger.
        maxArea = max(maxArea, h * width);

        // Step 4: Move the pointer that is at the shorter line.
        // Why? Because the area is limited by the shorter line.
        // If we move the taller line inward, width decreases,
        // but height does not increase (still limited by shorter line).
        // So, to possibly find a bigger container,
        // we move the shorter line inward.
        if (height[left] < height[right])
        {
            left++;   // Move left pointer to the right
        }
        else
        {
            right--;  // Move right pointer to the left
        }
    }
    

    // After checking all possible pairs, return the maximum area found
    return maxArea;
}


// Sabse pehle function ko ek vector height milta hai jisme vertical lines ki heights hoti hain aur
// hume do aisi lines dhundhni hoti hain jinke beech maximum pani store ho sake, iske liye hum Two
// Pointer technique use karte hain jisme ek pointer left array ke start par rakhte hain aur dusra 
// pointer right array ke end par, aur ek variable maxArea lete hain jo ab tak ka sabse bada area 
// store karega, uske baad jab tak left < right hota hai tab tak loop chalta hai, har iteration me 
// hum container ki height h = min(height[left], height[right]) nikalte hain kyunki pani chhoti line
// se limit hota hai, fir width right - left nikalte hain aur area h * width calculate karke maxArea
// ko update kar dete hain agar naya area bada ho, uske baad hum decision lete hain ki kaunsa 
// pointer move karein, agar left wali height chhoti hai to left++ karte hain warna right-- karte 
// hain kyunki area hamesha chhoti height par depend karta hai aur badi line ko move karne se fayda 
// nahi hota, ye process tab tak repeat hota rehta hai jab tak dono pointers mil na jaye, aur last 
// me function maxArea return kar deta hai jo maximum pani store karne wala answer hota hai.
```

## Trapping Rain Water (LC 42)
@difficulty: hard
@tags: arrays, two-pointers
@frequency: high
@important: true

**Problem:** Given bar heights, compute how much rain water is trapped between them.

**Idea:** Water above bar i = min(maxLeft, maxRight) − height[i]. Two pointers: process the side with the smaller max, since that max is the limit.

**Complexity:** O(n) time, O(1) space (prefix/suffix max arrays give O(n) space).

**My code** (`Arrays/tappingRainWater.cpp`)

```cpp
// height = [0,1,0,2,1,0,1,3,2,1,2,1]

// The output is:

// 6

// This means 6 units of rainwater are trapped.

// Visual Representation
//                 █
//         █~~~~~~█
//         █~~█~~~██~█
//     █~~~██~██~████
// █~~~██~███████████
// --------------------
// 0 1 2 3 4 5 6 7 8 9 10 11
// █ = building/bar
// ~ = trapped water





// Brute force approach O(n^2) time and O(1) space
class Solution {
public:
    int trap(vector<int>& height) {
          if (height.empty()) {
            return 0;
        }
        int n = height.size();
        int res = 0;

        for (int i = 0; i < n; i++) {
            int leftMax = height[i];
            int rightMax = height[i];

            for (int j = 0; j < i; j++) {
                leftMax = max(leftMax, height[j]);
            }
            for (int j = i + 1; j < n; j++) {
                rightMax = max(rightMax, height[j]);
            }

            res += min(leftMax, rightMax) - height[i];
        }
        return res;
    }
};



//optimized approach On(n) time and O(1) space

int maxWater(vector<int> &arr) {
        // code here
        
        int left=0;
        int right=arr.size()-1;
        int water=0;
        int maxLeft=0;
        int maxRight=0;
        while(left<right){
            if(arr[left]<arr[right]){
                if(arr[left]>maxLeft){
                    maxLeft=arr[left];
                }
                water +=maxLeft-arr[left];
                left++;
            }
            else{
                if(arr[right]>maxRight){
                    maxRight=arr[right];
                }
                water +=maxRight-arr[right];
                right--;
            }
        }
        return water;
        
}
```

## Best Time to Buy and Sell Stock (LC 121)
@difficulty: easy
@tags: arrays, greedy
@frequency: high
@important: true

**Problem:** Given daily prices, find the maximum profit from one buy followed by one later sell.

**Idea:** Track the minimum price seen so far; at each day the best profit is price − minSoFar.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/buyAndSellStocks.cpp`)

```cpp
// Example:

// Input: prices = [7,1,5,3,6,4]
// Output: 5

// Explanation:

// Buy at 1
// Sell at 6
// Profit = 6 - 1 = 5


// Function to calculate maximum profit
int maxProfit(vector<int>& prices) {
    int minPrice = INT_MAX;   // Initialize minPrice to a very large number (infinity)
                               // This will track the lowest stock price seen so far
    int maxProfit = 0;        // Initialize maxProfit to 0
                               // This will store the maximum profit achievable

    // Loop through each day's price
    for (int i = 0; i < prices.size(); i++) {
        // Update minPrice if current price is smaller than minPrice
        minPrice = min(minPrice, prices[i]);

        // Calculate profit if we sell today (current price - minPrice seen so far)
        // Update maxProfit if this profit is greater than previous maxProfit
        maxProfit = max(maxProfit, prices[i] - minPrice);
    }

    // Return the maximum profit found
    return maxProfit;
}
      
//2nd approach

class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int n = prices.size();
        int maxProfit = 0;

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int profit = prices[j] - prices[i];
                maxProfit = max(maxProfit, profit);
            }
        }

        return maxProfit;
    }
};

//3nd approach


int maxProfit(vector<int>& prices) {

    //  Step 1: Store the first day's price as the minimum price initially
    // Because on day 0, the only price we know is prices[0]
    int minPrice = prices[0];

    // Step 2: Store maximum profit found so far
    // Initially profit = 0 because we haven't made any transaction yet
    int maxProfit = 0;

    //  Step 3: Total number of days (size of array)
    int n = prices.size();

    // Step 4: Start loop from day 1 because day 0 is already taken as minPrice
    for(int i = 1; i < n; i++){

        // If current price is smaller than our stored minPrice,
        // update minPrice because buying at a cheaper price is better
        if(minPrice > prices[i]){
            minPrice = prices[i];   // update minimum buying price
        }

        // Now calculate profit if we SELL today
        // Profit = Selling Price (today) - Buying Price (minPrice so far)
        int profit = prices[i] - minPrice;

        // If today's profit is more than previous best profit,
        // update maxProfit
        if(profit > maxProfit){
            maxProfit = profit;     // store the best profit
        }
    }

    // After checking all days, return the maximum profit possible
    return maxProfit;
}
```

## Maximum Subarray: Kadane's algorithm (LC 53)
@difficulty: medium
@tags: arrays, dp
@frequency: high
@important: true

**Problem:** Find the contiguous subarray with the largest sum.

**Idea:** Kadane: `curr = max(num, curr + num)`, `best = max(best, curr)`. A negative running sum is never worth carrying forward.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/maximumSubarray.cpp`)

```cpp
//Kaden's Algo

 /* int maxSubarray(vector<int>&nums){
    int maxSum=nums[0],currSum=nums[0];
    int n=nums.size();

    for(int i=0;i<n;i++){
        currSum=max(currSum,currSum+nums[i]);
        maxSum=max(maxSum,currSum);
    }
    return maxSum;
} */

#include <bits/stdc++.h>
using namespace std;

// Kadane's Algorithm: Find maximum subarray sum
int maxSubarray(vector<int>& nums) {
    int maxSum = nums[0];    // overall maximum sum
    int currSum = nums[0];   // current subarray sum
    int n = nums.size();

    for (int i = 1; i < n; i++) {  
        // Either start a new subarray at nums[i] OR extend the previous one
        currSum = max(nums[i], currSum + nums[i]);

        // Update global maximum
        maxSum = max(maxSum, currSum);
    }
    return maxSum;
}

//2nd approach
int maxSubarraySum(vector<int>& arr) {
    int n = arr.size();
    int maxi = INT_MIN;

    for (int i = 0; i < n; i++) {
        int sum = 0;

        for (int j = i; j < n; j++) {
            sum += arr[j];
            maxi = max(maxi, sum);
        }
    }

    return maxi;
}
```

## Maximum Product Subarray (LC 152)
@difficulty: medium
@tags: arrays, dp
@frequency: medium

**Problem:** Find the contiguous subarray with the largest product.

**Idea:** Keep both the max and min product ending here, because a negative number turns the smallest product into the largest. Swap them when the number is negative.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/maximumProductSubArray.cpp`)

```cpp
// Input: arr[] = [-2, 6, -3, -10, 0, 2]
// Output: 180
// Explanation: The subarray with maximum product is [6, -3, -10] 
//with product = 6 * (-3) * (-10) = 180.

//1st approach O(n2)
class Solution {
  public:
    int maxProduct(vector<int> &arr) {
      
        int n=arr.size();
        
        int maxPro=INT_MIN;
      
        for(int i=0;i<n;i++){
              int currPro=1;
            for(int j=i;j<n;j++){
             
                currPro =currPro*arr[j];
             
              maxPro=max(maxPro,currPro);
            }
        }
        return maxPro;
        
        
        
    }
};
//2nd Approach O(n)
class Solution {
public:
    int maxProduct(vector<int>& nums) {
        int maxProd = nums[0];
        int minProd = nums[0];
        int result = nums[0];

        for (int i = 1; i < nums.size(); i++) {
            if (nums[i] < 0)
                swap(maxProd, minProd);

            maxProd = max(nums[i], maxProd * nums[i]);
            minProd = min(nums[i], minProd * nums[i]);

            result = max(result, maxProd);
        }

        return result;
    }
};



//3nd approach

int maxProduct(vector<int>& arr) {

    // Number of elements in the array
    int n = arr.size();

    // This will store the final maximum product found
    // Initialized to INT_MIN to handle all-negative arrays
    int ans = INT_MIN;

    // prefix  -> product while scanning from left to right
    // suffix  -> product while scanning from right to left
    int prefix = 1, suffix = 1;

    // Single loop to scan the array from both directions
    for(int i = 0; i < n; i++) {

        // If prefix becomes 0, it means we encountered a zero
        // Zero breaks any product subarray
        // Reset to 1 so a new subarray can start from next element
        if(prefix == 0)
            prefix = 1;

        // Same logic for suffix scan (right to left)
        if(suffix == 0)
            suffix = 1;

        // Multiply current element while moving from left to right
        // This gives product of subarray ending at index i
        prefix = prefix * arr[i];

        // Multiply current element while moving from right to left
        // This gives product of subarray starting at index (n-1-i)
        suffix = suffix * arr[n - 1 - i];

        // Update the answer with the best product seen so far
        // We compare both prefix and suffix because:
        // - prefix handles normal cases
        // - suffix handles cases with odd number of negatives
        ans = max(ans, max(prefix, suffix));
    }

    // Final maximum product subarray
    return ans;
}
```

## Product of Array Except Self (LC 238)
@difficulty: medium
@tags: arrays, prefix-sum
@frequency: high
@important: true

**Problem:** Return an array where each element is the product of all other elements, without using division.

**Idea:** Left pass fills prefix products; right pass multiplies in a running suffix product.

**Complexity:** O(n) time, O(1) extra space (the output array doesn't count).

**My code** (`Arrays/productOfAnArrayExceptItself.cpp`)

```cpp
// Example

// Input:

// nums = [1,2,3,4]

// Output:

// [24,12,8,6]
 
vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();

    vector<int> prefix(n, 1);  // prefix[i] = product of elements before i
    vector<int> suffix(n, 1);  // suffix[i] = product of elements after i
    vector<int> ans(n);        // final result

    // Build prefix product
    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] * nums[i - 1];
    }

    // Build suffix product
    for (int i = n - 2; i >= 0; i--) {
        suffix[i] = suffix[i + 1] * nums[i + 1];
    }

    // Build answer using prefix and suffix
    for (int i = 0; i < n; i++) {
        ans[i] = prefix[i] * suffix[i];
    }

    return ans;
} 
//brute force approach O(n^2) time and O(1) space

// nums = [1,2,3,4]

// Output:

// [24,12,8,6]

vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n);

    for (int i = 0; i < n; i++) {
        int product = 1;

        for (int j = 0; j < n; j++) {
            if (i != j) {
                product *= nums[j];
            }
        }

        ans[i] = product;
    }

    return ans;
}

//3rd  approach 
vector<int> productExceptSelf(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 1);

    int prefix = 1;
    for (int i = 0; i < n; i++) {
        ans[i] = prefix;
        prefix *= nums[i];
    }

    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) {
        ans[i] *= suffix;
        suffix *= nums[i];
    }

    return ans;
}
```

## Longest Consecutive Sequence (LC 128)
@difficulty: medium
@tags: arrays, hashing
@frequency: high
@important: true

**Problem:** Find the length of the longest run of consecutive integers (order in the array doesn't matter).

**Idea:** Put everything in a hash set. Only start counting from numbers whose `x − 1` isn't in the set, so each run is walked once.

**Complexity:** O(n) time, O(n) space.

**My code** (`Arrays/longestConsecutiveSeq.cpp`)

```cpp
// Input: nums = [100,4,200,1,3,2]
// Output: 4
// Explanation: The longest consecutive elements sequence is [1, 2, 3, 4]. Therefore its length is 4. 

class Solution
{
public:
    int longestConsecutive(vector<int> &nums)
    {
        if (nums.size() == 0)
        {
            return 0;
        }
        int cnt = 1;
        unordered_set<int> st;

        st.insert(nums.begin(), nums.end());
        vector<int> v(st.begin(), st.end());
        sort(v.begin(), v.end());
        int lngst = 1;
        for (int i = 1; i < v.size(); i++)
        {
            if (v[i - 1] + 1 == v[i])
            {
                cnt++;
            }
            else
            {
                cnt = 1;
            }
            lngst = max(lngst, cnt);
        }
        return lngst;
    }
};

//brute force approach
int longestConsecutive(vector<int>& nums) {

    // Edge case:
    // If array is empty, no sequence exists.
    if(nums.empty())
        return 0;

    // Sort the array so consecutive numbers
    // become adjacent.
    sort(nums.begin(), nums.end());

    int cnt = 1;       // Current sequence length
    int longest = 1;   // Maximum sequence length found

    for(int i = 1; i < nums.size(); i++) {

        // Ignore duplicates.
        // Example: [1,2,2,3]
        if(nums[i] == nums[i - 1])
            continue;

        // Consecutive number found.
        // Example: 2 follows 1
        if(nums[i] == nums[i - 1] + 1)
            cnt++;

        // Sequence broken.
        // Start counting a new sequence.
        else
            cnt = 1;

        // Update answer
        longest = max(longest, cnt);
    }

    return longest;
}
```

## Merge Intervals (LC 56)
@difficulty: medium
@tags: arrays, sorting, intervals
@frequency: high
@important: true

**Problem:** Merge all overlapping intervals.

**Idea:** Sort by start. If the next start ≤ the last merged end, extend the end; otherwise start a new interval.

**Complexity:** O(n log n) time, O(n) space for the output.

**My code** (`Arrays/mergeIntervals.cpp`)

```cpp
// Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, 
// and return an array of the non-overlapping intervals that cover all the intervals in the input.

 

// Example 1:

// Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
// Output: [[1,6],[8,10],[15,18]]
// Explanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].
// Example 2:

// Input: intervals = [[1,4],[4,5]]
// Output: [[1,5]]
// Explanation: Intervals [1,4] and [4,5] are considered overlapping.
// Example 3:

// Input: intervals = [[4,7],[1,4]]
// Output: [[1,7]]
// Explanation: Intervals [1,4] and [4,7] are considered overlapping.

// Function to merge overlapping intervals
vector<vector<int>> merge(vector<vector<int>>& intervals) {
    // Step 1: Handle the edge case of empty input
    // If the input vector is empty, there are no intervals to merge, so return an empty vector
    if (intervals.empty())
        return {};

    // Step 2: Sort the intervals based on the starting point of each interval
    // Sorting ensures that if intervals overlap, they will be next to each other
    sort(intervals.begin(), intervals.end());

    // Step 3: Create a vector to store the merged intervals
    vector<vector<int>> merged;
                                
    // Step 4: Push the first interval into the merged vector as a starting point
    merged.push_back(intervals[0]);

    // Step 5: Iterate over the remaining intervals
    for (int i = 1; i < intervals.size(); i++) {
        // merged.back() gives the last interval in the merged vector
        // intervals[i] is the current interval we are examining

        // Step 5a: Check if the current interval overlaps with the last merged interval
        // Overlap condition: start of current interval <= end of last merged interval
        if (intervals[i][0] <= merged.back()[1]) {
            // Step 5b: If there is an overlap, merge them by updating the end of the last merged interval
            // max(merged.back()[1], intervals[i][1]) ensures we take the farthest end point
            merged.back()[1] = max(merged.back()[1], intervals[i][1]); // corrected index from [i] to [1]
        } else {
            // Step 5c: If there is no overlap, just add the current interval to merged
            merged.push_back(intervals[i]);
        }
    }

    // Step 6: Return the merged intervals
    return merged;
}


// #include <vector>
// #include <algorithm>
// using namespace std;

// vector<vector<int>> merge(vector<vector<int>>& intervals) {
//     // Step 1: Sort intervals by starting time
//     sort(intervals.begin(), intervals.end());

//     // Step 2: Result vector to store merged intervals
//     vector<vector<int>> merged;

//     // Step 3: Process each interval
//     for (int i = 0; i < intervals.size(); i++) {
//         // Take the current interval
//         vector<int> interval = intervals[i];

//         // If merged is empty OR current interval does not overlap with last merged
//         if (merged.empty() || merged.back()[1] < interval[0]) {
//             // Add the interval directly
//             merged.push_back(interval);
//         } else {
//             // Overlap case → update the end of last merged interval
//             merged.back()[1] = max(merged.back()[1], interval[1]);
//         }
//     }

//     // Step 4: Return result
//     return merged;
// }





//in my Language

vector<vector<int>> mergeIntervals(vector<vector<int>> intervals){
    
    int n = intervals.size();

    // Stores the final merged intervals
    vector<vector<int>> merged;

    // Sort intervals based on starting time
    sort(intervals.begin(), intervals.end());

    // Push the first interval into answer
    merged.push_back(intervals[0]);

    // Traverse remaining intervals
    for(int i = 1; i < n; i++){

        // If current interval overlaps with
        // the last interval present in merged
        if(intervals[i][0] <= merged.back()[1]){

            // Merge by updating the ending point
            merged.back()[1] =
                max(intervals[i][1], merged.back()[1]);

        }
        else{

            // No overlap, add current interval
            // as a new interval
            merged.push_back(intervals[i]);
        }
    }

    // Return merged intervals
    return merged;
}    

//2nd variation of the problem
//You are given a list of non-overlapping intervals intervals, where
// each interval is represented as [start, end] and the list is sorted by start time.

// You are also given a new interval newInterval = [start, end].

// Your task is to insert newInterval into the existing list such that:

// The list remains sorted by start time

// There are no overlapping intervals

// Any overlapping intervals are merged

// Finally, return the updated list of intervals.





// Algorithm (my Approach)

// Instead of manually finding the correct position for newInterval, we do the following:

// Insert newInterval into the list

// Sort all intervals based on start time

// Merge overlapping intervals using a single pass

// This converts the problem into the classic Merge Intervals problem.\


vector<vector<int>> insert(vector<vector<int>>& intervals,
                           vector<int>& newInterval) {

    // STEP 1:
    // Insert the new interval into the existing list
    // This removes the headache of finding the correct position manually
    intervals.push_back(newInterval);

    // STEP 2:
    // Sort all intervals based on start time
    // Sorting ensures that overlapping intervals appear next to each other
    sort(intervals.begin(), intervals.end());

    // STEP 3:
    // This vector will store the final merged intervals
    vector<vector<int>> merged;

    // Push the first interval as the starting point
    merged.push_back(intervals[0]);

    // STEP 4:
    // Traverse remaining intervals and merge if needed
    for (int i = 1; i < intervals.size(); i++) {

        // Check if current interval overlaps with the last merged interval
        // Overlap condition:
        // current start <= previous end
        if (intervals[i][0] <= merged.back()[1]) {

            // Merge intervals by extending the end time
            // We take the maximum end value
            merged.back()[1] = max(merged.back()[1], intervals[i][1]);

        } else {
            // No overlap → safe to add as a new interval
            merged.push_back(intervals[i]);
        }
    }

    // STEP 5:
    // Return the merged list of intervals
    return merged;
}


//https://tinyurl.com/2p8f7v9k

//https://tinyurl.com/SAPLABS-2027batch
```

## Contains Duplicate (LC 217)
@difficulty: easy
@tags: arrays, hashing
@frequency: medium

**Problem:** Return true if any value appears at least twice.

**Idea:** Insert into a hash set and return true the moment an insert finds the value already there.

**Complexity:** O(n) time, O(n) space. Sorting first: O(n log n) time, O(1) space.

**My code** (`Arrays/containsDuplicate.cpp`)

```cpp
bool containsDuplicate(vector<int> &nums)
{
    unordered_set<int> set; // Create a set to store unique elements

    // Iterate over each number in the array
    for (int num : nums)
    {
        if (set.count(num))
        {                // Check if num already exists in the set
            return true; // Duplicate found, return true immediately
        }
        set.insert(num); // Otherwise, insert num into the set
    }

    return false;// No duplicates found after checking all elements
}                
                    
// Sabse pehle hum ek unordered_set banate hain jisme hum ab tak mile hue unique numbers ko store
// karenge kyunki set duplicate values allow nahi karta aur fast check karne me help karta hai.
// Uske baad hum vector ke har element par ek loop chalate hain aur ek - ek karke har number ko 
// dekhte hain.Har number ke liye hum set.count(num) use karke check karte hain ki kya ye number 
// pehle se set me maujood hai ya nahi.Agar count 1 milta hai matlab ye number pehle aa chuka hai,
// to hum turant true return kar dete hain kyunki duplicate mil gaya.Agar number set me nahi hai 
// to hum usko set.insert(num) karke set me daal dete hain taaki aage dobara aaye to pakda ja sake.
// Ye process tab tak chalta rehta hai jab tak pura vector khatam na ho jaye, aur agar pura loop
// chalne ke baad bhi koi duplicate nahi milta to last me hum false return kar dete hain, iska 
// matlab array ke saare elements unique the aur koi bhi duplicate exist nahi karta.

//2nd
bool containsDuplicate(vector<int>& nums) 
{
    unordered_set<int> s(nums.begin(), nums.end());
    return s.size() != nums.size();
}

//3rd

bool containsDuplicate(vector<int> &nums)
{
    unordered_map<int, int> freq;

    for (int num : nums)
    {
        freq[num]++;
    }

    for (auto &p : freq)
    {
        if (p.second > 1)
            return true;
    }

    return false;
}

//if q asks return the new arry after removing duplicate

vector<int> removeDuplicates(vector<int>& nums) {
    if (nums.size() == 0) return {};

    int i = 0;

    for (int j = 1; j < nums.size(); j++) {
        if (nums[j] != nums[i]) {
            i++;
            nums[i] = nums[j];
        }
    }

    // create new vector with unique elements
    vector<int> ans;

    for (int k = 0; k <= i; k++) {
        ans.push_back(nums[k]);
    }

    return ans;
}

//if q asks return the new arry after removing duplicate

vector<int> removeDuplicates(vector<int> &nums)
{
    // hashmap to store frequency of each number
    // key = number, value = how many times it appeared
    unordered_map<int, int> freq;

    // this vector will store final answer
    // only unique elements will be pushed here
    vector<int> ans;


    // loop through each element of input vector nums
    // num will take value of each element one by one
    for (int num : nums)
    {
        // check if this number is seen first time
        // freq[num] gives current count of num in hashmap
        // if it is 0 → means not seen before
        if (freq[num] == 0)
        {
            // since first time seen,
            // push it into answer vector
            ans.push_back(num);
        }

        // increase frequency of this number
        // if first time → becomes 1
        // if second time → becomes 2
        // and so on
        freq[num]++;
    }

    // return vector that contains only unique elements
    return ans;
}

//brute force approach O(n^2) time and O(1) space
bool containsDuplicate(vector<int> &nums)
{
    int n = nums.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (nums[i] == nums[j]) {
                return true; // Duplicate found
            }
        }
    }
    return false; // No duplicates found
}
//sorting approach O(nlogn) time and O(1) space
bool containsDuplicate(vector<int> &nums)
{
    sort(nums.begin(), nums.end()); // Sort the array
    for (int i = 1; i < nums.size(); i++) {
        if (nums[i] == nums[i - 1]) {
            return true; // Duplicate found
        }
    }
    return false; // No duplicates found
}
```

## Contains Duplicate II (LC 219)
@difficulty: easy
@tags: arrays, hashing, sliding-window
@frequency: low

**Problem:** Return true if two equal values exist at indices i and j with |i − j| ≤ k.

**Idea:** Map each value to its last seen index and check the distance when it repeats (or keep a sliding window set of size k).

**Complexity:** O(n) time with `unordered_map`, O(n) space.

> **Note on my code:** The file uses `map`, which is ordered, so each lookup is O(log n). `unordered_map` makes it O(n) overall.

**My code** (`Arrays/containsDuplicate2.cpp`)

```cpp
bool containsNearbyDuplicate(vector<int>& nums, int k) {

    // Store:
    // number -> last seen index
    map<int, int> mp;

    for (int i = 0; i < nums.size(); i++) {

        // If current number was seen before
        // and index difference is <= k,
        // then we found a nearby duplicate.
        if (mp.count(nums[i]) && i - mp[nums[i]] <= k)
            return true;

        // Update/store latest index of current number
        mp[nums[i]] = i;
    }

    // No nearby duplicate found
    return false;
}

// brute force approach O(n^2) time and O(1) space
class Solution {
public:
    bool containsNearbyDuplicate(vector<int>& nums, int k) {
        int n = nums.size();

        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (j - i > k)
                    break;

                if (nums[i] == nums[j])
                    return true;
            }
        }

        return false;
    }
};
```

## Sort Colors / Dutch National Flag (LC 75)
@difficulty: medium
@tags: arrays, sorting, two-pointers
@frequency: high
@important: true

**Problem:** Sort an array of 0s, 1s and 2s in place without a library sort.

**Idea:** Counting works in two passes. The one-pass version uses three pointers: `low` (next 0), `mid` (current), `high` (next 2); swap 0s to low and 2s to high.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/dutchNationalFlag.cpp`)

```cpp
#include <bits/stdc++.h>
using namespace std;

void solve(vector<int>& a)
{
    int c0=0,c1=0,c2=0;

    for(int x:a)
    {
        if(x==0) c0++;
        else if(x==1) c1++;
        else c2++;
    }

    int i=0;

    while(c0--) a[i++]=0;
    while(c1--) a[i++]=1;
    while(c2--) a[i++]=2;
}

//2nd. Dutch National Flag Problem
void dutchFlag(vector<int> &a)
{
    int l = 0;
    int m = 0;
    int h = a.size() - 1;

    while (m <= h)
    {
        if (a[m] == 0)
        {
            swap(a[l], a[m]);
            l++;
            m++;
        }
        else if (a[m] == 1)
        {
            m++;
        }
        else
        {
            swap(a[m], a[h]);
            h--;
        }
    }
}
```

**My code** (`Sorting/sortColors.cpp`)

```cpp
class Solution {
public:
    void sortColors(vector<int>& nums) {
        int low = 0;
        int mid = 0;
        int high = nums.size() - 1;

        while (mid <= high) {

            if (nums[mid] == 0) {
                // put 0 to the front
                swap(nums[mid], nums[low]);
                low++;
                mid++;
            }
            else if (nums[mid] == 1) {
                // 1 is already in correct region
                mid++;
            }
            else { // nums[mid] == 2
                // put 2 to the end
                swap(nums[mid], nums[high]);
                high--;
            }
        }
    }
};

//2nd approach

void sortColors(vector<int>&nums){

    sort(nums.begin(),nums.end());
}
```

## Segregate 0s and 1s
@difficulty: easy
@tags: arrays, two-pointers
@frequency: medium

**Problem:** Rearrange an array of 0s and 1s so that all 0s come before all 1s.

**Idea:** Two pointers from both ends: swap a 1 on the left with a 0 on the right (or count the zeros and refill).

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/arrangeZerosOnes.cpp`)

```cpp
// Given an array containing only 0s and 1s, rearrange the array so that all 0s come before all 1s.

// Example 1

// Input:
// arr = [0,1,0,1,1,0]

// Output:
// [0,0,0,1,1,1]

// Example 2

// Input:
// arr = [1,1,0,0]

// Output:
// [0,0,1,1]

void segregate0and1(vector<int>& arr) {
    int left = 0;
    int right = arr.size() - 1;

    while (left < right) {
        if (arr[left] == 0) {
            left++;
        }
        else if (arr[right] == 1) {
            right--;
        }
        else {
            swap(arr[left], arr[right]);
            left++;
            right--;
        }
    }
}
// 2nd approach
#include <vector>
using namespace std;

void segregate0and1(vector<int>& arr) {
    vector<int> vectorZero;
    vector<int> vectorOne;

    for (int num : arr) {
        if (num == 0)
            vectorZero.push_back(num);
        else
            vectorOne.push_back(num);
    }

    // merge using inbuilt function
    vectorZero.insert(vectorZero.end(), vectorOne.begin(), vectorOne.end());

    arr = vectorZero; // copy back
}
```

## Move Zeroes (LC 283)
@difficulty: easy
@tags: arrays, two-pointers
@frequency: high
@important: true

**Problem:** Move all 0s to the end while keeping the order of the non-zero elements.

**Idea:** A write pointer copies non-zeros forward (or swaps them forward); everything after it becomes 0.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/moveZeros.cpp`)

```cpp
// 1. Move Zeroes
// purpose:

// Move all 0s to the end.
// Keep the relative order of all non-zero elements the same
// Input : [0,1,0,3,12]
// Output: [1,3,12,0,0]

class Solution {
public:
    void moveZeroes(vector<int>& nums) {

        int j = 0;   // Position to place the next non-zero element

        for (int i = 0; i < nums.size(); i++) {

            if (nums[i] != 0) {
                swap(nums[i], nums[j]);
                j++;
            }
        }
    }
};

// 2nd approach
void moveZeroes(vector<int>& nums) {

    vector<int> nonZero;
    vector<int> zero;

    for (int num : nums) {
        if (num == 0)
            zero.push_back(num);
        else
            nonZero.push_back(num);
    }

    nonZero.insert(nonZero.end(), zero.begin(), zero.end());

    nums = nonZero;
}
```

## Squares of a Sorted Array (LC 977)
@difficulty: easy
@tags: arrays, two-pointers
@frequency: medium

**Problem:** Given a sorted array (with negatives), return the squares in sorted order.

**Idea:** The largest square is at one of the two ends. Compare ends and fill the result from the back.

**Complexity:** O(n) time, O(n) space for the result.

**My code** (`Arrays/leetcode977.cpp`)

```cpp
//Input: nums = [-4,-1,0,3,10]
// Output: [0,1,9,16,100]
// Explanation: After squaring, the array becomes [16,1,0,9,100].
// After sorting, it becomes [0,1,9,16,100].

class Solution {
public:
    vector<int> sortedSquares(vector<int>& nums) {
        
        int n = nums.size();
        
        vector<int> ans(n);   // result array
        
        int left = 0;
        int right = n - 1;
        int pos = n - 1;   // fill from end
        
        while (left <= right) {
            
            int leftSq = nums[left] * nums[left];
            int rightSq = nums[right] * nums[right];
            
            if (leftSq > rightSq) {
                ans[pos] = leftSq;
                left++;
            } else {
                ans[pos] = rightSq;
                right--;
            }
            
            pos--;
        }
        
        return ans;
    }
};

//brute force approach

vector<int> sortedSquares(vector<int>& nums) {

    for(int i = 0; i < nums.size(); i++) {
        nums[i] = nums[i] * nums[i];
    }

    sort(nums.begin(), nums.end());

    return nums;
}
```

## Merge Two Sorted Arrays (LC 88)
@difficulty: easy
@tags: arrays, two-pointers
@frequency: medium

**Problem:** Merge two sorted arrays into one sorted array.

**Idea:** Two pointers taking the smaller element each time. For LC 88 (merge into nums1 in place), fill from the back with three pointers so nothing gets overwritten.

**Complexity:** O(m + n) time. In-place from the back: O(1) extra space. The resize-and-sort approach is O((m + n) log(m + n)).

**My code** (`Arrays/mergeSortedArray.cpp`)

```cpp
vector<int> merge(vector<int>& arr1, vector<int>& arr2) {
    int i = 0, j = 0, k = 0;       // i -> index for arr1, j -> index for arr2, k -> index for merged array
    int n1 = arr1.size();          // size of first array
    int n2 = arr2.size();          // size of second array
    vector<int> merged(n1 + n2);   // create merged array of size n1+n2

    // Merge elements until we reach the end of either array
    while (i < n1 && j < n2) {
        if (arr1[i] < arr2[j]) {   // choose smaller element
            merged[k] = arr1[i];
            i++;                    // move index i forward
        } else {
            merged[k] = arr2[j];    // take element from arr2
            j++;                    // move index j forward
        }
        k++;                        // move merged array index forward
    }
    
    
    // Copy remaining elements of arr1 (if any)
    while (i < n1) {
        merged[k] = arr1[i];
        i++;
        k++;
    } 

    // Copy remaining elements of arr2 (if any)
    while (j < n2) {
        merged[k] = arr2[j];
        j++;
        k++;
    }

    return merged;   // return the merged sorted array
}

//2nd approach

void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {
        nums1.resize(m);

        // insert all elements of nums2
        nums1.insert(nums1.end(), nums2.begin(), nums2.end());

        // sort the whole array
        sort(nums1.begin(), nums1.end());
    }


//3rd approach

     void merge(vector<int>& nums1, int m, vector<int>& nums2, int n) {

        vector<int> temp(m + n);

        std::merge(nums1.begin(), nums1.begin() + m,
                   nums2.begin(), nums2.begin() + n,
                   temp.begin());

        nums1 = temp;
    }
```

## Reorder array: first, last, second, second-last…
@difficulty: easy
@tags: arrays, two-pointers
@frequency: low

**Problem:** Return the array in the order first, last, second, second-last, and so on.

**Idea:** Two pointers from both ends, appending alternately; add the middle element once if the length is odd.

**Complexity:** O(n) time, O(n) space.

**My code** (`Arrays/reorderArray.cpp`)

```cpp
// The reordered array should follow this pattern:

// First element
// Last element
// Second element
// Second last element
// Third element
// Third last element
// ...and so on.

// Return the reordered array.

// Example 1

// Input

// arr = [1, 2, 3, 4, 5]

// Output

// [1, 5, 2, 4, 3]

vector<int> reorderArray(vector<int>& arr) {
    int left=0;
    int right=arr.size()-1;
    vector<int> result;
    while (left <right) {
       result.push_back(arr[left]);
       left++;
       result.push_back(arr[right]);
       right--;
    }
    if(left==right){
        result.push_back(arr[left]);
    }
    return result;
}
```

## Maximum sum subarray of size k
@difficulty: easy
@tags: arrays, sliding-window
@frequency: medium

**Problem:** Find the maximum sum of any contiguous subarray of length k.

**Idea:** Fixed-size sliding window: add the new right element, subtract the element leaving on the left.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/subarrayK.cpp`)

```cpp
// Given an integer array nums and an integer k,
// find the maximum sum of any contiguous subarray of size k.

// Return the maximum sum.

// If k > nums.length, return -1.

// Example 1
// Input: nums = [2,1,5,1,3,2], k = 3
// Output: 9

// Explanation:

// [2,1,5] = 8
// [1,5,1] = 7
// [5,1,3] = 9  ← max
// [1,3,2] = 6




int maxSumBF(vector<int>& a)
{
    int n = a.size();
    int k = 3;

    int maxi = INT_MIN;

    for(int i = 0; i <= n - k; i++)
    {
        int sum = 0;

        for(int j = i; j < i + k; j++)
        {
            sum += a[j];
        }

        maxi = max(maxi, sum);
    }

    return maxi;
}
//sliding window

int maxSumSW(vector<int>& a, int k)
{
    int n = a.size();

    if(k > n) return -1;

    int sum = 0;

    // first window
    for(int i = 0; i < k; i++)
    {
        sum += a[i];
    }

    int maxi = sum;

    // slide window
    for(int i = k; i < n; i++)
    {
        sum += a[i];
        sum -= a[i - k];

        maxi = max(maxi, sum);
    }

    return maxi;
}
```

## Minimum Size Subarray Sum (LC 209)
@difficulty: medium
@tags: arrays, sliding-window
@frequency: medium

**Problem:** Find the shortest contiguous subarray whose sum is ≥ target (0 if none).

**Idea:** Variable window: expand right; while the sum is ≥ target, record the length and shrink from the left.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/minSizeSubarraySum.cpp`)

```cpp
// Question: Minimum Size Subarray Sum

// Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target.

// If there is no such subarray, return 0.

// Example 1
// target = 7
// nums = [2,3,1,2,4,3]

// Output:

// 2

// Explanation:

// [4,3]

#include<bits/stdc++.h>
using namespace std;
// Function to find minimum length subarray
// whose sum is >= target
int minSubArrayLen(int target, vector<int>& nums)
{
    // size of array
    int n = nums.size();

    // low pointer -> start of window
    int low = 0;

    // current window sum
    int sum = 0;

    // store minimum length found
    // start with very large number
    int minLen = INT_MAX;


    // high pointer -> end of window
    // we move high to expand window
    for(int high = 0; high < n; high++)
    {
        // add current element to window sum
        // window expands to right
        sum += nums[high];  


        // if condition satisfied,
        // shrink window from left
        while(sum >= target)
        {
            // update minimum length
            // window length = high - low + 1
            minLen = min(minLen, high - low + 1);


            // remove left element from sum
            sum -= nums[low];

            // move low forward
            // window shrinks from left
            low++;
        }
    }


    // if no valid subarray found
    if(minLen == INT_MAX)
        return 0;

    // return minimum length found
    return minLen;
}

//bruteforce approach

int minSubArrayLen(int target, vector<int>& nums) {

    int n = nums.size();

    int minLen = INT_MAX;

    // Choose every index as starting point
    for(int i = 0; i < n; i++) {

        int sum = 0;

        // Extend subarray from i to j
        for(int j = i; j < n; j++) {

            sum += nums[j];

            // Valid subarray found
            if(sum >= target) {

                minLen = min(minLen, j - i + 1);

                // No need to extend further
                break;
            }
        }
    }
     // if no valid subarray found
    if(minLen == INT_MAX)
        return 0;

    return minLen;
}
```

## Sliding Window Maximum (LC 239)
@difficulty: hard
@tags: arrays, sliding-window, deque
@frequency: high
@important: true

**Problem:** Return the maximum of every window of size k.

**Idea:** Monotonic deque of indices with decreasing values: pop smaller values from the back, pop the front when it leaves the window; the front is the max.

**Complexity:** O(n) time, O(k) space.

**My code** (`Arrays/slidingWindowMax.cpp`)

```cpp
// nums = [1,3,-1,-3,5,3,6,7], k = 3

// Output:

// [3,3,5,5,6,7]

// Explanation:

// Window             Maximum
// ---------------    -------
// [1  3 -1] -3 5 3 6 7    3
// 1 [3 -1 -3] 5 3 6 7     3
// 1 3 [-1 -3 5] 3 6 7     5
// 1 3 -1 [-3 5 3] 6 7     5
// 1 3 -1 -3 [5 3 6] 7     6
// 1 3 -1 -3 5 [3 6 7]     7

class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
        
        // This vector will store the maximum of each sliding window
        vector<int> result;

        // n = total number of elements in the array
        int n = nums.size();

        // We slide the window from left to right
        // Last starting index = n - k
        // Because window size is k
        for (int i = 0; i <= n - k; i++) {

            // Assume the first element of the window is the maximum
            // Window starts at index i
            int maxi = nums[i];

            // Now check all elements inside this window
            // Window range: i → i + k - 1
            for (int j = i; j < i + k; j++) {

                // Compare current element with maxi
                // Update maxi if nums[j] is larger
                maxi = max(maxi, nums[j]);
            }

            // After scanning the full window,
            // store the maximum value in result
            result.push_back(maxi);
        }

        // Return the list of window maximums
        return result;
    }
};



// 2nd approach

class Solution {
public:
    vector<int> maxSlidingWindow(vector<int>& nums, int k) {
          int n = nums.size();
        vector<int> ans;
        deque<int> dq; 

        for (int i = 0; i < n; i++) {

           
            if (!dq.empty() && dq.front() <= i - k) {
                dq.pop_front();
            }

           
            while (!dq.empty() && nums[dq.back()] < nums[i]) {
                dq.pop_back();
            }

  
            dq.push_back(i);


            if (i >= k - 1) {
                ans.push_back(nums[dq.front()]);
            }
        }

        return ans;
    }
};
```

## Top K Frequent Elements (LC 347)
@difficulty: medium
@tags: arrays, hashing, heap
@frequency: high
@important: true

**Problem:** Return the k most frequent elements.

**Idea:** Count with a hash map, then keep a min-heap of size k (or bucket-sort by frequency for O(n)).

**Complexity:** O(n log k) time with a heap, O(n) space.

**My code** (`Arrays/topKelement.cpp`)

```cpp
// Problem Statement:

// Given an integer array nums and an integer k, return the k most frequent elements.

// You may return the answer in any order.

// Example 1
// Input:
// nums = [1,1,1,2,2,3], k = 2

// Output:
// [1,2]

// Explanation:

// 1 appears 3 times
// 2 appears 2 times
// 3 appears 1 time

// The two most frequent elements are 1 and 2.

class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int,int> freq;

        // Count frequency
        for (int x : nums) {
            freq[x]++;
        }

        // Store as {frequency, number}
        vector<pair<int,int>> v;
        for (auto it : freq) {
            v.push_back({it.second, it.first});
        }

        // Sort in descending order of frequency
        sort(v.rbegin(), v.rend()); 
        //or
        // sort(v.begin(),v.end(),greater<pair<int,int>>());
        
        // Pick top k
        vector<int> res;
        for (int i = 0; i < k; i++) {
            res.push_back(v[i].second);
        }

        return res;
    }
};

//Brute Force Approach

class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {

        unordered_map<int,int> freq;

        // Count frequency
        for(int x : nums)
            freq[x]++;

        vector<int> ans;

        // Find max frequency element k times
        while(k--) {

            int maxFreq = 0;
            int num = 0;

            for(auto it : freq) {

                if(it.second > maxFreq) {
                    maxFreq = it.second;
                    num = it.first;
                }
            }

            ans.push_back(num);

            // Remove it so it won't be chosen again
            freq.erase(num);
        }

        return ans;
    }
};
//using priority queue
class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {

        unordered_map<int, int> freq;

        // Count frequency
        for (int x : nums) {
            freq[x]++;
        }

        // {frequency, number}
        priority_queue<pair<int, int>> pq;
        // it.first  = number
// it.second = frequency
// Store them as {frequency, number} 
// Example: 1 appears 3 times → {3,1}
//          2 appears 2 times → {2,2}
//          3 appears 1 time  → {1,3}
// Max heap keeps the pair with highest frequency at the top
for (auto it : freq) {
    pq.push({it.second, it.first});
}
        // Put all elements into max heap
        for (auto it : freq) {
            pq.push({it.second, it.first});
        }

        vector<int> ans;

        // Get k most frequent elements
        while (k--) {
            ans.push_back(pq.top().second);
            pq.pop();
        }

        return ans;
    }
};
```

## Rotate Image 90° clockwise (LC 48)
@difficulty: medium
@tags: arrays, matrix
@frequency: medium

**Problem:** Rotate an n × n matrix 90° clockwise in place.

**Idea:** Transpose the matrix, then reverse every row.

**Complexity:** O(n²) time, O(1) space.

**My code** (`Arrays/rotateImage90degrees.cpp`)

```cpp
// Function to rotate the given n x n matrix by 90 degrees clockwise
// The rotation is done in-place (no extra matrix is used)
void rotate(vector<vector<int>>& matrix) {
    int n = matrix.size(); // Get the size of the matrix (n x n)

    // Step 1: Transpose the matrix
    // Transpose means converting rows into columns.
    // For example:
    // [1 2 3]       [1 4 7]
    // [4 5 6]  -->  [2 5 8]
    // [7 8 9]       [3 6 9]
    //
    // We only swap elements above the diagonal (j > i),
    // otherwise each pair will be swapped twice and cancel out.

    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            swap(matrix[i][j], matrix[j][i]);
        }
    }
    

    // Step 2: Reverse each row
    // After transposing, reversing each row will rotate the matrix by 90°.
    // Example after transpose:
    // [1 4 7]    [7 4 1]
    // [2 5 8] -> [8 5 2]
    // [3 6 9]    [9 6 3]
    //
    // Which is the final rotated matrix.
    for (int i = 0; i < n; i++) {
        reverse(matrix[i].begin(), matrix[i].end());
    }
}. //s2r(swap with 2 loops and reverse each row)

//for anticlockwise rotation

#include <vector>
using namespace std;

class Solution {
public:
    void rotate(vector<vector<int>>& matrix) {
        int n = matrix.size();

        // Step 1: Reverse entire matrix (top row ↔ bottom row)
        reverse(matrix.begin(), matrix.end());

        // Step 2: Transpose
        for(int i = 0; i < n; i++) {
            for(int j = i + 1; j < n; j++) {
                swap(matrix[i][j], matrix[j][i]);
            }
        }
    }
};// r2s(reverse and then swap with 2 loops)
```

## Spiral Matrix (LC 54)
@difficulty: medium
@tags: arrays, matrix
@frequency: medium

**Problem:** Return all elements of a matrix in spiral order.

**Idea:** Keep top, bottom, left and right boundaries; walk each edge and shrink that boundary, checking the bounds before the bottom row and left column.

**Complexity:** O(m·n) time, O(1) extra space.

**My code** (`Arrays/spiralMatrix.cpp`)

```cpp
class Solution {
public:
    vector<int> spiralOrder(vector<vector<int>>& a) {

        int n = a.size();
        int m = a[0].size();

        vector<int> ans;

        int top = 0;
        int bottom = n - 1;
        int left = 0;
        int right = m - 1;

        while (top <= bottom && left <= right) {

            // 1. Left to Right
            for (int j = left; j <= right; j++) {
                ans.push_back(a[top][j]);
            }
            top++;

            // 2. Top to Bottom
            for (int i = top; i <= bottom; i++) {
                ans.push_back(a[i][right]);
            }
            right--;

            // 3. Right to Left
            if (top <= bottom) {
                for (int j = right; j >= left; j--) {
                    ans.push_back(a[bottom][j]);
                }
                bottom--;
            }

            // 4. Bottom to Top
            if (left <= right) {
                for (int i = bottom; i >= top; i--) {
                    ans.push_back(a[i][left]);
                }
                left++;
            }
        }

        return ans;
    }
};
```

## The Celebrity Problem
@difficulty: medium
@tags: arrays, two-pointers, stack
@frequency: medium

**Problem:** At a party, a celebrity is known by everyone and knows no one. Given M[i][j] = 1 if i knows j, find the celebrity or return −1.

**Idea:** Elimination: if a knows b, a isn't the celebrity, otherwise b isn't. One candidate survives; verify its row is all 0 and its column all 1 (except itself).

**Complexity:** O(n) time, O(1) space with two pointers (O(n) with a stack).

**My code** (`Arrays/celebrityProblem.cpp`)

```cpp
// You are given N people at a party.

// You are also given a matrix M where:

// M[i][j] = 1  → Person i knows Person j
// M[i][j] = 0  → Person i does NOT know Person j

// Your task is to find the celebrity.

// A celebrity is a person who satisfies both conditions:

// The celebrity knows nobody.
// Everybody else knows the celebrity.

// If such a person exists, return their index.

// Otherwise, return -1.
//       0 1 2
//     --------
// 0 |   0 1 1
// 1 |   0 0 1
// 2 |   0 0 0

// Read the matrix

// Person 0 knows:

// Person 1
// Person 2

// Person 1 knows:

// Person 2

// Person 2 knows:

// Nobody

// Now check each person.

// Person 0

// Knows people.

//  Cannot be celebrity.

// Person 1

// Knows person 2.

//Cannot be celebrity.

// Person 2

// Knows nobody 

// Does everyone know person 2?

// Person 0 knows 2 
// Person 1 knows 2 

// So person 2 is the celebrity.

// Answer = 2



// 1st approach brute force
// Time complexity: O(N^2)
// Space complexity: O(1)
int celebrity(vector<vector<int>> &M, int n) {
    for (int i = 0; i < n; i++) {
        bool isCelebrity = true;
        for (int j = 0; j < n; j++) {
            if (i != j) {
               // Condition 1:
            // Celebrity should not know anyone
            // Condition 2:
            // Everyone should know the celebrity
                if (M[i][j] == 1 || M[j][i] == 0) {
                    isCelebrity = false;
                    break;
                }

            }
        }
        if (isCelebrity) {
            return i; // Found the celebrity
        }
    }
    return -1; // No celebrity found
}
//2nd approach using two pointer
// Time complexity: O(N)
// Space complexity: O(N)

int celebrity(vector<vector<int>> &M, int n) {
    int a = 0;
    int b = n - 1;

    while (a < b) {
        if (M[a][b] == 1) {
            // a knows b, so a cannot be celebrity
            a++;
        } else {
            // a does not know b, so b cannot be celebrity
            b--;
        }
    }

    // Now a is the only candidate for celebrity
    for (int i = 0; i < n; i++) {
        if (i != a) {
            // Check if a knows anyone or if anyone doesn't know a
            if (M[a][i] == 1 || M[i][a] == 0) {
                return -1; // Not a celebrity
            }
        }
    }

    return a; // Found the celebrity
}
```

## Trionic Array I
@difficulty: easy
@tags: arrays
@frequency: low

**Problem:** Check whether an array is strictly increasing, then strictly decreasing, then strictly increasing again, with each phase non-empty.

**Idea:** Walk the three phases with one index and check each phase moved at least one step and the last one reaches the end.

**Complexity:** O(n) time, O(1) space.

**My code** (`Arrays/trionicArray1.cpp`)

```cpp
// Because a trionic array is an array that has 3 phases:
// Strictly increasing
// Strictly decreasing
// Strictly increasing again
// So it looks like this pattern:
//  up → down →  up

// // Example 1
// Input:
// nums = [1,3,5,4,2,6,8]

// Output:
// true

// Explanation:
// 1 < 3 < 5   (increasing)
// 5 > 4 > 2   (decreasing)
// 2 < 6 < 8   (increasing)


class Solution {
public:
    bool isTrionic(vector<int>& nums) {
        int n=nums.size();
        int i=1;
        while(i<n && nums[i-1]<nums[i]){
            i++;
        }
        int p=i-1;

        while(i<n && nums[i-1]>nums[i]){
            i++;
        }
        int q=i-1;

        while(i<n && nums[i-1]<nums[i]){
            i++;
        }
        int flag=i-1;

        return ((p!=0) && (p!=q) && (flag==n-1) && (flag!=q));

    }
};

class Solution {
public:
    bool isTrionic(vector<int>& nums) {

        int n = nums.size();
        int i = 1;
       // Phase 1: Increasing
        while (i < n && nums[i - 1] < nums[i]) {
            i++;
        }
        // We must have at least one increasing step
        if (i == 1) {
            return false;
        }
        // Phase 2: Decreasing
        int decreasingStart = i;

        while (i < n && nums[i - 1] > nums[i]) {
            i++;
        }

        // We must have at least one decreasing step
        if (i == decreasingStart || i == n) {
            return false;
        }

        // Phase 3: Increasing again
        int increasingAgainStart = i;

        while (i < n && nums[i - 1] < nums[i]) {
            i++;
        }

        // We must have at least one increasing step
        if (i == increasingAgainStart) {
            return false;
        }

        // We must have reached the end
        if (i != n) {
            return false;
        }

        return true;
    }
};
```

## Largest Number (LC 179)
@difficulty: medium
@tags: arrays, sorting, strings
@frequency: medium

**Problem:** Arrange non-negative integers so they form the largest number; return it as a string.

**Idea:** Sort the numbers as strings with the comparator `a + b > b + a`. If the first one is "0", the answer is "0".

**Complexity:** O(n log n · k) time where k is the digit length, O(n) space.

**My code** (`Arrays/largestNumber.cpp`)

```cpp
// You are given a list of non-negative integers nums.
// Arrange them such that they form the largest possible number and return it as a string.

// Since the result may be very large, return the answer as a string instead of an integer.

//Example 1

// Input

// nums = [10, 2]


// Output

// "210"

//1st approach

class Solution {
public:
    string largestNumber(vector<int>& nums) {
        vector<string> s;

        // convert all numbers to strings
        for (int x : nums) {
            s.push_back(to_string(x));
        }

        // custom sort
        sort(s.begin(), s.end(), [](string &a, string &b) {
            return a + b > b + a;
        });

        // if the largest is "0", then all are zeros
        if (s[0] == "0") return "0";

        // build answer
        string result = "";
        for (string &x : s) result += x;

        return result;
    }
};
```

**My code** (`strings/formLargestNum.cpp`)

```cpp
// Input: arr[] = [3, 30, 34, 5, 9]
// Output: 9534330
// Explanation: Given numbers are [3, 30, 34, 5, 9], the arrangement [9, 5, 34, 3, 30] gives the largest value.

class Solution {
  public:
    string findLargest(vector<int> &arr) {
        // code here
        
       vector<string> res;
       for (int x : arr)
        res.push_back(to_string(x));

    // Step 2: custom sort
    sort(res.begin(), res.end(), [](string a, string b) {
        return a + b > b + a;
    });

    // Step 3: edge case (all zeros)
    if (res[0] == "0")
        return "0";

    // Step 4: build result
    string ans = "";
    for (string s : res)
        ans += s;

    return ans;
    }
};
```

# Strings

## Longest Substring Without Repeating Characters (LC 3)
@difficulty: medium
@tags: strings, sliding-window, hashing
@frequency: high
@important: true

**Problem:** Find the length of the longest substring with no repeated characters.

**Idea:** Sliding window: store each character's last index; when a repeat is inside the window, jump the left edge past it.

**Complexity:** O(n) time, O(min(n, alphabet)) space.

> **Note on my code:** `lengthOfLongestCommonSubstring.cpp` actually solves this same problem (the file name says "common substring"), so both files are shown here.

**My code** (`strings/longestSubStrWithoutDuplicate.cpp`)

```cpp
class Solution {
public:
    int lengthOfLongestSubstring(string s) {

        int ans = 0;

        for (int i = 0; i < s.size(); i++) {

            unordered_set<char> st;

            for (int j = i; j < s.size(); j++) {

                if (st.count(s[j]))
                    break;

                st.insert(s[j]);

                ans = max(ans, j - i + 1);
            }
        }

        return ans;
    }
};
//2nd approach

class Solution {
public:
    int lengthOfLongestSubstring(string s) {

        unordered_map<char, int> occ;

        int i = 0;
        int ans = 0;

        for (int j = 0; j < s.size(); j++) {

            occ[s[j]]++;

            while (occ[s[j]] > 1) {
                occ[s[i]]--;
                i++;
            }

            ans = max(ans, j - i + 1);
        }

        return ans;
    }
};
```

**My code** (`strings/lengthOfLongestCommonSubstring.cpp`)

```cpp
// Question: Longest Substring Without Repeating Characters

// Given a string s, find the length of the longest substring without repeating characters.

// A substring is a contiguous sequence of characters.

// Return the length of the longest such substring.

// Example 1
// Input: s = "abcabcbb"

// Output:

// 3

// Explanation:

// "abc"

// is the longest substring without repeating characters.

// Length:

// 3

//1st
int lengthOfLongestSubstring(string s) {

    unordered_map<char, int> mp;

    int left = 0;
    int maxLen = 0;

    for (int right = 0; right < s.length(); right++) {

        mp[s[right]]++;

        while (mp[s[right]] > 1) {
            mp[s[left]]--;
            left++;
        }

        maxLen = max(maxLen, right - left + 1);
    }

    return maxLen;
}




// 2nd bruteforce

int lengthOfLongestSubstring(string s) {
    int n = s.size();
    int maxLen = 0;

    for(int i = 0; i < n; i++) {

        unordered_set<char> st;

        for(int j = i; j < n; j++) {

            if(st.count(s[j])) {
                break;  // duplicate found
            }

            st.insert(s[j]);
            maxLen = max(maxLen, j - i + 1);
        }
    }

    return maxLen;
}

int lengthOfLongestSubstring(string s) {
    int n = s.size();
    int maxLen = 0;
    int i=0;
    set<char>st;
   for(int j=0;i<n;j++){

        while(st.count(s[j])){ //duplicate found
            st.erase(s[i]); //remove from left;
            
            i++;
        }
        st.insert(s[j]);

        maxLen=max(maxLen,j-i+1);
   }
   return maxLen;
}
```

## Longest Repeating Character Replacement (LC 424)
@difficulty: medium
@tags: strings, sliding-window
@frequency: medium

**Problem:** With at most k replacements, find the longest substring of one repeated character.

**Idea:** A window is valid while `length − maxFreq ≤ k`. Expand right; shrink left when invalid.

**Complexity:** O(n) time, O(26) space.

**My code** (`strings/longestRepeatingCharacterReplacement.cpp`)

```cpp
/* Input: s = "XYYX", k = 2

Output: 4 */

//bruteforce
class Solution {
public:
    int characterReplacement(string s, int k) {
        int n = s.size();
        int maxLen = 0;

        for (int i = 0; i < n; i++) {
            unordered_map<char, int> freq;

            for (int j = i; j < n; j++) {
                freq[s[j]]++;

                int maxFreq = 0;

                for (auto it : freq) {
                    maxFreq = max(maxFreq, it.second);
                }

                int len = j - i + 1;
                int replacementsNeeded = len - maxFreq;

                if (replacementsNeeded <= k) {
                    maxLen = max(maxLen, len);
                }
            }
        }

        return maxLen;
    }
};


//optimal

class Solution {
public:
    int characterReplacement(string s, int k) {

        unordered_map<char, int> occ;

        int i = 0;
        int ans = 0;
        int maxOccurrence = 0;

        for (int j = 0; j < s.size(); j++) {

            occ[s[j]]++;
            maxOccurrence = max(maxOccurrence, occ[s[j]]);

            if (j - i + 1 - maxOccurrence > k) {
                occ[s[i]]--;
                i++;
            }

            ans = max(ans, j - i + 1);
        }

        return ans;
    }
};
```

## Minimum Window Substring (LC 76)
@difficulty: hard
@tags: strings, sliding-window, hashing
@frequency: high
@important: true

**Problem:** Find the smallest substring of s that contains every character of t (with duplicates).

**Idea:** Count what's needed; expand right until everything is covered, then shrink left as far as possible while still covered, recording the best window.

**Complexity:** O(m + n) time, O(alphabet) space.

**My code** (`strings/minWindowSubstring.cpp`)

```cpp
// Given two strings s and t of lengths m and n respectively, return the minimum window substring 
// of s such that every character in t (including duplicates) is included in the window.

// If there is no such substring, return an empty string "".

// The test cases are generated such that the answer is unique.

// Example 1

// Input:

// s = "ADOBECODEBANC"
// t = "ABC"

// Output:

// "BANC"

// Explanation:

// The smallest substring of s that contains 'A', 'B', and 'C' is "BANC".


string minWindow(string s, string t) {
    unordered_map<char, int> freq;  // Map to store the required frequency of each character in t

    // Count frequency of each character in t
    for(char c : t) {
        freq[c]++;
    }

    int left = 0;           // Left pointer of sliding window
    int minLen = INT_MAX;   // Length of the smallest valid window found
    int start = 0;          // Start index of the smallest window
    int count = 0;          // Number of characters from t currently in the window

    // Expand the window with right pointer
    for(int right = 0; right < s.size(); right++) {
        char curr = s[right];

        // If this character is still needed, increment count
        if(freq[curr] > 0) {
            count++;
        }

        // Decrease the frequency of current character
        freq[curr]--;

        // Try to shrink the window from the left while it contains all characters of t
        while(count == t.size()) {
            // Update minimum window if current window is smaller
            if(minLen > right - left + 1) {
                minLen = right - left + 1;
                start = left;
            }

            char leftChar = s[left];  // Character at left pointer
            freq[leftChar]++;          // Put it back in the map

            // If this character is needed in the window, reduce count
            if(freq[leftChar] > 0) {
                count--;
            }

            left++;  // Shrink the window from the left
        }
    }

    // If no valid window was found, return a space
    if(minLen == INT_MAX) return " ";

    // Return the minimum window substring
    return s.substr(start, minLen);
}
```

## Permutation in String (LC 567)
@difficulty: medium
@tags: strings, sliding-window
@frequency: medium

**Problem:** Return true if s2 contains any permutation of s1 as a substring.

**Idea:** Fixed window of length |s1| with 26-letter counts; slide and compare the counts.

**Complexity:** O(n) time, O(26) space.

**My code** (`strings/permutationInString.cpp`)

```cpp
// Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise.

// In other words, return true if one of s1's permutations is a substring of s2.

// Example 1

// Input:

// s1 = "ab"
// s2 = "eidbaooo"

// Output:

// true

// Explanation:

// The substring "ba" exists in s2, and "ba" is a permutation of "ab".




class Solution {
public:
    bool checkInclusion(string s1, string s2) {

        // Step 1: Get lengths of both strings
        int n1 = s1.size();   // length of s1
        int n2 = s2.size();   // length of s2

        // Step 2: If s1 is longer than s2,
        // it's impossible for s2 to contain a permutation of s1
        if (n1 > n2) 
            return false;

        // Step 3: Sort s1
        // Why? Because permutations of s1 will have the same sorted order
        // Example:
        // s1 = "ab"
        // permutations → "ab", "ba"
        // sorted → both become "ab"
         sort(s1.begin(), s1.end());

        // Step 4: Slide over s2 and check substrings of size n1
        // We only go until (n2 - n1), so substring doesn't overflow
        for (int i = 0; i <= n2 - n1; i++) {

            // Step 5: Extract substring of length n1 starting at index i
            // Example:
            // s2 = "eidbaooo", s1 length = 2
            // i = 3 → sub = "ba"
            string sub = s2.substr(i, n1);

            // Step 6: Sort the substring
            // If it is a permutation of s1,
            // its sorted version should match sorted s1
            sort(sub.begin(), sub.end());

            // Step 7: Compare sorted substring with sorted s1
            if (sub == s1) {

                // Found a permutation → return true immediately
                return true;
            }
        }

        // Step 8: No permutation found after checking all substrings
        return false;
    }
};
//2nd approach

 bool checkInclusion(string s1, string s2) {

    // ---------------------------------------------------
    // STEP 1: Basic size check
    // ---------------------------------------------------
    // If s1 is longer than s2,
    // s2 cannot possibly contain any permutation of s1.
    // Example:
    // s1 = "abcd" (length 4)
    // s2 = "ab"   (length 2)
    // Impossible → return false
    if (s1.size() > s2.size()) 
        return false;


    // ---------------------------------------------------
    // STEP 2: Create frequency arrays
    // ---------------------------------------------------
    // We assume strings contain only lowercase letters 'a' → 'z'
    // So we use arrays of size 26.
    //
    // f1 → frequency of characters in s1
    // f2 → frequency of characters in current window of s2
    //
    // Index mapping:
    // 'a' → 0
    // 'b' → 1
    // ...
    // 'z' → 25
    vector<int> f1(26, 0), f2(26, 0);


    // ---------------------------------------------------
    // STEP 3: Count frequency of s1
    // ---------------------------------------------------
    // We loop through s1 and increment counts.
    //
    // Example:
    // s1 = "aab"
    // f1['a'] = 2
    // f1['b'] = 1
    for (char c : s1)
        f1[c - 'a']++;   // Convert char → index


    // ---------------------------------------------------
    // STEP 4: Window size
    // ---------------------------------------------------
    // We will slide a window of size equal to s1
    int k = s1.size();


    // ---------------------------------------------------
    // STEP 5: Build frequency of FIRST window in s2
    // ---------------------------------------------------
    // Window = s2[0 ... k-1]
    //
    // Example:
    // s2 = "eidbaooo"
    // k = 2
    // first window = "ei"
    for (int i = 0; i < k; i++)
        f2[s2[i] - 'a']++;


    // ---------------------------------------------------
    // STEP 6: Compare first window
    // ---------------------------------------------------
    // If frequencies match → permutation found
    //
    // Why this works:
    // Two strings are permutations if their character counts match.
    if (f1 == f2) 
        return true;


    // ---------------------------------------------------
    // STEP 7: Slide the window across s2
    // ---------------------------------------------------
    // Start from index k (next character after first window)
    //
    // At each step:
    // 1. Add new character (right side of window)
    // 2. Remove old character (left side of window)
    //
    // This avoids recomputing frequency from scratch!
    for (int i = k; i < s2.size(); i++) {

        // -----------------------------------------------
        // Add new character entering the window
        // -----------------------------------------------
        // Example:
        // window moves right → include s2[i]
        f2[s2[i] - 'a']++;

        // -----------------------------------------------
        // Remove character leaving the window
        // -----------------------------------------------
        // Character at position (i - k) is no longer inside window
        f2[s2[i - k] - 'a']--;

        // -----------------------------------------------
        // Compare updated window frequency with s1
        // -----------------------------------------------
        if (f1 == f2) 
            return true;
    }


    // ---------------------------------------------------
    // STEP 8: No permutation found
    // ---------------------------------------------------
    return false;
}
```

## Longest Palindromic Substring (LC 5)
@difficulty: medium
@tags: strings, two-pointers
@frequency: high
@important: true

**Problem:** Return the longest palindromic substring.

**Idea:** Expand around each of the 2n − 1 centres (single characters and gaps) and keep the longest.

**Complexity:** O(n²) time, O(1) space.

**My code** (`strings/longestPalindromeSubstring.cpp`)

```cpp
class Solution {
public:
    string longestPalindrome(string s) {
        if (s.empty()) return "";

        int left = 0, right = 0;

        for (int i = 0; i < s.length(); i++) {

            int len1 = checkPalindrome(s, i, i);       // odd length
            int len2 = checkPalindrome(s, i, i + 1);   // even length

            int len = max(len1, len2);

            if (len > right - left) {
                left  = i - (len - 1) / 2;
                right = i + len / 2;
            }
        }

        return s.substr(left, right - left + 1);
    }

    int checkPalindrome(string &s, int left, int right) {
        while (left >= 0 && right < s.length() && s[left] == s[right]) {
            left--;
            right++;
        }

        return right - left - 1;
    }
};


//2nd approach tc is O(n · 2^n) (exponential)

 string longestPalindrome(string s) {
         if (s == string(s.rbegin(), s.rend())) {
            return s;
        }

        string left = longestPalindrome(s.substr(1));
        string right = longestPalindrome(s.substr(0, s.size() - 1));

        if (left.length() > right.length()) {
            return left;
        } else {
            return right;
        }
    }



    

    //3rd approach O(n^2)

      bool isPalindrome(const string &s) {
    string rev = s;
    reverse(rev.begin(), rev.end());
    return s == rev; // Check if original and reversed are the same
}

string longestPalindrome(string s) {
    int n = s.size();
    string longest = "";

    for (int i = 0; i < n; i++) {
        for (int j = i; j < n; j++) {
            string sub = s.substr(i, j - i + 1);
            if (isPalindrome(sub) && sub.size() > longest.size()) {
                longest = sub;
            }
        }
    }
    return longest;
}
```

## Group Anagrams (LC 49)
@difficulty: medium
@tags: strings, hashing
@frequency: high
@important: true

**Problem:** Group words that are anagrams of each other.

**Idea:** Use the sorted word (or a 26-count signature) as a hash map key.

**Complexity:** O(n · k log k) time with sorting, O(n · k) space.

**My code** (`strings/groupAnagram.cpp`)

```cpp
//Input: strs = ["eat","tea","tan","ate","nat","bat"]

// Output: [["bat"],["nat","tan"],["ate","eat","tea"]]


//2nd approach
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        map<vector<int>, vector<string>> mp;

        for (string s : strs) {
            vector<int> freq(26, 0);

            for (char c : s) {
                freq[c - 'a']++;
            }

            mp[freq].push_back(s);
        }

        vector<vector<string>> ans;

        for (auto& it : mp) {
            ans.push_back(it.second);
        }

        return ans;
    }
};
// Function to group anagrams together
vector<vector<string>> groupAnagram(vector<string> &strs) {
    // Map from sorted word -> list of words with same letters
    unordered_map<string, vector<string>> mp;
    
    // Traverse each word in input
    for (string word : strs) {
        string sortedWord = word;              // Copy the word
        sort(sortedWord.begin(), sortedWord.end()); // Sort letters in word

        // Use sorted word as key in map, append original word to its group
        mp[sortedWord].push_back(word);
    }

    // Prepare the result vector
    vector<vector<string>> res;
    for (auto &pair : mp) {
        res.push_back(pair.second); // Add each group of anagrams to result
    } 

    return res; // Return all group
}
```

## Valid Anagram (LC 242)
@difficulty: easy
@tags: strings, hashing
@frequency: high
@important: true

**Problem:** Check whether t is an anagram of s.

**Idea:** Count letters of s up and t down in a 26-size array; every count must end at 0.

**Complexity:** O(n) time, O(1) space.

**My code** (`strings/validAnagram.cpp`)

```cpp
// Question: Valid Anagram

// Given two strings s and t, return true if t is an anagram of s, and false otherwise.

// An anagram is a word or phrase formed by rearranging the letters of another word, using all the original letters exactly once.

// Example 1
// Input:
// s = "anagram"
// t = "nagaram"

// Output:

// true

// Function to check if two strings are anagrams
bool isAnagram(string s, string t) {
    // An anagram must have the same length
    if (s.size() != t.size()) {
        return false;
    }

    vector<int> count(26, 0); // Count array for 26 lowercase letters

    // Count frequency of each character in string s
    for (char c : s) {
        count[c - 'a']++;      // Increment count for this character
    }

    // Subtract frequency of each character in string t
    for (char c : t) {
        count[c - 'a']--;      // Decrement count for this character
    }

    // If all counts are zero, s and t are anagrams
    for (int freq : count) {
        if (freq != 0) {       // If any frequency is not zero
            return false;      // Strings are not anagrams
        }
    }

    return true;               // Strings are anagrams
}






// 2nd approach

bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;

    sort(s.begin(), s.end());
    sort(t.begin(), t.end());

    return s == t;
}



// using hashmap



bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;

    unordered_map<char,int> mp;

    for (char c : s) mp[c]++;
    for (char c : t) mp[c]--;

    for (auto &p : mp)
        if (p.second != 0) return false;

    return true;
}


//3rd approach


class Solution {
public:
    bool isAnagram(string s, string t) {
        
        // Create two hash maps (frequency tables)
        // Key   -> character
        // Value -> how many times that character appears
        unordered_map<char, int> ma, mb;

        // Loop through every character in string s
        for (char c : s) {
            
            // Increase count of character 'c' in map ma
            // If 'c' is not present, unordered_map initializes it to 0
            ma[c]++;
        }

        // Loop through every character in string t
        for (char c : t) {
            
            // Increase count of character 'c' in map mb
            mb[c]++;
        }

        // Compare both maps
        // unordered_map supports == operator
        // Returns true if:
        // 1) Both maps have same keys
        // 2) Each key has same value (frequency)
        return ma == mb;
    }
};
```

## Isomorphic Strings (LC 205)
@difficulty: easy
@tags: strings, hashing
@frequency: low

**Problem:** Check whether characters of s can be consistently replaced to get t (one-to-one).

**Idea:** Keep two maps, s→t and t→s, and make sure every pair agrees with both.

**Complexity:** O(n) time, O(alphabet) space.

**My code** (`strings/isomorphicStrings.cpp`)

```cpp
// Given two strings s and t, determine if they are isomorphic.

// Two strings s and t are isomorphic if the characters in s can be replaced to get t.

// All occurrences of a character must be replaced with another character while preserving the 

//order of characters. No two characters may map to the same character, but a character may map to itself.

 

// Example 1:

// Input: s = "egg", t = "add"

// Output: true

// Explanation:

// The strings s and t can be made identical by:

// Mapping 'e' to 'a'.
// Mapping 'g' to 'd'.
// Example 2:

// Input: s = "f11", t = "b23"

// Output: false

// Explanation:

// The strings s and t can not be made identical as '1' needs to be mapped to both '2' and '3'.

// Example 3:

// Input: s = "paper", t = "title"

// Output: true



class Solution {
public:
    bool isIsomorphic(string s, string t) {

        // Get length of first string
        int n1 = s.size();

        // Get length of second string
        int n2 = t.size();

        // If lengths are not equal → cannot be isomorphic
        // Because mapping must exist for every character position
        if (n1 != n2) {
            return false;
        }

        // Outer loop → pick first character position
        for (int i = 0; i < n1; i++) {

            // Inner loop → compare with every next position
            // Start from i+1 to avoid repeating comparisons
            for (int j = i + 1; j < n1; j++) {

                /*
                 We check TWO invalid situations:

                 1️⃣ Same character in s but different in t
                    Example:
                    s[i] == s[j] but t[i] != t[j]
                    → One character mapping to multiple characters ❌

                 2️⃣ Same character in t but different in s
                    Example:
                    t[i] == t[j] but s[i] != s[j]
                    → Multiple characters mapping to one character ❌
                */

                // Condition 1:
                // If characters at i and j in s are SAME
                // but characters at i and j in t are DIFFERENT
                if (s[i] == s[j] && t[i] != t[j]) {
                    return false;  // Not isomorphic
                }

                // Condition 2:
                // If characters at i and j in t are SAME
                // but characters at i and j in s are DIFFERENT
                if (t[i] == t[j] && s[i] != s[j]) {
                    return false;  // Not isomorphic
                }

                // If none of the invalid cases happen,
                // we continue checking other pairs
            }
        }

        // If all pairs satisfy mapping consistency → valid
        return true;
    }
};



//2nd approach

bool isIsomorphic(string s, string t) {

    // Stores:
    // character -> last seen position (+1)
    unordered_map<char, int> mp1;
    unordered_map<char, int> mp2;

    for(int i = 0; i < s.size(); i++) {

        // Check whether current characters have
        // appeared before in the same pattern.
        //
        // Example:
        // s = "egg"
        // t = "add"
        //
        // At i = 2:
        // mp1['g'] = 2
        // mp2['d'] = 2
        //
        // Since both were last seen at the same position,
        // the mapping is consistent.
        //
        // If positions differ, pattern breaks and
        // strings cannot be isomorphic.
        if(mp1[s[i]] != mp2[t[i]])
            return false;

        // Store current position (+1).
        //
        // We use i+1 instead of i because
        // unordered_map returns 0 for characters
        // that are not present.
        //
        // This helps distinguish:
        // Not seen before -> 0
        // Seen at index 0 -> 1
        mp1[s[i]] = i + 1;
        mp2[t[i]] = i + 1;
    }

    // All characters followed the same pattern
    return true;
}
```

## Valid Palindrome (LC 125)
@difficulty: easy
@tags: strings, two-pointers
@frequency: high
@important: true

**Problem:** Check if a string is a palindrome, ignoring case and non-alphanumeric characters.

**Idea:** Two pointers from both ends, skipping non-alphanumerics, comparing lowercase.

**Complexity:** O(n) time, O(1) space.

**My code** (`strings/validPalindrome.cpp`)

```cpp

// Function to check if a string is a palindrome (ignoring case and non-alphanumeric characters)
bool isValid(string s) {
    int left = 0;               // Start pointer at beginning of string
    int right = s.size() - 1;   // End pointer at last character

    while(left < right) {       // Continue until the two pointers meet or cross
        // Move left pointer forward if current character is not alphanumeric
        while(left < right && !isalnum(s[left])) {
            left++;             // Skip non-alphanumeric characters
        }

        // Move right pointer backward if current character is not alphanumeric
        while(left < right && !isalnum(s[right])) {
            right--;            // Skip non-alphanumeric characters
        }

        // Compare characters ignoring case
        if(tolower(s[left]) != tolower(s[right])) {
            return false;       // If mismatch found, string is not a palindrome
        }

        // Move both pointers towards center
        left++;
        right--;
    }

    // If we reach here, all characters matched
    return true;
}
 

//using reverse fun

bool isPalindrome(string s)
{
    string t;
    for (char c : s)
    {
        if (isalnum(c))
        {
            t.push_back(tolower(c));
        }
    }

    string r = t;
    reverse(r.begin(), r.end());

    if (t == r)
    {
        return true;
    }
    return false;
}
```

## Valid Parentheses (LC 20)
@difficulty: easy
@tags: strings, stack
@frequency: high
@important: true

**Problem:** Check whether brackets `()[]{}` are balanced and properly nested.

**Idea:** Push opening brackets; on a closing bracket the top must be its match. The stack must be empty at the end.

**Complexity:** O(n) time, O(n) space.

**My code** (`strings/validateParenthesis.cpp`)

```cpp

// Function to check if the input string 's' has valid parentheses, brackets, and braces
bool isValid(string &s) {
    stack<char> st; // Stack to keep track of opening brackets

    // Traverse each character in the string
    for(int i = 0; i < s.length(); i++) {
        char ch = s[i]; // Current character

        // If the character is an opening bracket, push it onto the stack
        if(ch == '(' || ch == '{' || ch == '[') {
            st.push(ch);
        } else {
            // If the stack is empty, it means there is no matching opening bracket
            if(st.empty()) {
                return false; // Invalid string
            }

            char top = st.top(); // Get the top element of the stack (last unmatched opening bracket)

            // Check if the current closing bracket matches the top opening bracket
            // Mistake in your original code: 
            // (ch=='}' && top!='{}') is wrong, should be top != '{'
            // Similarly, (ch=='[' && top!=']') is wrong, should be (ch==']' && top != '[')
            if( (ch == ')' && top != '(') ||
                (ch == '}' && top != '{') ||
                (ch == ']' && top != '[') ) {
                return false; // Mismatch found
            }

            // Pop the matched opening bracket from the stack
            st.pop(); 
        }
    }
     
    // If stack is empty, all brackets were matched correctly
    return st.empty(); // True if valid, false if there are unmatched opening brackets
}


//2nd approach using ascii



bool isValid(string s) {
    stack<int> st;   // store ASCII numbers

    // ASCII reference:
    // ( = 40   ) = 41
    // [ = 91   ] = 93
    // { = 123  } = 125

    for (char c : s) {
        int x = (int)c;   // ASCII value of the character

        // opening brackets
        if (x == 40    || x == 91   || x == 123) 
        {
            st.push(x);
        } 
        else {
            if (st.empty()) return false;

            int top = st.top();
            st.pop();

            int diff = x - top;

            // ASCII only rule:
            // ')' - '(' = 1
            // ']' - '[' = 2
            // '}' - '{' = 2
            if (diff != 1 && diff != 2)
                return false;
        }
    }

    return st.empty();
}
//in my own words

sabse pehle loop chalao to extract each element ie the parenthtsis uske baad sare strings
ke assci values extract karo by using explicit type casting then unn sabko stack me store karo,
pehla element stack ka st.top se niklega fir us element ko typecasted ascii se compare karo agar
diff is equal to 1 or 2 then valid parenthies else not
```

## Longest Common Prefix (LC 14)
@difficulty: easy
@tags: strings
@frequency: medium

**Problem:** Find the longest common prefix among an array of strings.

**Idea:** Compare character by character across all strings (or sort and compare only the first and last).

**Complexity:** O(total characters) time, O(1) space.

**My code** (`strings/longestCommonPrefix.cpp`)

```cpp
// Question: Longest Common Prefix

// Write a function to find the longest common prefix string among an array of strings.

// If there is no common prefix, return an empty string "".

// Example 1
// Input: strs = ["flower","flow","flight"]

// Output:

// "fl"

// Explanation:

// flower
// flow
// flight

// Common prefix:

// fl

//1st approach

class Solution {
public:
    string longestCommonPrefix(vector<string>& strs) {

        // STEP 1: Store the number of strings in the vector
        int n1 = strs.size();

        // If there are no strings, then there is no common prefix
        if (n1 == 0) return "";

        // STEP 2: Sort the vector of strings lexicographically (dictionary order)
        //
        // Example:
        // Input: ["flower", "flow", "flight"]
        // After sort: ["flight", "flow", "flower"]
        //
        // IMPORTANT IDEA:
        // The longest common prefix of the whole array will be the common prefix
        // between the FIRST string and the LAST string after sorting.
        sort(strs.begin(), strs.end());

        // STEP 3: Take the first string (smallest in sorted order)
        string first = strs[0];

        // STEP 4: Take the last string (largest in sorted order)
        string last = strs[n1 - 1];

        // STEP 5: This will store our final longest common prefix
        string ans = "";

        // STEP 6: Use index i to compare characters one by one
        int i = 0;

        // STEP 7: Keep comparing until one string ends
        // We stop at the smaller string length to avoid out-of-bounds access
        while (i < first.size() && i < last.size()) {

            // If characters match at position i
            // then it is part of the common prefix
            if (first[i] == last[i]) {

                // Add this matching character to the answer
                ans += first[i];

                // Move to the next character
                i++;

            } else {
                // If characters don't match,
                // it means prefix ends here, so break out of the loop
                break;
            }
        }

        // STEP 8: Return the final common prefix found
        return ans;
    }
};

//2nd approach

    string longestCommonPrefix(vector<string>& strs) {

        // STEP 1: Find how many strings are present in the input vector
        int n1 = strs.size();

        // If there are no strings, then there is no common prefix
        if (n1 == 0) return "";

        // STEP 2: Assume the first string is the common prefix initially
        // Example: ["flower", "flow", "flight"]
        // prefix = "flower"
        string prefix = strs[0];

        // STEP 3: Compare this prefix with every other string one by one
        for (int i = 1; i < n1; i++) {

            // We want prefix to be at the START of strs[i]
            // That means: strs[i].find(prefix) should return 0
            //
            // If prefix is NOT at the start, we will shrink prefix
            // until it becomes a valid prefix or becomes empty.
            while (strs[i].find(prefix) != 0) {

                // Remove the last character from prefix
                // Example:
                // prefix = "flower"
                // -> "flowe"
                // -> "flow"
                // -> "flo"
                // -> "fl"
                // -> ...
                prefix.pop_back();

                // If prefix becomes empty, that means there is no common prefix at all
                if (prefix.empty()) return "";
            }
        }

        // STEP 4: After checking all strings, whatever remains in prefix
        // is the longest common prefix
        return prefix;
    }
};
```

## Find the Index of the First Occurrence in a String (LC 28)
@difficulty: easy
@tags: strings
@frequency: medium

**Problem:** Return the first index where `needle` appears in `haystack`, or −1.

**Idea:** Check each start position (KMP brings it to linear time).

**Complexity:** O(n · m) time naïvely, O(n + m) with KMP.

**My code** (`strings/indexOfFirstOcc.cpp`)

```cpp
// Example 1:

// Input: haystack = "sadbutsad", needle = "sad"
// Output: 0
// Explanation: "sad" occurs at index 0 and 6.
// The first occurrence is at index 0, so we return 0.
// Example 2:

// Input: haystack = "leetcode", needle = "leeto"
// Output: -1
// Explanation: "leeto" did not occur in "leetcode", so we return -1.

int firstOcc(string s, string t) {
    int m = s.size();  // Length of string s
    int n = t.size();  // Length of string t

    // Loop through all possible starting positions in s
    // We only go up to m-n because t must fit in s starting at index i
    for(int i = 0; i <= m - n; i++) {
        // Extract a substring of length n starting at index i
        // and compare it with t
        if(s.substr(i, n) == t) {
            return i;  // Found t in s, return starting index
        }
    }

    // If we finish the loop and don't find t, return -1
    return -1;
}

//2nd approach
  int strStr(string s, string t) {
        return s.find(t); 
    }
    //3rd approach
      int strStr(string s, string t) {
        int pos=s.find(t);
        if(pos==string::npos) 
            return -1;
        return pos; 
    }
```

## Repeated Substring Pattern (LC 459)
@difficulty: easy
@tags: strings
@frequency: low

**Problem:** Check whether a string is made of a substring repeated more than once.

**Idea:** Trick: s is repeated iff s appears in (s + s) with the first and last characters removed. Or try every divisor length.

**Complexity:** O(n) to O(n²) depending on the search, O(n) space.

**My code** (`strings/RepeatedSubstringPattern.cpp`)

```cpp
/*Input:
s = "abab"

Explanation:

Substring = "ab"

"ab" repeated → "abab"

Output:
true*/

// Function to check if a string is made by repeating a substring

bool repeated(string &s) {
    // Edge case: empty string cannot be "repeated"
    if (s.empty())
        return false;

    // Double the string (e.g., "abab" -> "abababab")
    string doubled = s + s;

    // Remove the first and last character
    // This prevents matching the original string itself
    string ss = doubled.substr(1, 2 * s.size() - 2);

    // If original string exists in this substring, it is repeated
    return ss.find(s) != string::npos;
}


//2nd approach bruteforce

class Solution {
public:
    bool repeatedSubstringPattern(string s) {

        // Get length of the string
        int n = s.size();

        // We try every possible substring length
        // from 1 up to n/2
        // Why n/2?
        // Because a repeating unit cannot be longer than half the string
        for (int len = 1; len <= n / 2; len++) {

            // A valid repeating substring must divide the total length exactly
            // Example:
            // n = 6 → len = 2 works (6 % 2 == 0)
            // n = 6 → len = 4 doesn't (6 % 4 != 0)
            if (n % len == 0) {

                // Take the first 'len' characters as candidate pattern
                // Example:
                // s = "abab", len = 2 → pattern = "ab"
                string pattern = s.substr(0, len);

                // This string will store repeated copies of pattern
                string formed = "";

                // Number of times we must repeat pattern
                // Example:
                // n = 4, len = 2 → repeatCount = 2
                int repeatCount = n / len;

                // Build the repeated string
                for (int i = 0; i < repeatCount; i++) {

                    // Append pattern each time
                    formed += pattern;

                    // Example progression:
                    // pattern = "ab"
                    // i = 0 → formed = "ab"
                    // i = 1 → formed = "abab"
                }

                // Compare constructed string with original string
                if (formed == s) {

                    // If equal → string is made of repeating substring
                    return true;
                }
            }
        }

        // If no substring length worked → not repeating
        return false;
    }
};
```

## Rotate String (LC 796)
@difficulty: easy
@tags: strings
@frequency: medium

**Problem:** Check whether `goal` is a rotation of `s`.

**Idea:** Same length and `goal` is a substring of `s + s`.

**Complexity:** O(n²) with a simple search, O(n) with KMP.

**My code** (`strings/rotateString.cpp`)

```cpp
// Example 1:

// Input: s = "abcde", goal = "cdeab"
// Output: true
// Example 2:

// Input: s = "abcde", goal = "abced"
// Output: false


class Solution {
public:
    bool rotateString(string s, string goal) {
        int n=s.size();
        int n1=goal.size();
          if (n != n1){ 
            return false;
          }

    for (int i = 0; i < s.size(); i++) {
        rotate(s.begin(), s.begin() + 1, s.end());
        if (s == goal) 
        return true;
    }
    return false;
    }
};



// 3rd 
class Solution {
public:
    bool rotateString(string s, string goal) {
        // Step 1: Length check
        if (s.length() != goal.length())
            return false;

        // Step 2: Concatenate s with itself
        string doubled = s + s;

        // Step 3: Check if goal is inside doubled
        if (doubled.find(goal) != string::npos)
            return true;

        return false;
    }
};
```

## First Unique Character in a String (LC 387)
@difficulty: easy
@tags: strings, hashing
@frequency: medium

**Problem:** Return the index of the first character that appears only once.

**Idea:** Count every character, then scan again for the first with count 1.

**Complexity:** O(n) time, O(1) space (26 letters).

**My code** (`strings/uniqueCharString.cpp`)

```cpp
// Input: s = "leetcode"

// Output: 0

// Explanation:

// The character 'l' at index 0 is the first character that does not occur at any other index.

// Example 2:

// Input: s = "loveleetcode"

// Output: 2


class Solution {
public:
    int firstUniqChar(string s) {
  
        unordered_map<char, int> countMap; 
       
        for (char c : s) {
            countMap[c]++;
        }
        
        for (int i = 0; i < s.size(); i++) {
            if (countMap[s[i]] == 1) {
                return i;
            }
        }
        
        return -1; 
    }
};
```

## Remove duplicate characters (keep first occurrence)
@difficulty: easy
@tags: strings, hashing
@frequency: low

**Problem:** Remove repeated characters while keeping the order of their first appearance.

**Idea:** Keep a seen set (or 256-size array) and append a character only the first time.

**Complexity:** O(n) time, O(alphabet) space.

**My code** (`strings/removeDublicates.cpp`)

```cpp
// Given a string s, remove duplicate characters while preserving the order of their first occurrence.

// Return the resulting string containing only the first occurrence of each character.

// Example 1

// Input:

// s = "geeksforgeeks"

// Output:

// geksfor

class Solution {
  public:
    string removeDuplicates(string &s) {
        
        unordered_set<char> st;
        string ans = "";
        
        for(char c : s) {
            if(st.count(c) == 0) {
                ans += c;
                st.insert(c);
            }
        }
        
        return ans;
    }
};
//2nd
 
class Solution {
  public:
    string removeDuplicates(string &s) {
        
        string ans = "";
        
        for (char c : s) {
            if (ans.find(c) == string::npos) {
                ans += c;
            }
        }
        
        return ans;
    }
};


//3rd approach

class Solution {
public:
    string removeDuplicates(string &s) {

        unordered_map<char, int> mp;
        string ans = "";

        for(char c : s) {

            // Character not seen before
            if(mp[c] == 0) {

                ans += c;
                mp[c] = 1;
            }
        }

        return ans;
    }
};
```

## String compression (run-length encoding)
@difficulty: easy
@tags: strings
@frequency: medium

**Problem:** Compress "aaabbc" into "a3b2c1".

**Idea:** Walk the string counting runs of the same character; append the character and its count when the run ends.

**Complexity:** O(n) time, O(n) space for the output.

**My code** (`strings/compressedString.cpp`)

```cpp
// Function to compress a string using Run-Length Encoding
// Example: "aaabbc" -> "a3b2c1"
string compressedString(string &s) {
    string compressed;     // Result string that stores the compressed form
    int count = 1;         // Counter to track consecutive occurrences of a character
    int n = s.size();      // Length of input string

    // Traverse the string
    for(int i = 0; i < n; i++) {
        // While next character is the same as current, increase count
        while(i + 1 < n && s[i] == s[i + 1]) {
            count++;
            i++;  // Move to next character
        }

        // Append the current character`
        compressed += s[i];
                           
        // Append the count of consecutive characters (as a string)
        compressed += to_string(count);

        // Reset count for the next character
        count = 1;
    }

    // Return the compressed string
    return compressed;
}
```

## Letter Combinations of a Phone Number (LC 17)
@difficulty: medium
@tags: strings, backtracking
@frequency: medium

**Problem:** Return all letter combinations a digit string could represent on a phone keypad.

**Idea:** Backtracking: for each digit try each of its letters and recurse on the next digit.

**Complexity:** O(4ⁿ · n) time, O(n) recursion depth.

**My code** (`strings/phoneNumberCombination.cpp`)

```cpp
#include <bits/stdc++.h>
using namespace std;

class Solution {
public:

    // Function to generate all possible letter combinations
    vector<string> letterCombinations(string digits) {

        // If user passed empty string, simply return empty answer
        if (digits.empty()) 
            return {};

        // This will finally store all combinations like:
        // ["ad","ae","af","bd",...]
        vector<string> result;

        // Phone keypad mapping
        // index 0 -> ""
        // index 1 -> ""
        // index 2 -> "abc"
        // index 3 -> "def"
        // ...
        vector<string> mapping = {
            "", "", "abc", "def",
            "ghi", "jkl", "mno", "pqrs",
            "tuv", "wxyz"
        };

        // This string keeps building one combination at a time
        // Example while building:
        // "a" -> "ad" -> push -> backtrack -> remove -> becomes "a"
        string current;

        // We create a recursive function using lambda
        // index = which digit we are currently processing
        function<void(int)> backtrack = [&](int index) {

            // BASE CASE:
            // If index reached length of digits
            // means we have built a full combination like "ad"
            if (index == digits.length()) {
                result.push_back(current);   // store it
                return;                      // go back (backtrack)
            }

            // Take current digit (for example '2', '3', etc.)
            // Convert char -> integer index
            string letters = mapping[digits[index] - '0'];

            // Try each letter that digit can represent
            for (char ch : letters) {

                // Choose a letter and add to current building string
                current.push_back(ch);

                // Move to next digit
                backtrack(index + 1);

                // VERY IMPORTANT:
                // Remove last character so next loop iteration
                // can try a different character
                current.pop_back();
            }
        };

        // Start recursion from position 0
        backtrack(0);

        // Return all generated combinations
        return result;
    }
};

int main() {
    Solution s;

    // Input
    string digits = "23";

    // Call function
    vector<string> ans = s.letterCombinations(digits);

    // Print the result
    for (auto &x : ans)
        cout << x << " ";
}
```

## Fizz Buzz (LC 412)
@difficulty: easy
@tags: strings
@frequency: low

**Problem:** For 1..n output "Fizz" for multiples of 3, "Buzz" for 5, "FizzBuzz" for both, otherwise the number.

**Idea:** Check divisibility by 15 first (or build the string from the 3 and 5 checks).

**Complexity:** O(n) time.

**My code** (`strings/fizzbuzz.cpp`)

```cpp
vector<string> fizzBuzz(int n) {
    vector<string> ans;

    for (int i = 1; i <= n; i++) {

        // divisible by both 3 and 5
        if (i % 15 == 0) // if(i%3==0 && i%5==0)
            ans.push_back("FizzBuzz");

        // divisible by only 3
        else if (i % 3 == 0)
            ans.push_back("Fizz");

        // divisible by only 5
        else if (i % 5 == 0)
            ans.push_back("Buzz");

        // normal number
        else
            ans.push_back(to_string(i));
    }

    return ans;
}
```

# Hashing

## First Missing Positive (LC 41)
@difficulty: hard
@tags: hashing, arrays
@frequency: medium

**Problem:** Find the smallest missing positive integer in O(n) time and O(1) space.

**Idea:** Cyclic placement: swap each value x in 1..n into index x − 1; then the first index i where nums[i] ≠ i + 1 gives i + 1.

**Complexity:** O(n) time, O(1) space (a hash set version is O(n) space).

**My code** (`hashing/1stPositiveMissingNum.cpp`)

```cpp
//1st approach
class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        sort(nums.begin(), nums.end());

        int smallest = 1;

        for (int x : nums) {
            if (x == smallest) {
                smallest++;
            }
        }

        return smallest;
    }
};

//2nd approach

class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        unordered_set<int> s(nums.begin(), nums.end());

        int smallest = 1;

        while (true) {
            if (s.find(smallest) == s.end())
                return smallest;

            smallest++;
        }
    }
};

//3rd accepted in interviews

class Solution {
public:
    int firstMissingPositive(vector<int>& nums) {
        int n = nums.size();

        for (int i = 0; i < n; i++) {

            while (nums[i] >= 1 && nums[i] <= n &&
                   nums[i] != nums[nums[i] - 1]) {

                swap(nums[i], nums[nums[i] - 1]);
            }
        }

        for (int i = 0; i < n; i++) {
            if (nums[i] != i + 1)
                return i + 1;
        }

        return n + 1;
    }
};
```

## Roman to Integer (LC 13)
@difficulty: easy
@tags: hashing, strings
@frequency: medium

**Problem:** Convert a Roman numeral to an integer.

**Idea:** Add each symbol's value, but subtract it when a smaller symbol comes before a larger one (IV, IX, XL…).

**Complexity:** O(n) time, O(1) space.

**My code** (`hashing/romanToInteger.cpp`)

```cpp
class Solution {
public:
    int romanToInt(string s) {

        // Map every Roman character to its integer value.
        // unordered_map gives O(1) lookup time.
        unordered_map<char, int> val = {
            {'I', 1},   // 1
            {'V', 5},   // 5
            {'X', 10},  // 10
            {'L', 50},  // 50
            {'C', 100}, // 100
            {'D', 500}, // 500
            {'M', 1000} // 1000
        };

        // This will store our final answer.
        int result = 0;

        // Traverse the string from left → right
        for (int i = 0; i < s.size(); i++) {

            // value of current Roman character
            int curr = val[s[i]];

            // value of next Roman character (if it exists)
            // if i+1 goes out of bounds, treat next as 0
            int next = (i + 1 < s.size()) ? val[s[i + 1]] : 0;

            /*
               IMPORTANT RULE:
               ----------------
               If the current value is LESS than the next value,
               that means we need to SUBTRACT.

               Examples:
                   IV  -> 1 < 5  -> subtract 1  (5 - 1 = 4)
                   IX  -> 1 < 9  -> subtract 1
                   XL  -> 10 < 50 -> subtract 10

               Otherwise, we simply ADD the current value.
            */

            if (curr < next) {
                // subtract because it is part of a "special pair"
                result -= curr;
            } else {
                // normal case: just add
                result += curr;
            }
        }

        // return the final computed integer
        return result;
    }
};
```

# Binary Search

## Binary search
@difficulty: easy
@tags: binary-search
@frequency: high
@important: true

**Problem:** Find the index of a target in a sorted array, or −1.

**Idea:** Compare with the middle and discard half each step. Use `mid = start + (end − start) / 2` to avoid integer overflow.

**Complexity:** O(log n) time, O(1) space.

**My code** (`BinarySearch/binarySearch.cpp`)

```cpp
// Function to perform Binary Search on a sorted array
// Returns the index of target if found, otherwise returns -1
int binarySearch(vector<int>& arr, int target) {

    // start -> points to the first index of the array
    int start = 0;

    // end -> points to the last index of the array
    int end = arr.size() - 1;

    // We keep searching as long as our search space is valid
    // (i.e., start has not crossed end)
    while (start <= end) {

        // mid is the middle index of current search range
        // We use: start + (end - start)/2
        // instead of: (start + end)/2
        // to avoid integer overflow for large values
        int mid = start + (end - start) / 2;

        // If the element at mid is exactly our target,
        // we return mid (its position)
        if (arr[mid] == target) {
            return mid;
        }

        // If target is greater than the middle element,
        // then target must lie in the RIGHT half
        // so we move start to mid + 1
        else if (arr[mid] < target) {
            start = mid + 1;
        }

        // Otherwise, target must be in the LEFT half,
        // so we move end to mid - 1
        else {
            end = mid - 1;
        }
    }

    // If we reach here, it means target was not found
    return -1;
}
```

## Search in Rotated Sorted Array (LC 33)
@difficulty: medium
@tags: binary-search
@frequency: high
@important: true

**Problem:** Search for a target in a sorted array that was rotated at an unknown pivot.

**Idea:** At every step one half is sorted. Check whether the target lies in the sorted half; if yes go there, otherwise go to the other half.

**Complexity:** O(log n) time, O(1) space.

**My code** (`BinarySearch/searchInRotatedSortedArray.cpp`)

```cpp
// We are searching in an array that was originally sorted,
// but then rotated at some pivot (like cutting it and swapping parts).

int search(vector<int>& nums, int target) {

    int start = 0;
    int end = nums.size() - 1;

    while (start <= end) {

        // Normal binary search midpoint
        int mid = start + (end - start) / 2;

        // If target found — return index
        if (nums[mid] == target) {
            return mid;
        }

        // ----- STEP 1: Identify which HALF is sorted -----

        // LEFT half is sorted
        if (nums[start] <= nums[mid]) {

            // Check if target lies inside this left sorted half
            if (nums[start] <= target && target < nums[mid]) {

                // Target is in the left half → shrink right boundary
                end = mid - 1;
            } 
            else {
                // Target is NOT in left half → go right
                start = mid + 1;
            }
        }

        // RIGHT half is sorted
        else {

            // Check if target lies inside this right sorted half
            if (nums[mid] < target && target <= nums[end]) {

                // Target is in right half → move left boundary right
                start = mid + 1;
            } 
            else {
                // Target not here → go left
                end = mid - 1;
            }
        }
    }

    // Target not found
    return -1;
}

// 2nd approach

int search(vector<int>& nums, int target) {
        int mini=nums[0];
        for(int i=1;i<nums.size();i++){
            if(mini==nums[i]){
                mini=i;
            }
        }
        return mini;
    }
```

## Search in Rotated Sorted Array II, with duplicates (LC 81)
@difficulty: medium
@tags: binary-search
@frequency: low

**Problem:** Same as LC 33 but the array may contain duplicates; return true/false.

**Idea:** Same idea, but when nums[start] == nums[mid] == nums[end] you can't tell which half is sorted, so shrink both ends by one.

**Complexity:** O(log n) on average, O(n) worst case.

**My code** (`BinarySearch/searchInRotatedSortedArr2.cpp`)

```cpp
bool search(vector<int> &nums, int target) {

    // We will do binary search on the rotated sorted array (that may contain duplicates)

    int start = 0;                      // left boundary
    int end   = nums.size() - 1;        // right boundary
    
    while (start <= end) {              // continue while there is a valid search space

        // Avoid overflow: classic binary search mid formula
        int mid = start + (end - start) / 2;

        // If we directly find the target, return true immediately
        if (nums[mid] == target) {
            return true;
        }

        // --- IMPORTANT PART ---
        // When start, mid and end elements are ALL equal,
        // we CANNOT decide which half is sorted.
        // Example: [2,2,2,3,2]
        //
        // So we simply shrink boundaries by 1 step
        if (nums[start] == nums[mid] && nums[mid] == nums[end]) {
            start++;
            end--;
        }

        // If LEFT HALF is sorted (or at least not rotated)
        else if (nums[start] <= nums[mid]) {

            // Check if target lies inside the sorted LEFT half
            // Range check: [nums[start], nums[mid))
            if (nums[start] <= target && target < nums[mid]) {
                // So discard the RIGHT half
                end = mid - 1;
            } else {
                // Otherwise target must be in the RIGHT half
                start = mid + 1;
            }
        }

        // Otherwise RIGHT HALF must be sorted
        else if (nums[mid] < target && target <= nums[end]) {

            // Target is inside the sorted RIGHT half
            start = mid + 1;
        }

        // Otherwise discard the RIGHT half
        else {
            end = mid - 1;
        }
    }

    // If loop finishes and we didn't find the target — it doesn't exist
    return false;
}
```

## Find Minimum in Rotated Sorted Array (LC 153)
@difficulty: medium
@tags: binary-search
@frequency: high
@important: true

**Problem:** Find the minimum element of a rotated sorted array (no duplicates).

**Idea:** Compare mid with the right end: if nums[mid] > nums[high], the minimum is to the right of mid; otherwise it's at mid or to its left.

**Complexity:** O(log n) time, O(1) space.

**My code** (`BinarySearch/findMinimumInRotatedSortedArr.cpp`)

```cpp
//1st approach bruteforce

  int search(vector<int>& nums, int target) {
        int mini=nums[0];
        for(int i=1;i<nums.size();i++){
            if(mini>nums[i]){
                mini=nums[i];
            }
        }
        return mini;
    }



//2nd approach binary Search



int findMin(vector<int>& nums) {

    // start pointer (beginning of array)
    int start = 0;

    // end pointer (last index of array)
    int end = nums.size() - 1;


    // We keep searching while start is strictly less than end.
    // When start == end, it means both are pointing to the same element,
    // and that element will be the minimum.
    while(start < end) {

        // Calculate the middle index in a safe way
        // (avoids overflow compared to (start + end) / 2)
        int mid = start + (end - start) / 2;


        // -------------------------------------------------------
        // IMPORTANT COMPARISON:
        // Compare element at mid with element at end
        // -------------------------------------------------------

        // CASE 1:
        // If nums[mid] is greater than nums[end],
        // it means the rotation point (and therefore the minimum)
        // lies on the RIGHT side of 'mid'.
        //
        // Example: [4,5,6,7,0,1,2]
        //           s     m     e
        // nums[mid] = 7 , nums[end] = 2
        //
        // Since left side is sorted and mid is big,
        // the small values must be on the right side.
        if(nums[mid] > nums[end]) {

            // So we discard the LEFT half INCLUDING mid,
            // and move start to mid + 1.
            start = mid + 1;
        }

        // CASE 2:
        // Otherwise nums[mid] <= nums[end]
        //
        // That means the right side is sorted,
        // AND the minimum is either:
        //  • at mid
        //  • or somewhere to the LEFT of mid
        //
        // Example: [4,5,6,7,0,1,2]
        //                 m   e
        // nums[mid] = 0, nums[end] = 2 → mid may be min,
        // so we KEEP mid in the range.
        else {

            // Move end to mid (NOT mid - 1),
            // because mid could still be the answer.
            end = mid;
        }
    }

    // When loop ends:
    // start == end
    //
    // Both pointers are pointing to the minimum element.
    return nums[start];
}
```

**My code** (`Arrays/minInRotatedSortedArr.cpp`)

```cpp
class Solution {
public:
    int findMin(vector<int>& nums) {
        int low = 0;
        int high = nums.size() - 1;

        while (low < high) {
            int mid = low + (high - low) / 2;

            if (nums[mid] > nums[high]) {
                // Minimum is in the right half
                low = mid + 1;
            }
            else {
                // Minimum is at mid or in the left half
                high = mid;
            }
        }

        return nums[low];
    }
};

//2nd approach
class Solution {
public:
    int findMin(vector<int>& nums) {
        int n = nums.size();
        int ans=nums[0];
        
        for(int i=1;i<n;i++){
            ans=min(ans,nums[i]);
            
        }
        return ans;
    }
};
```

## First and Last Position of Element in Sorted Array (LC 34)
@difficulty: medium
@tags: binary-search
@frequency: medium

**Problem:** Return the first and last index of a target in a sorted array, or [−1, −1].

**Idea:** Two binary searches: when you find the target, keep searching left for the first and right for the last.

**Complexity:** O(log n) time, O(1) space.

**My code** (`BinarySearch/firstAndLastPosOfElementInSortedArr.cpp`)

```cpp
// nums = [5,7,7,8,8,10]
// target = 8
// Output = [3,4]


int binarySearch(vector<int>& nums, int target, bool findFirst) {

    int start = 0;
    int end = nums.size() - 1;
    int ans = -1;        // default (not found)

    while (start <= end) {

        int mid = start + (end - start) / 2;

        // Case 1: We found the target
        if (nums[mid] == target) {

            ans = mid;   // store the index

            // If we want FIRST occurrence,
            // move LEFT to see if there's another one
            if (findFirst)
                end = mid - 1;

            // If we want LAST occurrence,
            // move RIGHT to see if there's another one
            else
                start = mid + 1;
        }

        // Case 2: target is greater → go RIGHT
        else if (nums[mid] < target) {
            start = mid + 1;
        }

        // Case 3: target is smaller → go LEFT
        else {
            end = mid - 1;
        }
    }

    return ans;
}

vector<int> searchRange(vector<int>& nums, int target) {

    int first = binarySearch(nums, target, true);
    int last  = binarySearch(nums, target, false);

    return {first, last};
}

//2nd approch

vector<int> searchRange(vector<int>& nums, int target) {

    // lower_bound gives iterator to first element >= target
    auto firstIt = lower_bound(nums.begin(), nums.end(), target);

    // If target is NOT found at all
    if (firstIt == nums.end() || *firstIt != target)
        return {-1, -1};

    // upper_bound gives iterator to first element > target
    auto lastIt = upper_bound(nums.begin(), nums.end(), target);

    int first = firstIt - nums.begin();     // convert iterator → index
    int last  = lastIt - nums.begin() - 1;  // previous index

    return {first, last};
}


// bruteforce

 vector<int> searchRange(vector<int>& nums, int target) {
        int first = -1;
        int last = -1;

        for (int i = 0; i < nums.size(); i++) {
            if (nums[i] == target) {
                if (first == -1) {
                    first = i;   // first time target found
                }
                last = i;        // keep updating last
            }
        }

        return {first, last};
    }
```

## Find Peak Element (LC 162)
@difficulty: medium
@tags: binary-search
@frequency: medium

**Problem:** Return the index of any element greater than its neighbours.

**Idea:** If nums[mid] < nums[mid + 1] a peak must exist on the right; otherwise on the left (including mid).

**Complexity:** O(log n) time, O(1) space.

**My code** (`BinarySearch/peakElement.cpp`)

```cpp
int findPeak(vector<int> &nums) {

    // We will use Binary Search to find a "peak" element.
    // A peak is any index i such that:
    // nums[i] >= nums[i-1] AND nums[i] >= nums[i+1]
    //
    // Important trick:
    // In arrays where neighbors are always different OR mountains exist,
    // this binary approach always converges to SOME valid peak.

    // Start pointer at beginning of array
    int start = 0;

    // End pointer at last index of array
    int end = nums.size() - 1;

    // We continue searching while our search space has more than 1 element
    while (start < end) {

        // Avoid potential overflow vs (start + end) / 2
        int mid = start + (end - start) / 2;

        // We compare mid element with the next element (mid + 1)

        // Case 1: nums[mid] > nums[mid + 1]
        // This means we are currently on the "downward slope" of a mountain,
        // OR we are already at a peak region.
        //
        // So the peak must lie on the LEFT side (including mid)
        if (nums[mid] > nums[mid + 1]) {
            end = mid;        // shrink the search range to left half
        }

        // Case 2: nums[mid] < nums[mid + 1]
        // This means we are on an "upward slope".
        //
        // So a peak must lie somewhere to the RIGHT side,
        // because nums[mid+1] is guaranteed to be part of a rising hill.
        else {
            start = mid + 1;  // move to the right half
        }
    }

    // When loop finishes:
    // start == end
    // This position is guaranteed to be a PEAK
    return start;
}


//brute force approach

int findPeakElement(vector<int>& nums) {

    int n = nums.size();

    // Single element array
    if (n == 1)
        return 0;

    // Check first element
    if (nums[0] > nums[1])
        return 0;

    // Check middle elements
    for (int i = 1; i < n - 1; i++) {

        if (nums[i] > nums[i - 1] &&
            nums[i] > nums[i + 1]) {

            return i;
        }
    }

    // Check last element
    if (nums[n - 1] > nums[n - 2])
        return n - 1;

    return -1;
}
```

## Search a 2D Matrix (LC 74)
@difficulty: medium
@tags: binary-search, matrix
@frequency: medium

**Problem:** Search a matrix where rows are sorted and each row starts after the previous row ends.

**Idea:** Treat it as one sorted array of m·n elements: row = mid / n, col = mid % n.

**Complexity:** O(log(m·n)) time, O(1) space.

**My code** (`BinarySearch/searchIn2Dmatrix.cpp`)

```cpp
// We are searching a value inside a 2D matrix using Binary Search.
// Matrix has the following properties:
// 1) Each row is sorted.
// 2) The first element of a row is greater than the last of previous row.
// So — we can pretend the 2D matrix is actually ONE big sorted array.

bool searchMatrix(vector<vector<int>>& matrix, int target) {
    
    // If the matrix has no rows OR the first row has no columns -> nothing to search
    if (matrix.empty() || matrix[0].empty()) {
        return false;
    }

    // Total number of rows
    int row = matrix.size();

    // Total number of columns
    int cols = matrix[0].size();

    // We treat the matrix like a single 1D array:
    // Start index = 0
    int start = 0;

    // End index = total elements - 1
    int end = row * cols - 1;

    // Standard binary search loop
    while (start <= end) {

        // Prevents overflow compared to (start + end) / 2
        int mid = start + (end - start) / 2;

        // Convert mid index (1D) back to 2D coordinates:
        //   Row index = mid / cols
        //   Column index = mid % cols
        int midValue = matrix[mid / cols][mid % cols];

        // If we found the target
        if (midValue == target) {
            return true;
        }

        // If target is larger, ignore left half
        else if (midValue < target) {
            start = mid + 1;
        }

        // If target is smaller, ignore right half
        else {
            end = mid - 1;
        }
    }

    // If loop finishes, value was not found
    return false;
}



// 2nd approach bruteforce

bool searchMatrix(vector<vector<int>>& matrix, int target) {

    // If matrix has no rows or no columns
    if (matrix.empty() || matrix[0].empty()) {
        return false;
    }

    // Loop through every row
    for (int i = 0; i < matrix.size(); i++) {

        // Loop through every column in current row
        for (int j = 0; j < matrix[i].size(); j++) {

            // Check if current element equals target
            if (matrix[i][j] == target) {
                return true;   // Found it!
            }
        }
    }

    // If we reach here → target was not present
    return false;
}
```

## Koko Eating Bananas (LC 875)
@difficulty: medium
@tags: binary-search
@frequency: high
@important: true

**Problem:** Find the minimum eating speed so Koko finishes all piles within h hours.

**Idea:** Binary search on the answer (speed 1..max pile). A speed works if Σ ceil(pile / speed) ≤ h.

**Complexity:** O(n log(max pile)) time, O(1) space.

**My code** (`BinarySearch/kokoEatingBanana.cpp`)

```cpp
bool canFinish(vector<int>& piles, int speed, int h) {

    long long hours = 0;

    for(int bananas : piles) {

        // convert to double so normal division happens (not integer division)
        // ceil() rounds UP to the nearest integer
        //
        // Example: 7 / 4 = 1.75  --> ceil(1.75) = 2
        hours += ceil((double)bananas / speed);
    }

    return hours <= h;
}

int minEatingSpeed(vector<int>& piles, int h) {

    int left = 1;
    int right = *max_element(piles.begin(), piles.end());
    int ans = right;

    while(left <= right) {

        int mid = left + (right - left) / 2;

        if(canFinish(piles, mid, h)) {
            ans = mid;
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }

    return ans;
}




//2nd approach bruteforce

bool canFinish(vector<int>& piles, int speed, int h) {

    long long hours = 0;

    for(int bananas : piles) {
        hours += ceil((double)bananas / speed);
    }

    return hours <= h;
}

int minEatingSpeed(vector<int>& piles, int h) {

    // find maximum pile
    int maxi = *max_element(piles.begin(), piles.end());

    // try every speed from 1 to maxi
    for(int speed = 1; speed <= maxi; speed++) {

        if(canFinish(piles, speed, h)) {
            return speed;   // return first speed that works
        }
    }

    return maxi;   // fallback (should never reach)
}
```

## Median of Two Sorted Arrays (LC 4)
@difficulty: hard
@tags: binary-search
@frequency: high
@important: true

**Problem:** Find the median of two sorted arrays.

**Idea:** Binary search a cut in the smaller array so the left halves of both arrays together hold half the elements and every left value ≤ every right value.

**Complexity:** O(log(min(m, n))) time, O(1) space. Merging and sorting (the 1st approach) is O((m + n) log(m + n)).

**My code** (`BinarySearch/medianOfTwoSortedArray.cpp`)

```cpp
//1st approach

double findMedianSortedArrays(vector<int>& a, vector<int>& b) {
    // push every element of b into a
    for(int x : b) {
        a.push_back(x);
    }
    //or
    // a.insert(a.end(), b.begin(), b.end());

    
    // sort the merged array
    sort(a.begin(), a.end());

    int n = a.size();

    // odd size
    if(n % 2 == 1) {
        return a[n / 2];
    }

    // even size
    int mid1 = n / 2;
    int mid2 = mid1 - 1;

    return (a[mid1] + a[mid2]) / 2.0;
}



//2nd approach

class Solution {
public:
    double findMedianSortedArrays(vector<int>& A, vector<int>& B) {

        // Always binary search on the smaller array
        if (A.size() > B.size())
            return findMedianSortedArrays(B, A);

        int n = A.size();
        int m = B.size();

        int low = 0;
        int high = n;

        while (low <= high) {

            // cut positions
            int cut1 = low + (high - low) / 2;
            int cut2 = (n + m + 1) / 2 - cut1;

            // Left and right values around cuts
            int L1 = (cut1 == 0) ? INT_MIN : A[cut1 - 1];
            int R1 = (cut1 == n) ? INT_MAX : A[cut1];

            int L2 = (cut2 == 0) ? INT_MIN : B[cut2 - 1];
            int R2 = (cut2 == m) ? INT_MAX : B[cut2];

            // Correct partition found
            if (L1 <= R2 && L2 <= R1) {

                // total odd → max of left side
                if ((n + m) % 2 == 1)
                    return max(L1, L2);

                // total even → avg of middle two
                return (max(L1, L2) + min(R1, R2)) / 2.0;
            }

            // Move left in A
            else if (L1 > R2)
                high = cut1 - 1;

            // Move right in A
            else
                low = cut1 + 1;
        }

        return 0.0; // not reached
    }
};
```

## Time Based Key-Value Store (LC 981)
@difficulty: medium
@tags: binary-search, hashing, design
@frequency: low

**Problem:** Design `set(key, value, timestamp)` and `get(key, timestamp)` returning the value with the largest timestamp ≤ the given one.

**Idea:** Map key → list of (timestamp, value). Timestamps arrive increasing, so `get` binary searches the list.

**Complexity:** `set` O(1), `get` O(log n).

**My code** (`BinarySearch/timeBasedKeyValueStore.cpp`)

```cpp
class TimeMap {
public:

    // We need to store for each KEY:
    //   -> many (timestamp, value) pairs
    //
    // unordered_map:
    //   key   -> string (like "apple", "love")
    //   value -> vector of pairs (timestamp, value)
    //
    // Example inside map:
    //   "love" -> [ (1,"high"), (5,"low") ]
    //
    unordered_map<string, vector<pair<int, string>>> mp;


    // Constructor (empty — nothing special to initialize)
    TimeMap() {}


    // -------------------------------
    // SET FUNCTION
    // -------------------------------
    //
    // Stores the value for a key at a given timestamp
    //
    // Important constraint: timestamps are ALWAYS increasing
    // for the same key. So new entries always come at the end.
    //
    void set(string key, string value, int timestamp) {

        // We push this pair into the vector for this key.
        // If key does NOT exist, map auto-creates it.
        mp[key].push_back({timestamp, value});
    }


    // -------------------------------
    // GET FUNCTION
    // -------------------------------
    //
    // We need to return:
    //   value with timestamp <= given timestamp
    //   but closest (maximum possible)
    //
    // If nothing qualifies, return "".
    //
    string get(string key, int timestamp) {

        // If the key doesn't exist at all, answer is empty string
        if (mp.find(key) == mp.end())
            return "";

        // Reference to the vector of (timestamp, value) pairs
        // Example: [(1,"high"), (5,"low")]
        auto &arr = mp[key];

        int left = 0;
        int right = arr.size() - 1;

        // Stores best possible answer found so far
        // initially nothing
        string ans = "";


        // -------------------------------
        // BINARY SEARCH
        // -------------------------------
        //
        // We search for largest timestamp <= given timestamp
        //
        while (left <= right) {

            // Middle index (avoid overflow formula)
            int mid = left + (right - left) / 2;

            // arr[mid].first = timestamp stored at mid
            //
            // Case 1:
            // if stored_time <= given timestamp,
            // then this is a VALID candidate
            //
            if (arr[mid].first <= timestamp) {

                // store value as possible answer
                ans = arr[mid].second;

                // But maybe there is an EVEN CLOSER timestamp
                // on the RIGHT side (higher timestamp but still <= given)
                left = mid + 1;
            }

            // Case 2:
            // stored_time > given timestamp
            // this timestamp is too big, so move LEFT
            else {
                right = mid - 1;
            }
        }

        // Whatever we found last remains in ans
        // If nothing valid was found, ans is still ""
        return ans;
    }
};
```

# Sorting

## Bubble sort
@difficulty: easy
@tags: sorting
@frequency: medium

**Problem:** Implement bubble sort.

**Idea:** Repeatedly swap adjacent out-of-order pairs; after each pass the largest remaining element is at the end. Stop early if a pass makes no swap.

**Complexity:** O(n²) worst/average, O(n) best with the early stop, O(1) space, stable.

**My code** (`Sorting/bubbleSort.cpp`)

```cpp
// void bubbleSort(vector<int>&arr){
//     int n=arr.size();

//     for(int i=1;i<n;i++){
//         for(int j=0;j<n-i;j++){
//             if(arr[j]>arr[j+1]){
//                 swap(arr[j],arr[j+1]);
//             }
//         }
//     }
// }

#include <iostream>     // For input and output (cin, cout)
#include <vector>       // For using std::vector (dynamic array in C++)

using namespace std;    // To avoid writing std:: again and again

// =============================
// Function to perform Bubble Sort
// =============================
void bubbleSort(vector<int> &arr) {
    int n = arr.size();  // Get the number of elements in the vector

    // Outer loop -> runs n-1 times
    // After every pass, the largest element "bubbles up" to the end
    for (int i = 1; i < n; i++) {
        // Inner loop -> compares adjacent elements
        // (n-i) ensures that already sorted elements at the end are not touched
        for (int j = 0; j < n - i; j++) {
            // If the current element is greater than the next one, swap them
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}

// =============================
// Helper function to print array
// =============================
void printArray(const vector<int> &arr) {
    for (int val : arr) {
        cout << val << " ";   // Print each element followed by space
    }
    cout << endl;
}

// =============================
// Main function (entry point of program)
// =============================
int main() {
    int n;

    // Ask user for number of elements
    cout << "Enter number of elements: ";
    cin >> n;

    // Create a vector of size n
    vector<int> arr(n);

    // Input array elements from user
    cout << "Enter " << n << " elements:" << endl;
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    // Show array before sorting
    cout << "\nArray before sorting: ";
    printArray(arr);

    // Call bubbleSort function
    bubbleSort(arr);

    // Show array after sorting
    cout << "Array after sorting: ";
    printArray(arr);

    return 0; // Program ends successfully
}
```

## Selection sort
@difficulty: easy
@tags: sorting
@frequency: medium

**Problem:** Implement selection sort.

**Idea:** For each position, find the minimum of the unsorted part and swap it in.

**Complexity:** O(n²) always, O(1) space, at most n swaps, not stable.

**My code** (`Sorting/selectionSort.cpp`)

```cpp
// void selectionSort(vector<int>&arr){
//     int n=arr.size();
//     for(int i=0;i<n;i++){
//         int minIdx=i;

//         for(int j=i+1;j<n-1;j++){
//             if(arrp[j]<arr[minIdx]){
//                 minIdx=j;
//             }
//         }
//         swap (arr[minIdx],arr[i]);
//     }
// }

#include <iostream>
#include <vector>
using namespace std;

void selectionSort(vector<int>& arr) {
    int n = arr.size();

    // Outer loop: one by one move the boundary of unsorted array
    for (int i = 0; i < n; i++) {
        int minIdx = i; // assume current i is the smallest

        // Inner loop: find the actual smallest element in remaining array
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j; // update index of minimum element
            }
        }

        // Swap the found minimum element with the first element of unsorted part
        swap(arr[minIdx], arr[i]);
    }
}

int main() {
    vector<int> arr = {64, 25, 12, 22, 11};

    cout << "Original array: ";
    for (int x : arr) cout << x << " ";
    cout << endl;

    selectionSort(arr);

    cout << "Sorted array:   ";
    for (int x : arr) cout << x << " ";
    cout << endl;

    return 0;
}
```

## Insertion sort
@difficulty: easy
@tags: sorting
@frequency: medium

**Problem:** Implement insertion sort.

**Idea:** Take each element and shift larger elements right until its place is found, like sorting playing cards.

**Complexity:** O(n²) worst, O(n) on nearly sorted input, O(1) space, stable.

**My code** (`Sorting/insertionSort.cpp`)

```cpp
// void insertionSort(vector<int>&arr){
//     int n=arr.size();

//     for(int i=1;i<n;i++){
//         int temp=arr[i];

//         int j=i-1;
//         for(;j>=0;j--){
//             if(arr[j]>temp){
//                 arr[j+1]=arr[i];
//             }
//             else {
//                 break;
//             }
//         }
//         arr[j+1]=temp;
//     }
// }


#include <iostream>
#include <vector>
using namespace std;

void insertionSort(vector<int>& arr) {
    int n = arr.size();

    for (int i = 1; i < n; i++) {
        int temp = arr[i];   // element to be inserted
        int j = i - 1;

        // go backwards and shift elements that are greater than temp
        for (; j >= 0; j--) {
            if (arr[j] > temp) {
                arr[j + 1] = arr[j];  // shift element right
            } else {
                break;  // stop if arr[j] <= temp
            }
        }

        // place the element in its correct position
        arr[j + 1] = temp;
    }
}

int main() {
    vector<int> arr = {5, 3, 8, 6, 2};

    cout << "Original array: ";
    for (int x : arr) cout << x << " ";
    cout << endl;

    insertionSort(arr);

    cout << "Sorted array:   ";
    for (int x : arr) cout << x << " ";
    cout << endl;

    return 0;
}
```

## Merge sort
@difficulty: medium
@tags: sorting, divide-and-conquer
@frequency: high
@important: true

**Problem:** Implement merge sort.

**Idea:** Split in half, sort each half recursively, merge the two sorted halves.

**Complexity:** O(n log n) always, O(n) extra space, stable.

**My code** (`Sorting/mergeSort.cpp`)

```cpp
// void merge(vector<int>&arr,int start,int end){
//     int mid=start+(end-start)/2;
//     int len1=mid-start+1;
//     int len2=end-mid;

//     int *first=new int[len1];
//     int *second=new int[len2];
//     int mainIdxArr=start;

//     for(int i=0;i<len1;i++){
//         first[i]=arr[mainIdxArr++];
//     }
//     mainIdxArr=mid+1;

//     for(int i=0;i<len2;i++){
//         second[i]=arr[mainIdxArr++];
//     }
//     int index1=0;
//     int index2=0;
//     mainIdxArr=start;

//     while(index1<len1 && index2<len2){
//         if(first[index1]<second[index2]){
//             arr[mainIdxArr++]=first[index1++];
//         } else{
//             arr[mainIdxArr++]=second[index2++];
//         }



//     }
//      while(index1<len1){
//         arr[mainIdxArr++]=first[index1++];
//      }
//      while(index2<len2){
//         arr[mainIdxArr++]=second[index2++];
//      }


// }
// void mergeSort(vector<int>&arr,int start,int end){
//     if(start>=end){
//         return;
//     }
//     int mid=start+(end-start)/2;
//     merge(arr,start,mid);
//     merge(arr,mid+1,end);

//     merge(arr,start,end);
// }

#include <iostream>
#include <vector>
using namespace std;

// =============================
// Merge function -> merges two sorted halves into one sorted array
// =============================
void merge(vector<int> &arr, int start, int mid, int end) {
    int len1 = mid - start + 1;   // Length of first half
    int len2 = end - mid;         // Length of second half

    // Create temporary arrays
    int *first = new int[len1];
    int *second = new int[len2];

    // Copy values into first half
    int mainIdxArr = start;
    for (int i = 0; i < len1; i++) {
        first[i] = arr[mainIdxArr++];
    }

    // Copy values into second half
    mainIdxArr = mid + 1;
    for (int i = 0; i < len2; i++) {
        second[i] = arr[mainIdxArr++];
    }

    // Merge both halves back into original array
    int index1 = 0;     // Index for first half
    int index2 = 0;     // Index for second half
    mainIdxArr = start; // Start from original array's "start" position

    while (index1 < len1 && index2 < len2) {
        if (first[index1] < second[index2]) {
            arr[mainIdxArr++] = first[index1++];
        } else {
            arr[mainIdxArr++] = second[index2++];
        }
    }

    // Copy remaining elements of first half
    while (index1 < len1) {
        arr[mainIdxArr++] = first[index1++];
    }

    // Copy remaining elements of second half
    while (index2 < len2) {
        arr[mainIdxArr++] = second[index2++];
    }

    // Free memory to avoid memory leaks
    delete[] first;
    delete[] second;
}

// =============================
// Recursive Merge Sort function
// =============================
void mergeSort(vector<int> &arr, int start, int end) {
    // Base case: If array has 1 or 0 elements, it's already sorted
    if (start >= end) {
        return;
    }

    // Find the middle point
    int mid = start + (end - start) / 2;

    // Sort first half
    mergeSort(arr, start, mid);

    // Sort second half
    mergeSort(arr, mid + 1, end);

    // Merge both sorted halves
    merge(arr, start, mid, end);
}

// =============================
// Helper function to print array
// =============================
void printArray(const vector<int> &arr) {
    for (int val : arr) {
        cout << val << " ";
    }
    cout << endl;
}

// =============================
// Main function
// =============================
int main() {
    int n;

    cout << "Enter number of elements: ";
    cin >> n;

    vector<int> arr(n);

    cout << "Enter " << n << " elements:" << endl;
    for (int i = 0; i < n; i++) {
        cin >> arr[i];
    }

    cout << "\nArray before sorting: ";
    printArray(arr);

    mergeSort(arr, 0, n - 1);

    cout << "Array after sorting: ";
    printArray(arr);

    return 0;
}
```

## Quick sort
@difficulty: medium
@tags: sorting, divide-and-conquer
@frequency: high
@important: true

**Problem:** Implement quick sort.

**Idea:** Pick a pivot, partition so smaller elements go left and larger go right, recurse on both sides.

**Complexity:** O(n log n) average, O(n²) worst (bad pivots, e.g. already sorted with first-element pivot), O(log n) stack, not stable.

**My code** (`Sorting/quickSort.cpp`)

```cpp
// int partition(int arr[],int start,int end){
//     int pivot=arr[start];
//     int cnt=0;

//     for(int i=start+1;i<=end;i++){
//         if(arr[i]<=pivot){
//             cnt++;
//         }
//     }
//     int pivotIdx=start+cnt;

//     swap(arr[pivotIdx],arr[start]);

//     int i=start;
//     int j=end;

//     while(i<pivotIdx && j>pivotIdx){
//         while(arr[i]<=pivot){
//             i++;
//         } while(arr[j]>pivot){
//             j--;
//         }
//         if(i<pivotIdx && j>pivotIdx){
//             swap(arr[i++],arr[j--]);
//         }
//     }
//     return pivotIdx;
// }


#include <bits/stdc++.h>
using namespace std;

/*
    Partition function for QuickSort
    ----------------------------------------------------------
    - This function places the pivot element at its correct
      position in the sorted array.
    - All elements smaller than or equal to the pivot are
      moved to its left, and all greater elements to its right.
    - Returns the index of the pivot after partitioning.
*/
int partition(int arr[], int start, int end) {
    // Step 1: Choose pivot
    int pivot = arr[start];   // we choose the first element as pivot
    int cnt = 0;              // count how many elements <= pivot

    // Step 2: Count elements smaller than or equal to pivot
    for (int i = start + 1; i <= end; i++) {
        if (arr[i] <= pivot) {
            cnt++;
        }
    }

    // Step 3: Place pivot at its correct index
    int pivotIdx = start + cnt;
    swap(arr[pivotIdx], arr[start]);  // move pivot to its correct position

    // Step 4: Rearrange elements around pivot
    int i = start;   // left pointer
    int j = end;     // right pointer

    // Move elements smaller than pivot to left, greater to right
    while (i < pivotIdx && j > pivotIdx) {
        // Move i forward until finding an element greater than pivot
        while (arr[i] <= pivot) {
            i++;
        }
        // Move j backward until finding an element smaller than or equal pivot
        while (arr[j] > pivot) {
            j--;
        }

        // If both pointers are valid, swap
        if (i < pivotIdx && j > pivotIdx) {
            swap(arr[i++], arr[j--]);
        }
    }

    // Step 5: Return pivot index (its correct sorted position)
    return pivotIdx;
}

/*
    QuickSort function using the partition logic
*/
void quickSort(int arr[], int start, int end) {
    if (start >= end) {
        return; // base case: single element or invalid range
    }

    // Partition the array and get pivot index
    int p = partition(arr, start, end);

    // Sort the left half
    quickSort(arr, start, p - 1);

    // Sort the right half
    quickSort(arr, p + 1, end);
}

int main() {
    // Example usage
    int arr[] = {10, 7, 8, 9, 1, 5};
    int n = sizeof(arr) / sizeof(arr[0]);

    cout << "Original array: ";
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    cout << "\n";

    // Apply QuickSort
    quickSort(arr, 0, n - 1);

    cout << "Sorted array:   ";
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    cout << "\n";

    return 0;
}
```

## Majority Element (LC 169)
@difficulty: easy
@tags: sorting, hashing
@frequency: high
@important: true

**Problem:** Find the element that appears more than n/2 times.

**Idea:** Boyer–Moore voting: keep a candidate and a count; same value → count++, different → count−−, count 0 → new candidate.

**Complexity:** O(n) time, O(1) space (hash map: O(n) space; sorting: O(n log n)).

**My code** (`Sorting/MajorityElement.cpp`)

```cpp
class Solution {
public:

    // APPROACH 1: Hash map (count frequency of each number)
    // -----------------------------------------------------
    // Idea:
    //   Count how many times each number appears.
    //   The moment some number becomes > n/2, return it.
    //
    // Time:  O(n)
    // Space: O(n)
    int majorityElement_hash(vector<int>& arr) {

        int n = arr.size();

        // stores: number -> how many times it appears
        unordered_map<int,int> mpp;

        // loop over the array normally using index
        for (int i = 0; i < n; i++) {

            // increase frequency of this value
            mpp[arr[i]]++;

            // check if this value became majority
            if (mpp[arr[i]] > n / 2) {
                return arr[i];    // return the NUMBER (not the count)
            }
        }

        return -1;   // problem guarantees majority, so normally never reached
    }


    // APPROACH 2: Brute Force (traditional)
    // -------------------------------------
    // Idea:
    //   For every element arr[i]:
    //       count how many times it appears in the whole array.
    //   If any count becomes > n/2, that element is the majority.
    //
    // Time:  O(n^2)
    // Space: O(1)
    int majorityElement_bruteforce(vector<int>& arr) {

        int n = arr.size();

        // pick each element one by one
        for (int i = 0; i < n; i++) {

            int cnt = 0;   // count how many times arr[i] appears

            // compare arr[i] with every element
            for (int j = 0; j < n; j++) {

                // if both are equal → increase count
                if (arr[j] == arr[i]) {
                    cnt++;
                }
            }

            // after counting, check if it is majority
            if (cnt > n / 2) {
                return arr[i];
            }
        }

        return -1;
    }


        // APPROACH 3: Sort + single loop using only i
    // -------------------------------------------
    // Idea:
    //   Sorting groups equal elements together.
    //   Then we count consecutive duplicates using cnt.
    //
    // Time:  O(n log n)
    // Space: O(1) extra
    int majorityElement_sort(vector<int>& arr) {

        int n = arr.size();

        // Step 1: sort the array so equal numbers stay together
        sort(arr.begin(), arr.end());

        // cnt represents how many equal numbers in a row
        int cnt = 1;

        // start from index 1, compare with previous
        for (int i = 1; i < n; i++) {

            // if current equals previous → same streak
            if (arr[i] == arr[i - 1]) {
                cnt++;
            }
            // numbers changed → reset streak
            else {
                cnt = 1;
            }

            // whenever streak crosses n/2 → majority found
            if (cnt > n / 2) {
                return arr[i];
            }
        }

        // fallback: since majority always exists,
        // the first element will also be valid after sorting
        return arr[0];
    }
};
```

# Linked List

## Singly linked list: insert, delete, traverse
@difficulty: easy
@tags: linked-list
@frequency: medium

**Problem:** Implement a singly linked list with insertion at head, tail and position, deletion, and printing.

**Idea:** Each node holds data and a `next` pointer. Handle the head, tail and single-node cases separately.

**Complexity:** Insert at head O(1), at tail O(1) with a tail pointer, at a position O(n); search O(n).

**My code** (`linkedList/singlyLL.cpp`)

```cpp
#include<iostream>
#include<map>
using namespace std;

/*
=========================
 Node Class (Linked List)
=========================
*/
class Node {

public:
    int data;      // Stores the value of the node
    Node* next;    // Pointer to the next node

    // Constructor: initializes data and sets next to NULL
    Node(int data) {
        this->data = data;
        this->next = NULL;
    }

    // Destructor: frees memory safely
    ~Node() {
        int value = this->data;

        // If next node exists, delete it recursively
        // (Be careful: this can delete entire list if used wrongly)
        if (this->next != NULL) {
            delete next;
            this->next = NULL;
        }

        cout << "memory is free for node with data " << value << endl;
    }
};

/*
=========================
 Insert at Head
=========================
*/
void insertAtHead(Node* &head, int d) {

    // Create a new node
    Node* temp = new Node(d);

    // New node points to old head
    temp->next = head;

    // Head now becomes the new node
    head = temp;
}

/*
=========================
 Insert at Tail
=========================
*/
void insertAtTail(Node* &tail, int d) {

    // Create new node
    Node* temp = new Node(d);

    // Old tail points to new node
    tail->next = temp;

    // Update tail
    tail = temp;
}

/*
=========================
 Print Linked List
=========================
*/
void print(Node* &head) {

    // If list is empty
    if (head == NULL) {
        cout << "List is empty" << endl;
        return;
    }

    Node* temp = head;

    // Traverse till NULL
    while (temp != NULL) {
        cout << temp->data << " ";
        temp = temp->next;
    }
    cout << endl;
}

/*
=========================
 Insert at Any Position
=========================
*/
void insertAtPosition(Node* &tail, Node* &head, int position, int d) {

    // Case 1: Insert at start
    if (position == 1) {
        insertAtHead(head, d);
        return;
    }

    Node* temp = head;
    int cnt = 1;

    // Move temp to (position - 1)
    while (cnt < position - 1) {
        temp = temp->next;
        cnt++;
    }

    // Case 2: Insert at last position
    if (temp->next == NULL) {
        insertAtTail(tail, d);
        return;
    }

    // Case 3: Insert in middle
    Node* nodeToInsert = new Node(d);

    nodeToInsert->next = temp->next;
    temp->next = nodeToInsert;
}

/*
=========================
 Delete Node at Position
=========================
*/
void deleteNode(int position, Node* &head) {

    // Case 1: Delete first node
    if (position == 1) {
        Node* temp = head;
        head = head->next;

        // Disconnect node before deleting
        temp->next = NULL;
        delete temp;
    }
    else {
        // Case 2: Delete middle or last node
        Node* curr = head;
        Node* prev = NULL;

        int cnt = 1;

        // Move to target position
        while (cnt < position) {
            prev = curr;
            curr = curr->next;
            cnt++;
        }

        // Bypass the node
        prev->next = curr->next;

        curr->next = NULL;
        delete curr;
    }
}

/*
=========================
 Check Circular Linked List
=========================
*/
bool isCircularList(Node* head) {

    // Empty list is considered circular
    if (head == NULL) {
        return true;
    }

    Node* temp = head->next;

    // Traverse until NULL or head again
    while (temp != NULL && temp != head) {
        temp = temp->next;
    }

    return (temp == head);
}

/*
=========================
 Detect Loop (Using Map)
=========================
*/
bool detectLoop(Node* head) {

    if (head == NULL)
        return false;

    // Map to store visited nodes
    map<Node*, bool> visited;

    Node* temp = head;

    while (temp != NULL) {

        // If already visited → loop found
        if (visited[temp] == true) {
            cout << "Present on element " << temp->data << endl;
            return true;
        }

        // Mark node as visited
        visited[temp] = true;
        temp = temp->next;
    }
    return false;
}

/*
=========================
 Floyd’s Cycle Detection
=========================
*/
Node* floydDetectLoop(Node* head) {

    if (head == NULL)
        return NULL;

    Node* slow = head;   // Moves 1 step
    Node* fast = head;   // Moves 2 steps

    while (slow != NULL && fast != NULL) {

        fast = fast->next;
        if (fast != NULL) {
            fast = fast->next;
        }

        slow = slow->next;

        // If both meet → cycle exists
        if (slow == fast) {
            cout << "present at " << slow->data << endl;
            return slow;
        }
    }
    return NULL;
}

/*
=========================
 Find Starting Node of Loop
=========================
*/
Node* getStartingNode(Node* head) {

    if (head == NULL)
        return NULL;

    // Get meeting point
    Node* intersection = floydDetectLoop(head);
    Node* slow = head;

    // Move both one step at a time
    while (slow != intersection) {
        slow = slow->next;
        intersection = intersection->next;
    }

    return slow;
}

/*
=========================
 Remove Loop from List
=========================
*/
void removeLoop(Node* head) {

    if (head == NULL)
        return;

    Node* startOfLoop = getStartingNode(head);
    Node* temp = startOfLoop;

    // Reach node just before start of loop
    while (temp->next != startOfLoop) {
        temp = temp->next;
    }

    // Break the loop
    temp->next = NULL;
}

/*
=========================
 Main Function
=========================
*/
int main() {

    // Create first node
    Node* node1 = new Node(10);

    // Initialize head and tail
    Node* head = node1;
    Node* tail = node1;

    // Insert nodes
    insertAtTail(tail, 12);
    insertAtTail(tail, 15);
    insertAtPosition(tail, head, 4, 22);

    // Create loop manually
    tail->next = head->next;

    cout << "head " << head->data << endl;
    cout << "tail " << tail->data << endl;

    // Detect cycle
    if (floydDetectLoop(head) != NULL) {
        cout << "Cycle is present" << endl;
    } else {
        cout << "No cycle" << endl;
    }

    // Find loop start
    Node* loop = getStartingNode(head);
    cout << "loop starts at " << loop->data << endl;

    // Remove loop
    removeLoop(head);

    // Print final list
    print(head);

    return 0;
}
```

## Doubly linked list operations
@difficulty: easy
@tags: linked-list
@frequency: medium

**Problem:** Implement a doubly linked list with insertion, deletion and traversal.

**Idea:** Each node has `prev` and `next`; update both links on every insert and delete.

**Complexity:** Same costs as a singly list, but deleting a known node is O(1).

**My code** (`linkedList/doublyLL.cpp`)

```cpp
#include<iostream>
using namespace std;

/*
=========================
 Doubly Linked List Node
=========================
*/
class Node {
public:
    int data;      // Stores value of the node
    Node* prev;    // Pointer to previous node
    Node* next;    // Pointer to next node

    // Constructor
    Node(int d) {
        this->data = d;     // Assign value
        this->prev = NULL; // Initially no previous node
        this->next = NULL; // Initially no next node
    }

    // Destructor
    ~Node() {
        int val = this->data;

        /*
        If next exists, delete it.
        ⚠️ This causes recursive deletion.
        If used wrongly, it can delete entire list.
        */
        if (next != NULL) {
            delete next;
            next = NULL;
        }

        cout << "memory free for node with data " << val << endl;
    }
};

/*
=========================
 Print Doubly Linked List
=========================
*/
void print(Node* head) {

    Node* temp = head; // Start traversal from head

    // Traverse till NULL
    while (temp != NULL) {
        cout << temp->data << " ";
        temp = temp->next; // Move forward
    }
    cout << endl;
}

/*
=========================
 Get Length of List
=========================
*/
int getLength(Node* head) {

    int len = 0;
    Node* temp = head;

    while (temp != NULL) {
        len++;
        temp = temp->next;
    }

    return len;
}

/*
=========================
 Insert at Head
=========================
*/
void insertAtHead(Node* &tail, Node* &head, int d) {

    // Case 1: Empty list
    if (head == NULL) {

        Node* temp = new Node(d);

        head = temp; // head points to new node
        tail = temp; // tail also points to same node
    }
    else {
        // Case 2: Non-empty list

        Node* temp = new Node(d);

        temp->next = head;   // New node points to old head
        head->prev = temp;   // Old head points back to new node
        head = temp;         // Update head
    }
}

/*
=========================
 Insert at Tail
=========================
*/
void insertAtTail(Node* &tail, Node* &head, int d) {

    // Case 1: Empty list
    if (tail == NULL) {

        Node* temp = new Node(d);
        tail = temp;
        head = temp;
    }
    else {
        // Case 2: Non-empty list

        Node* temp = new Node(d);

        tail->next = temp;  // Old tail points forward
        temp->prev = tail;  // New node points backward
        tail = temp;        // Update tail
    }
}

/*
=========================
 Insert at Given Position
=========================
*/
void insertAtPosition(Node* &tail, Node* &head, int position, int d) {

    // Insert at start
    if (position == 1) {
        insertAtHead(tail, head, d);
        return;
    }

    Node* temp = head;
    int cnt = 1;

    // Move to (position - 1)
    while (cnt < position - 1) {
        temp = temp->next;
        cnt++;
    }

    // Insert at end
    if (temp->next == NULL) {
        insertAtTail(tail, head, d);
        return;
    }

    // Insert in middle
    Node* nodeToInsert = new Node(d);

    nodeToInsert->next = temp->next;     // New → next
    temp->next->prev = nodeToInsert;     // Next → back to new
    temp->next = nodeToInsert;           // Temp → new
    nodeToInsert->prev = temp;           // New → back to temp
}

/*
=========================
 Delete Node at Position
=========================
*/
void deleteNode(int position, Node* &head) {

    // Case 1: Delete first node
    if (position == 1) {

        Node* temp = head;

        // Update second node's prev
        temp->next->prev = NULL;

        // Move head forward
        head = temp->next;

        // Disconnect node before deleting
        temp->next = NULL;

        delete temp;
    }
    else {
        // Case 2: Delete middle or last node

        Node* curr = head;
        Node* prev = NULL;

        int cnt = 1;

        // Reach target node
        while (cnt < position) {
            prev = curr;
            curr = curr->next;
            cnt++;
        }

        // Break links
        curr->prev = NULL;
        prev->next = curr->next;
        curr->next = NULL;

        delete curr;
    }
}

/*
=========================
 Main Function
=========================
*/
int main() {

    Node* head = NULL;
    Node* tail = NULL;

    print(head);

    insertAtHead(tail, head, 11);
    print(head);

    insertAtHead(tail, head, 13);
    print(head);

    insertAtHead(tail, head, 8);
    print(head);

    insertAtTail(tail, head, 25);
    print(head);

    insertAtPosition(tail, head, 2, 100);
    print(head);

    insertAtPosition(tail, head, 1, 101);
    print(head);

    insertAtPosition(tail, head, 7, 102);
    print(head);

    deleteNode(7, head);
    print(head);

    return 0;
}
```

## Circular linked list operations
@difficulty: easy
@tags: linked-list
@frequency: low

**Problem:** Implement a circular linked list with insertion, deletion and traversal.

**Idea:** The last node points back to the first. Traverse with a do-while, and be careful when deleting the only node.

**Complexity:** Insert/delete O(n) to find the position, O(1) to relink.

**My code** (`linkedList/circularLL.cpp`)

```cpp
#include<iostream>
#include<map>
using namespace std;

/*
=============================
 Node class (Circular LL)
=============================
*/
class Node {
public:
    int data;      // stores value of node
    Node* next;    // pointer to next node

    // constructor
    Node(int d) {
        this->data = d;
        this->next = NULL;
    }

    // destructor
    ~Node() {
        int value = this->data;

        /*
        ⚠️ Dangerous destructor:
        If next is not NULL, it deletes the next node recursively.
        In circular list, this can cause infinite delete if not handled carefully.
        */
        if (this->next != NULL) {
            delete next;
            next = NULL;
        }

        cout << " memory is free for node with data " << value << endl;
    }
};

/*
=========================================
 Insert node after a given element
=========================================
*/
void insertNode(Node* &tail, int element, int d) {

    // Case 1: Empty list
    if (tail == NULL) {

        // Create new node
        Node* newNode = new Node(d);

        // Tail points to new node
        tail = newNode;

        // Since circular list, next points to itself
        newNode->next = newNode;
    }
    else {
        // Case 2: Non-empty list

        // Assume element is present in list
        Node* curr = tail;

        // Traverse until we find the element
        while (curr->data != element) {
            curr = curr->next;
        }

        /*
        At this point:
        curr is the node having value == element
        */

        // Create new node
        Node* temp = new Node(d);

        // Insert new node after curr
        temp->next = curr->next;
        curr->next = temp;
    }
}

/*
=========================================
 Print Circular Linked List
=========================================
*/
void print(Node* tail) {

    // Empty list check
    if (tail == NULL) {
        cout << "List is Empty " << endl;
        return;
    }

    Node* temp = tail;

    /*
    Use do-while because:
    - Circular list has no NULL end
    - We must print at least once
    */

    do {
        cout << tail->data << " ";
        tail = tail->next;
    } while (tail != temp);

    cout << endl;
}

/*
=========================================
 Delete a node by value
=========================================
*/
void deleteNode(Node* &tail, int value) {

    // Case 1: Empty list
    if (tail == NULL) {
        cout << " List is empty, please check again" << endl;
        return;
    }
    else {
        // Case 2: Non-empty list

        /*
        prev starts at tail
        curr starts at node after tail
        */
        Node* prev = tail;
        Node* curr = prev->next;

        // Traverse until value is found
        while (curr->data != value) {
            prev = curr;
            curr = curr->next;
        }

        /*
        Now:
        curr → node to be deleted
        prev → node before curr
        */

        // Remove curr from circle
        prev->next = curr->next;

        // Case: only one node in list
        if (curr == prev) {
            tail = NULL;
        }

        // Case: deleting tail node
        else if (tail == curr) {
            tail = prev;
        }

        // Disconnect node before deleting
        curr->next = NULL;
        delete curr;
    }
}

/*
=========================================
 Check if list is circular
=========================================
*/
bool isCircularList(Node* head) {

    // Empty list is considered circular
    if (head == NULL) {
        return true;
    }

    Node* temp = head->next;

    // Traverse until NULL or back to head
    while (temp != NULL && temp != head) {
        temp = temp->next;
    }

    if (temp == head) {
        return true;
    }

    return false;
}

/*
=========================================
 Detect loop using map (generic)
=========================================
*/
bool detectLoop(Node* head) {

    if (head == NULL)
        return false;

    // Map stores visited nodes
    map<Node*, bool> visited;

    Node* temp = head;

    while (temp != NULL) {

        // If already visited → loop exists
        if (visited[temp] == true) {
            return true;
        }

        visited[temp] = true;
        temp = temp->next;
    }
    return false;
}

/*
=========================================
 Main function
=========================================
*/
int main() {

    Node* tail = NULL;

    /*
    Uncomment to test insertion & deletion

    insertNode(tail, 5, 3);
    print(tail);

    insertNode(tail, 3, 5);
    print(tail);

    insertNode(tail, 5, 7);
    print(tail);

    insertNode(tail, 7, 9);
    print(tail);

    insertNode(tail, 5, 6);
    print(tail);

    insertNode(tail, 9, 10);
    print(tail);

    insertNode(tail, 3, 4);
    print(tail);

    deleteNode(tail, 5);
    print(tail);
    */

    // Check circular nature
    if (isCircularList(tail)) {
        cout << " Linked List is Circular in nature" << endl;
    }
    else {
        cout << "Linked List is not Circular " << endl;
    }

    return 0;
}
```

## Reverse Linked List (LC 206)
@difficulty: easy
@tags: linked-list
@frequency: high
@important: true

**Problem:** Reverse a singly linked list.

**Idea:** Iterative: keep `prev`, `curr`, `next`; point curr->next back to prev and move all three forward.

**Complexity:** O(n) time, O(1) space (recursive version uses O(n) stack).

**My code** (`linkedList/reverseLinkedList.cpp`)

```cpp
Node* reverse(Node* head) {
    // 'prev' will keep track of the previous node while reversing the list.
    // Initially, it is NULL because the new tail of the reversed list
    // (which was originally the head) should point to NULL.
    Node* prev = NULL;

    // 'curr' is used to traverse the linked list.
    // It starts from the head of the original list.
    Node* curr = head;

    // 'next' is a temporary pointer used to store the next node.
    // We initialize it with head, though it will be updated inside the loop.
    Node* next = head;

    // The loop runs until 'curr' becomes NULL, meaning we've processed all nodes.
    while (curr != NULL) {

        // STEP 1: Store the next node before breaking the link.
        // We do this because once we reverse the link, we’d lose access
        // to the rest of the list if we don’t store 'curr->next' somewhere.
        next = curr->next;

        // STEP 2: Reverse the pointer of the current node.
        // Instead of pointing forward (to next), it now points backward (to prev).
        curr->next = prev;

        // STEP 3: Move 'prev' and 'curr' one step forward.
        // 'prev' becomes the current node because we’ve processed it.
        prev = curr;

        // 'curr' moves ahead to the next node (which we saved in 'next').
        curr = next;
    }

    // After the loop ends, 'curr' becomes NULL, and 'prev' will be
    // pointing to the new head of the reversed list.
    return prev;
}
```

## Middle of the Linked List (LC 876)
@difficulty: easy
@tags: linked-list, two-pointers
@frequency: high
@important: true

**Problem:** Return the middle node (the second middle if the length is even).

**Idea:** Slow moves one step, fast moves two; when fast reaches the end, slow is in the middle.

**Complexity:** O(n) time, O(1) space.

**My code** (`linkedList/middleOfLL.cpp`)

```cpp
Node* middleNode(Node* head) {
    Node* slow = head;
    Node* fast = head;

    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;         // Move slow pointer by 1 step
        fast = fast->next->next;   // Move fast pointer by 2 steps
    }

    return slow; // Slow pointer will be at the middle node
}
```

## Linked List Cycle (LC 141)
@difficulty: easy
@tags: linked-list, two-pointers
@frequency: high
@important: true

**Problem:** Detect whether a linked list has a cycle.

**Idea:** Floyd's tortoise and hare: slow +1, fast +2. If they meet there's a cycle; if fast hits NULL there isn't.

**Complexity:** O(n) time, O(1) space.

**My code** (`linkedList/detectCycle.cpp`)

```cpp
// Function to detect if a linked list contains a cycle
// Uses Floyd's Cycle Detection Algorithm (also called "Tortoise and Hare")
bool hasCycle(Node* head) {
    // Step 1: Edge case check
    // If the list is empty (head == NULL) OR has only one node (head->next == NULL)
    // then it cannot have a cycle. So we immediately return false.
    if (head == NULL || head->next == NULL)
        return false;

    // Step 2: Initialize two pointers for traversal
    // 'slow' pointer will move one step at a time
    Node* slow = head;
    // 'fast' pointer will move two steps at a time
    Node* fast = head;

    // Step 3: Traverse the linked list
    // The loop continues as long as 'fast' and 'fast->next' exist
    // This ensures we don't dereference NULL (avoid crash)
    while (fast && fast->next) {
        // Move 'slow' pointer by one node
        slow = slow->next;
        // Move 'fast' pointer by two nodes
        fast = fast->next->next;

        // Step 4: Check for cycle
        // If 'slow' and 'fast' point to the same node, a cycle exists
        // This works because in a cycle, the fast pointer will eventually "lap" the slow pointer
        if (slow == fast) {
            return true;  // Cycle detected
        }

        // If slow != fast, we continue the loop
        // We do NOT return false here, because the cycle may exist further in the list
    }

    // Step 5: If we exit the loop, it means 'fast' reached the end of the list
    // i.e., there is no cycle
    return false;
}
```

## Merge Two Sorted Lists (LC 21)
@difficulty: easy
@tags: linked-list
@frequency: high
@important: true

**Problem:** Merge two sorted linked lists into one sorted list.

**Idea:** Dummy head plus a tail pointer; attach the smaller node each time, then attach whatever is left.

**Complexity:** O(m + n) time, O(1) space.

**My code** (`linkedList/mergeTwoSortedList.cpp`)

```cpp
// Input: list1 = [1,2,4], list2 = [1,3,4]
// Output: [1,1,2,3,4,4]
// Example 2:

// Input: list1 = [], list2 = []
// Output: []
// Example 3:

// Input: list1 = [], list2 = [0]
// Output: [0]

// Iterative approach to merge two sorted linked lists
class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        ListNode dummy;
        ListNode* merge = &dummy;

        while (list1 != nullptr && list2 != nullptr) {
            if (list1->val <= list2->val) {
                merge->next = list1;
                list1 = list1->next;
            } else {
                merge->next = list2;
                list2 = list2->next;
            }

            merge = merge->next;
        }

        if (list1 != nullptr) {
            merge->next = list1;
        }

        if (list2 != nullptr) {
            merge->next = list2;
        }

        return dummy.next;
    }
};



//recursion approach to merge two sorted linked lists
Node* mergeSortedList(Node* l1, Node* l2) {
    // If the first list is empty, return the second list as it is.
    if (l1 == NULL) {
        return l2;
    }

    // If the second list is empty, return the first list as it is.
    if (l2 == NULL) {
        return l1;
    }

    // If the current node in l1 has smaller or equal data,
    // we keep l1 as the head and merge the rest of l1->next with l2.
    if (l1->data <= l2->data) {
        l1->next = mergeSortedList(l1->next, l2);  // Recursive call
        return l1;  // l1 is the smaller node, so it stays in front
    } 
    else {
        // Otherwise, l2->data is smaller.
        // So we keep l2 as the head and merge l1 with l2->next.
        l2->next = mergeSortedList(l1, l2->next);  // Recursive call
        return l2;  // l2 is the smaller node, so it stays in front
    }
}
```

## Merge k Sorted Lists (LC 23)
@difficulty: hard
@tags: linked-list, heap
@frequency: high
@important: true

**Problem:** Merge k sorted linked lists into one.

**Idea:** Min-heap holding the current head of each list; pop the smallest, push its next.

**Complexity:** O(N log k) time for N total nodes, O(k) space.

**My code** (`linkedList/mergeKsortedList.cpp`)

```cpp
// Example 1:

// Input: lists = [[1,4,5],[1,3,4],[2,6]]
// Output: [1,1,2,3,4,4,5,6]
// Explanation: The linked-lists are:
// [
//   1->4->5,
//   1->3->4,
//   2->6
// ]
// merging them into one sorted linked list:
// 1->1->2->3->4->4->5->6


//bf solution
class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {
        // Create a vector to store all the values from the linked lists
        vector<int> v;
        for (ListNode* list : lists) {
            while (list != nullptr) {
                v.push_back(list->val); // Add the value of the current node to the vector
                list = list->next;      // Move to the next node in the linked list
            }
        }
        sort(v.begin(), v.end()); // Sort the values
        // Create a new linked list from the sorted values
        ListNode* dummy = new ListNode(0);
        ListNode* merge = dummy;
        for (int val : v) {
            merge->next = new ListNode(val);
            merge = merge->next;
        }
        return dummy.next;
    }
};

//Optimal solution using priority queue with time complexity O(N log k) where N is the 
//total number of nodes and k is the number of linked lists.

/**
 * Definition for singly-linked list.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */

class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {

        priority_queue<int, vector<int>, greater<int>> minHeap;

        for (ListNode* list : lists) {
            while (list != nullptr) {
                minHeap.push(list->val);
                list = list->next;
            }
        }

        ListNode* dummy = new ListNode(-1);
        ListNode* merge = dummy;

        while (!minHeap.empty()) {
            merge->next = new ListNode(minHeap.top());
            minHeap.pop();
            merge = merge->next;
        }

        return dummy->next;//here it is a pointer to the first node of the merged linked list,
        // which is the next node of the dummy node.
    }
};
//same solution with dummy node as a stack variable instead of heap variable
class Solution {
public:
    ListNode* mergeKLists(vector<ListNode*>& lists) {

        priority_queue<int, vector<int>, greater<int>> minHeap;

        for (ListNode* list : lists) {
            while (list != nullptr) {
                minHeap.push(list->val);
                list = list->next;
            }
        }

        ListNode dummy;
        ListNode* merge = &dummy;

        while (!minHeap.empty()) {
            merge->next = new ListNode(minHeap.top());
            minHeap.pop();
            merge = merge->next;
        }

        return dummy.next;//here is acts as an object of ListNode,
        // and its next member points to the first node of the merged linked list.
    }
};
```

## Remove Nth Node From End of List (LC 19)
@difficulty: medium
@tags: linked-list, two-pointers
@frequency: high
@important: true

**Problem:** Remove the nth node from the end in one pass.

**Idea:** Dummy node; move `fast` n steps ahead, then move both until fast reaches the end; `slow->next` is the node to delete.

**Complexity:** O(n) time, O(1) space.

**My code** (`linkedList/removeNthNodeFromEnd.cpp`)

```cpp
// Input: head = [1,2,3,4,5], n = 2
// Output: [1,2,3,5]
// Example 2:

// Input: head = [1], n = 1
// Output: []
// Example 3:

// Input: head = [1,2], n = 1
// Output: [1]


class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {
        ListNode* dummy = new ListNode(0);
        dummy->next = head;

        // Find length
        int len = 0;
        ListNode* temp = head;
        while (temp) {
            len++;
            temp = temp->next;
        }

        // Move to node before the one to delete
        temp = dummy;
        for (int i = 0; i < len - n; i++) {
            temp = temp->next;
        }

        // Delete node
        temp->next = temp->next->next;

        return dummy->next;
    }
};






//2nd approach
class Solution {
public:
    ListNode* removeNthFromEnd(ListNode* head, int n) {

        // Step 1: Create dummy node
        ListNode* dummy = new ListNode(0);
        dummy->next = head;

        // Step 2: Initialize pointers
        ListNode* fast = dummy;
        ListNode* slow = dummy;

        // Step 3: Move fast n+1 steps ahead
        for (int i = 0; i <= n; i++) {
            fast = fast->next;
        }

        // Step 4: Move both pointers together
        while (fast != NULL) {
            fast = fast->next;
            slow = slow->next;
        }

        // Step 5: Delete the target node
        slow->next = slow->next->next;

        // Step 6: Return new head
        return dummy->next;
    }
};
```

## Remove Linked List Elements (LC 203) and Remove Duplicates from Sorted List (LC 83)
@difficulty: easy
@tags: linked-list
@frequency: low

**Problem:** Two problems: remove every node with a given value, and remove duplicates from a sorted list.

**Idea:** Use a dummy node for LC 203 so deleting the head isn't a special case. For LC 83, skip `next` while it equals the current value.

**Complexity:** O(n) time, O(1) space for both.

**My code** (`linkedList/removeRepeatingElement.cpp`)

```cpp
// Question 1: Remove Linked List Elements

// Problem:

// Given the head of a linked list and an integer val, remove all the nodes of the linked list that have
//  Node.val == val, and return the new head.

// Example 1:

// Input:
// head = [1,2,6,3,4,5,6]
// val = 6

// Output:
// [1,2,3,4,5]

// Example 2:

// Input:
// head = []
// val = 1

// Output:
// []

// Example 3:

// Input:
// head = [7,7,7,7]
// val = 7

// Output:
// []

// Question 1: Remove a specific value from anywhere in the list.

// Input: 1 → 2 → 6 → 3 → 6
// val = 6

// Output:
// 1 → 2 → 3

// Question 2: Remove repeated values from a sorted list.

// Input:
// 1 → 1 → 2 → 2 → 3 → 3

// Output:
// 1 → 2 → 3


class Solution {
public:
    ListNode* removeElements(ListNode* head, int val) {

        // Remove matching nodes from the beginning
        while (head != nullptr && head->val == val) {
            ListNode* temp = head;
            head = head->next;
            delete temp;
        }

        if (head == nullptr)
            return nullptr;

        ListNode* curr = head;

        while (curr->next != nullptr) {

            if (curr->next->val == val) {
                ListNode* temp = curr->next;
                curr->next = curr->next->next;
                delete temp;
            }
            else {
                curr = curr->next;
            }
        }

        return head;
    }
};


// Question 2: Remove Duplicates from Sorted List

// Problem:

// Given the head of a sorted linked list, delete all duplicates such that each element appears only once. Return the linked list sorted as well.

// Example 1:

// Input:
// head = [1,1,2]

// Output:
// [1,2]

// Example 2:

// Input:
// head = [1,1,2,3,3]

// Output:
// [1,2,3]

// Example 3:

// Input:
// head = [1,2,3]

// Output:
// [1,2,3]
// Key difference



class Solution {
public:
    ListNode* deleteDuplicates(ListNode* head) {

        if (head == nullptr)
            return nullptr;

        ListNode* curr = head;

        while (curr->next != nullptr) {

            if (curr->val == curr->next->val) {
                ListNode* temp = curr->next;
                curr->next = curr->next->next;
                delete temp;
            }
            else {
                curr = curr->next;
            }
        }

        return head;
    }
};
```

## Palindrome Linked List (LC 234)
@difficulty: easy
@tags: linked-list, two-pointers
@frequency: high
@important: true

**Problem:** Check whether a linked list reads the same forwards and backwards.

**Idea:** Your versions copy into an array or a stack (O(n) space). The O(1) way: find the middle, reverse the second half, compare, then restore.

**Complexity:** O(n) time; O(n) space with array/stack, O(1) with in-place reversal.

**My code** (`linkedList/palindromeLinkedList.cpp`)

```cpp
// Function to check if the contents of an array form a palindrome
bool checkPalindrome(vector<int>& arr) {
    int n = arr.size(); // Get the size of the array
    int s = 0;          // Start pointer
    int e = n - 1;      // End pointer

    // Traverse the array from both ends
    while (s <= e) {
        // If elements at the current pointers don't match, it's not a palindrome
        if (arr[s] != arr[e]) {
            return 0; // Return false (0) if mismatch found
        }
        s++; // Move start pointer forward
        e--; // Move end pointer backward
    }

    // If loop completes without mismatches, it's a palindrome
    return 1; // Return true (1)
}

// Node structure assumed to be defined elsewhere
// struct Node {
//     int data;
//     Node* next;
// };

// Function to check if the linked list is a palindrome
bool isPalindrome(Node* head) {
    Node* temp = head;        // Temporary pointer to traverse the linked list
    vector<int> arr;          // Vector to store the linked list elements

    // Traverse the linked list and store each element in the vector
    while (temp != NULL) {
        arr.push_back(temp->data); // Append current node's data to the array
        temp = temp->next;         // Move to the next node
    }

    // Use the helper function to check if the array is a palindrome
    return checkPalindrome(arr);
}

// 2nd approach

#include <stack>

bool isPalindrome(Node* head) {
    stack<int> st;
    Node* temp = head;

    while (temp) {
        st.push(temp->data);
        temp = temp->next;
    }

    temp = head;

    while (temp) {
        if (temp->data != st.top()) return false;
        st.pop();
        temp = temp->next;
    }

    return true;
}
//3rd approach : convert it to string ;
//Breaks if numbers are multi-digit in tricky cases (like 1, 23, 3)

bool isPalindrome(Node* head) {
    string s = "";
    Node* temp = head;

    while (temp) {
        s += to_string(temp->data);
        temp = temp->next;
    }

    int i = 0, j = s.size() - 1;

    while (i < j) {
        if (s[i] != s[j]) return false;
        i++;
        j--;
    }
    return true;
}
```

## Reorder List (LC 143)
@difficulty: medium
@tags: linked-list
@frequency: medium

**Problem:** Reorder L0 → L1 → … → Ln into L0 → Ln → L1 → Ln−1 → …

**Idea:** Find the middle, reverse the second half, then merge the two halves alternately.

**Complexity:** O(n) time, O(1) space.

**My code** (`linkedList/reOrderList.cpp`)

```cpp
// You are given the head of a singly linked-list. The list can be represented as:

// L0 → L1 → … → Ln - 1 → Ln
// Reorder the list to be on the following form:

// L0 → Ln → L1 → Ln - 1 → L2 → Ln - 2 → …
// You may not modify the values in the list's nodes. Only nodes themselves may be changed.

// Input: head = [1,2,3,4]
// Output: [1,4,2,3]


class Solution {
public:
    void reorderList(ListNode* head) {

        if (!head || !head->next)
            return;

        // Step 1 : Find middle
        ListNode* slow = head;
        ListNode* fast = head;

        while (fast->next && fast->next->next) {
            slow = slow->next;
            fast = fast->next->next;
        }

        // Step 2 : Split and reverse second half
        ListNode* second = slow->next;
        slow->next = nullptr;

        ListNode* prev = nullptr;

        while (second) {
            ListNode* next = second->next;
            second->next = prev;
            prev = second;
            second = next;
        }

        // Step 3 : Merge
        ListNode* first = head;
        second = prev;

        while (second) {

            ListNode* temp1 = first->next;
            ListNode* temp2 = second->next;

            first->next = second;
            second->next = temp1;

            first = temp1;
            second = temp2;
        }
    }
};

//2nd approach by converting to vector and then reordering
```

## Intersection of Two Linked Lists (LC 160)
@difficulty: easy
@tags: linked-list, two-pointers
@frequency: medium

**Problem:** Return the node where two linked lists intersect, or NULL.

**Idea:** Two pointers; when one reaches the end, restart it at the other list's head. Both travel m + n steps and meet at the intersection.

**Complexity:** O(m + n) time, O(1) space.

**My code** (`linkedList/intersectionOfTwoLinkedlist.cpp`)

```cpp
// Function to find the intersection node of two singly linked lists
Node* Intersection(Node* headA, Node* headB) {
    // Step 1: Initialize two pointers for each list
    Node* a = headA;
    Node* b = headB;

    // Step 2: Traverse both lists
    // The idea: move each pointer through its list, and when it reaches the end,
    // redirect it to the head of the other list.
    // If the lists intersect, the pointers will meet at the intersection node.
    // If not, both will eventually become NULL at the same time.
    while (a != b) {
        // Move pointer 'a'
        if (a == NULL) {
            // If 'a' reached the end of list A, redirect it to the head of list B
            a = headB;
        } else {
            // Otherwise, just move to the next node
            a = a->next;
        }

        // Move pointer 'b'
        if (b == NULL) {
            // If 'b' reached the end of list B, redirect it to the head of list A
            b = headA;  
        } else {
            // Otherwise, just move to the next node
            b = b->next;
        }

    }

    // Step 3: Either both are NULL (no intersection) or both point to the intersection node
    return a;
}
```

## Add Two Numbers (LC 2)
@difficulty: medium
@tags: linked-list, math
@frequency: high
@important: true

**Problem:** Two numbers are stored as reversed linked lists of digits; return their sum as a list.

**Idea:** Walk both lists together, adding digits and a carry; keep going while either list or the carry remains.

**Complexity:** O(max(m, n)) time, O(1) extra space.

**My code** (`linkedList/add2LL.cpp`)

```cpp
// L1: 2 -> 4 -> 3
// L2: 5 -> 6 -> 4

// Represents:
// 342 + 465 = 807

// Answer:
// 7 -> 0 -> 8


Node* addLL(Node* l1,Node* l2){
    Node* dummy=new Node(0);
    Node* curr=dummy;
    int carry=0;
    while(l1!=NULL || l2!=NULL || carry){
        int sum=carry;
        if(l1!=NULL){
            sum+=l1->data;
            l1=l1->next;
        }
        if(l2!=NULL){
            sum+=l2->data;
            l2=l2->next;
        }
        carry=sum/10;
        curr->next=new Node(sum%10);
        curr=curr->next;
    }
    return dummy->next;
}
```

## Copy List with Random Pointer (LC 138)
@difficulty: medium
@tags: linked-list, hashing
@frequency: medium

**Problem:** Deep-copy a list where each node also has a `random` pointer.

**Idea:** Map original → copy, then set next and random through the map. The O(1)-space trick interleaves copies between the originals.

**Complexity:** O(n) time; O(n) space with a map, O(1) with interleaving.

**My code** (`linkedList/copyListRandomPointer.cpp`)

```cpp
// You are given the head of a linked list where each node has:

// next → points to the next node.
// random → points to any node in the list or NULL.

// Create a deep copy of the linked list and return the head of the copied list.

// A deep copy means:

// Every node in the new list is a new node.
// Both next and random pointers should point only to nodes in the copied list, not the original list.

// Input

// head = [[7,null],[13,0],[11,4],[10,2],[1,0]]

// Explanation of Input

// 7.random = NULL
// 13.random = 7 (index 0)
// 11.random = 1 (index 4)
// 10.random = 11 (index 2)
// 1.random = 7 (index 0)

// Output

// [[7,null],[13,0],[11,4],[10,2],[1,0]]

// Output Explanation

// The output has the same values and the same next and random connections as the original list, but all nodes are 
// newly created. No copied node points to any original node.



class Solution {
public:
    Node* copyRandomList(Node* head) {

        // Empty list
        if (!head)
            return nullptr;

        // Maps original node -> copied node
        unordered_map<Node*, Node*> mp;

        Node* curr = head;

        // First pass: Create all copied nodes
        while (curr) {
            mp[curr] = new Node(curr->val);
            curr = curr->next;
        }

        curr = head;

        // Second pass: Set next and random pointers
        while (curr) {

            // Connect next pointer
            if (curr->next)
                mp[curr]->next = mp[curr->next];
            else
                mp[curr]->next = nullptr;

            // Connect random pointer
            if (curr->random)
                mp[curr]->random = mp[curr->random];
            else
                mp[curr]->random = nullptr;

            curr = curr->next;
        }

        // Return head of copied list
        return mp[head];
    }
};

//optimal approach

class Solution {
public:
    Node* copyRandomList(Node* head) {

        if (!head)
            return nullptr;

        Node* curr = head;

        // Pass 1: Create copy nodes and insert them
        // Original: A -> B -> C
        // Becomes : A -> A' -> B -> B' -> C -> C'
        while (curr) {
            Node* copy = new Node(curr->val);

            copy->next = curr->next;
            curr->next = copy;

            curr = copy->next;
        }

        curr = head;

        // Pass 2: Set random pointers for copied nodes
        while (curr) {

            if (curr->random)
                curr->next->random = curr->random->next;

            curr = curr->next->next;
        }

        curr = head;
        Node* copyHead = head->next;

        // Pass 3: Separate the original and copied lists
        while (curr) {

            Node* copy = curr->next;

            curr->next = copy->next;

            if (copy->next)
                copy->next = copy->next->next;

            curr = curr->next;
        }

        return copyHead;
    }
};
```

## Reverse Nodes in k-Group (LC 25)
@difficulty: hard
@tags: linked-list
@frequency: medium

**Problem:** Reverse the list k nodes at a time; leave a final group of fewer than k nodes as it is.

**Idea:** Check k nodes exist, reverse them, connect the previous group's tail to the new head, and continue from the old head.

**Complexity:** O(n) time, O(1) space iteratively (O(n / k) recursion otherwise).

**My code** (`linkedList/reverseNodeinKGroup.cpp`)

```cpp
// Given the head of a linked list, reverse the nodes of the list k at a time, and return the modified list.
// k is a positive integer and is less than or equal to the length of the linked list. If the number of nodes 
//is not a multiple of k then left-out nodes, in the end, should remain as it is.
// You may not alter the values in the list's nodes, only nodes themselves may be changed.
// Input: head = [1,2,3,4,5], k = 2
// Output: [2,1,4,3,5]

// Input: head = [1,2,3,4,5], k = 3
// Output: [3,2,1,4,5]

Node* reverseKGroup(Node* head, int k) {
    // Base case: if the list is empty, return NULL
    if (head == NULL) {
        return NULL;
    }

    Node* prev = NULL;       // Pointer to the previous node
    Node* curr = head;       // Pointer to the current node (corrected from your version)
    Node* next = NULL;       // Pointer to store the next node
    int count = 0;

    // First, count the number of nodes in the group to ensure we have at least k nodes to reverse
    Node* temp = head;
    int nodeCount = 0;
    while (temp != NULL && nodeCount < k) {
        temp = temp->next;
        nodeCount++;
    }

    // If we have fewer than k nodes, we return the head as is (no reversal
    if (nodeCount < k) {
        return head;
    }

    // Reverse k nodes
    while (count < k && curr != NULL) {
        next = curr->next;    // Store next node
        curr->next = prev;    // Reverse the link
        prev = curr;          // Move prev forward
        curr = next;          // Move curr forward
        count++;
    }

    // At this point, 'prev' is the new head of the reversed group
    // 'curr' points to the (k+1)-th node, or NULL if we've reached the end

    // Recurse for the rest of the list and connect with the last node of this group
    if (next != NULL) {
        head->next = reverseKGroup(next, k);
    }

    return prev; // New head of the reversed group
}


//2nd approach
//convert to vector and then reverse in groups of k and then convert back to linked list


// Input: head = [1,2,3,4,5], k = 2
// Output: [2,1,4,3,5]

// Input: head = [1,2,3,4,5], k = 3
// Output: [3,2,1,4,5]

class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {

        if (!head || k == 1)
            return head;

        vector<ListNode*> nodes;

        ListNode* curr = head;

        while (curr) {
            nodes.push_back(curr);
            curr = curr->next;
        }

        // Reverse every complete group
        for (int i = 0; i + k <= nodes.size(); i += k) {
            reverse(nodes.begin() + i, nodes.begin() + i + k);
        }

        // Reconnect
        for (int i = 0; i < nodes.size() - 1; i++) {
            nodes[i]->next = nodes[i + 1];
        }

        nodes.back()->next = nullptr;

        return nodes[0];
    }
};


class Solution {
public:
    ListNode* reverseKGroup(ListNode* head, int k) {

        // If the linked list is empty, there is nothing to reverse.
        // Also, if k = 1, reversing one node at a time does not change the list.
        // So in both cases, simply return the original head.
        if (!head || k == 1)
            return head;

        // Create a vector to store pointers to every node of the linked list.
        // We are NOT storing the values.
        // We are storing the actual node addresses so that later we can
        // rearrange their order easily.
        vector<ListNode*> nodes;

        // Start traversing from the head.
        ListNode* curr = head;

        // Traverse the complete linked list.
        while (curr) {

            // Store the address of the current node inside the vector.
            // Example:
            // Linked List : 1 -> 2 -> 3 -> 4
            //
            // Vector after traversal:
            // nodes[0] -> Node(1)
            // nodes[1] -> Node(2)
            // nodes[2] -> Node(3)
            // nodes[3] -> Node(4)
            //
            // We are only storing pointers, not creating new nodes.
            nodes.push_back(curr);

            // Move to the next node in the linked list.
            curr = curr->next;
        }

        // Now every node pointer is stored inside the vector.
        // Our task is to reverse only COMPLETE groups of size k.
        //
        // Example:
        // k = 3
        // Vector:
        // [1,2,3,4,5,6,7]
        //
        // Reverse first 3 -> [3,2,1,4,5,6,7]
        // Reverse next 3  -> [3,2,1,6,5,4,7]
        // Last node remains unchanged because it is not a complete group.

        // i represents the starting index of every group.
        // It jumps by k after processing one group.
        for (int i = 0; i + k <= nodes.size(); i += k) {

            // reverse() is an STL function.
            //
            // nodes.begin() + i
            // -> starting iterator of current group.
            //
            // nodes.begin() + i + k
            // -> one position AFTER the last element of the group.
            //
            // reverse() reverses elements in the range
            // [start, end)
            //
            // Example:
            // Vector:
            // [1,2,3,4,5,6]
            //
            // i = 0, k = 3
            // reverse(first 3)
            // becomes
            // [3,2,1,4,5,6]
            //
            // i = 3
            // reverse(last 3)
            // becomes
            // [3,2,1,6,5,4]
            reverse(nodes.begin() + i, nodes.begin() + i + k);
        }

        // At this point, only the order inside the vector has changed.
        //
        // Example:
        // Original Linked List:
        // 1 -> 2 -> 3 -> 4 -> 5
        //
        // Vector after reversing:
        // [2,1,4,3,5]
        //
        // But the actual linked list connections are STILL:
        // 1->2->3->4->5
        //
        // So now we reconnect every node according to the vector order.

        for (int i = 0; i < nodes.size() - 1; i++) {

            // Make the current node point to the next node
            // according to the new vector order.
            //
            // Example:
            // Vector:
            // [2,1,4,3,5]
            //
            // 2->next = 1
            // 1->next = 4
            // 4->next = 3
            // 3->next = 5
            nodes[i]->next = nodes[i + 1];
        }

        // The last node should point to NULL.
        //
        // Why?
        //
        // Originally it might still point to some old node,
        // which would create an incorrect linked list.
        //
        // Example:
        // Last node = 5
        //
        // 5->next should become NULL.
        nodes.back()->next = nullptr;

        // After reversal, the first element of the vector
        // becomes the new head of the linked list.
        //
        // Example:
        // Vector:
        // [2,1,4,3,5]
        //
        // New head = node 2.
        return nodes[0];
    }
};
```

## Sort List (LC 148)
@difficulty: medium
@tags: linked-list, sorting
@frequency: medium

**Problem:** Sort a linked list in O(n log n).

**Idea:** Merge sort: split at the middle with slow/fast pointers, sort both halves, merge.

**Complexity:** O(n log n) time, O(log n) recursion stack. Copying to an array and sorting uses O(n) space.

**My code** (`linkedList/sortList.cpp`)

```cpp
//O(n log n) — Convert to array, sort, 
//rebuild(not accepted in interviews beacuse of Extra space: O(n))

class Solution {
public:
    ListNode* sortList(ListNode* head) {
        if (!head) return nullptr;

        vector<int> vals;

        ListNode* p = head;

        while (p) {
            vals.push_back(p->val);
            p = p->next;
        }

        sort(vals.begin(), vals.end());

        p = head;
        int i = 0;

        while (p) {
            p->val = vals[i];
            i++;
            p = p->next;
        }

        return head;
    }
};
//2nd approach

class Solution {
public:
    ListNode* getMid(ListNode* head) {
        ListNode* slow = head;
        ListNode* fast = head->next;

        while (fast && fast->next) {
            slow = slow->next;
            fast = fast->next->next;
        }

        return slow;
    }

    ListNode* mergeLists(ListNode* a, ListNode* b) {
        ListNode dummy;
        ListNode* tail = &dummy;

        while (a && b) {
            if (a->val < b->val) {
                tail->next = a;
                a = a->next;
            } else {
                tail->next = b;
                b = b->next;
            }
            tail = tail->next;
        }

        tail->next = a ? a : b;
        return dummy.next;
    }

    ListNode* sortList(ListNode* head) {
        if (!head || !head->next) return head;

        ListNode* mid = getMid(head);
        ListNode* right = mid->next;
        mid->next = nullptr;

        ListNode* leftSorted = sortList(head);
        ListNode* rightSorted = sortList(right);

        return mergeLists(leftSorted, rightSorted);
    }
};
```

## LRU Cache (LC 146)
@difficulty: medium
@tags: linked-list, hashing, design
@frequency: high
@important: true

**Problem:** Design a cache with `get` and `put` in O(1) that evicts the least recently used key when full.

**Idea:** Doubly linked list ordered by recent use plus a hash map from key to list node. On access, move the node to the front; evict from the back.

**Complexity:** O(1) for get and put, O(capacity) space.

> **Note on my code:** Your file only has the class declaration (no `get`/`put` bodies). A full implementation:

```cpp
class LRUCache {
    int cap;
    list<pair<int, int>> cache;   // front = most recently used
    unordered_map<int, list<pair<int, int>>::iterator> pos;

public:
    LRUCache(int capacity) : cap(capacity) {}

    int get(int key) {
        auto it = pos.find(key);
        if (it == pos.end()) return -1;
        cache.splice(cache.begin(), cache, it->second); // move to front
        return it->second->second;
    }

    void put(int key, int value) {
        auto it = pos.find(key);
        if (it != pos.end()) {
            it->second->second = value;
            cache.splice(cache.begin(), cache, it->second);
            return;
        }
        if ((int)cache.size() == cap) {          // evict least recently used
            pos.erase(cache.back().first);
            cache.pop_back();
        }
        cache.push_front({key, value});
        pos[key] = cache.begin();
    }
};
```

**My code** (`linkedList/LruCache.cpp`)

```cpp
//1st approach
class LRUCache {
public:
    LRUCache(int capacity) : capacity(capacity) {}
    int get(int key);
    void put(int key, int value);
private:
    int capacity;
    list<pair<int, int>> cache;
    unordered_map<int, list<pair<int, int>>::iterator> map;
};
```

# Stacks & Queues

## Stack basics: push, pop, top, isEmpty
@difficulty: easy
@tags: stack
@frequency: medium

**Problem:** Implement basic stack operations.

**Idea:** LIFO: the last element pushed is the first popped. STL `stack` gives push/pop/top/empty.

**Complexity:** All operations O(1).

**My code** (`stacksQueues/stack.cpp`)

```cpp
#include <bits/stdc++.h>
using namespace std;

stack<int> st;   // STL stack

void push(int x) {
    st.push(x);
}

void pop() {
    if (!st.empty())
        st.pop();
    else
        cout << "Stack empty\n";
}

int peek() {
    if (!st.empty())
        return st.top();
    return -1;
}

int size() {
    return st.size();
}

bool empty() {
    return st.empty();
}

int main() {

    push(10);
    push(20);
    push(30);

    cout << "Top: " << peek() << endl;

    pop();

    cout << "Top: " << peek() << endl;

    cout << "Size: " << size() << endl;

    if (empty())
        cout << "Empty\n";
    else
        cout << "Not Empty\n";

    return 0;
}

//2nd approach
#include <bits/stdc++.h>
using namespace std;

stack<int> st;   // STL stack

void push(int x) {
    st.push(x);
}

void pop() {
    if (!st.empty())
        st.pop();
    else
        cout << "Stack empty\n";
}

int peek() {
    if (!st.empty())
        return st.top();
    return -1;
}

int size() {
    return st.size();
}

bool empty() {
    return st.empty();
}

int main() {

    push(10);
    push(20);
    push(30);

    cout << "Top: " << peek() << endl;

    pop();

    cout << "Top: " << peek() << endl;

    cout << "Size: " << size() << endl;

    if (empty())
        cout << "Empty\n";
    else
        cout << "Not Empty\n";

    return 0;
}
```

## Min Stack (LC 155)
@difficulty: medium
@tags: stack, design
@frequency: high
@important: true

**Problem:** Design a stack that returns the minimum element in O(1).

**Idea:** Keep a second stack of minimums: push onto it when the value ≤ current min, pop from it when the popped value equals the min.

**Complexity:** All operations O(1), O(n) extra space.

**My code** (`stacksQueues/minStack.cpp`)

```cpp
#include <stack>     // for std::stack
using namespace std;

// Stack that supports O(1) getMin() operation
class minStack {
    stack<int> st;     // main stack (stores all elements)
    stack<int> minst;  // helper stack (stores minimums only)

public:
    // Function to push (insert) an element into the stack
    void push(int val) {
        // Push the value into main stack (always)
        st.push(val);

        // If minst is empty OR current value <= current minimum,
        // push it into minst as well.
        // This keeps track of minimum elements in correct order.
        if (minst.empty() || val <= minst.top()) {
            minst.push(val);
        }
        // Example:
        // push(5): st = [5], minst = [5]
        // push(3): st = [5,3], minst = [5,3]
        // push(7): st = [5,3,7], minst = [5,3]
    }

    // Function to remove (pop) the top element from the stack
    void pop() {
        // Before removing, check if the stack is empty
        if (st.empty()) {
            throw runtime_error("Stack is empty — cannot pop!");
        }

        // If the element being removed is also the current minimum,
        // then pop it from minst as well.
        if (st.top() == minst.top()) {
            minst.pop();
        }

        // Remove the top element from main stack
        st.pop();
    }

    // Function to get (peek) the top element without removing it
    int top() {
        if (st.empty()) {
            throw runtime_error("Stack is empty — no top element!");
        }
        return st.top();
    }

    // Function to get the minimum element in the stack
    int getMin() {
        if (minst.empty()) {
            throw runtime_error("Stack is empty — no minimum!");
        }
        // The top of minst always holds the current minimum
        return minst.top();
    }

    // Function to check if stack is empty
    bool empty() {
        return st.empty();
    }
};
```

## Implement Queue using Stacks (LC 232)
@difficulty: easy
@tags: stack, queue, design
@frequency: high
@important: true

**Problem:** Implement a FIFO queue with two stacks.

**Idea:** Push into an input stack; when popping, if the output stack is empty, move everything from input to output first.

**Complexity:** Amortized O(1) per operation.

**My code** (`stacksQueues/queueUsingStack.cpp`)

```cpp
#include <stack>      // include stack library
using namespace std;

class myQueue {
    // Two stacks used internally to simulate queue behavior
    stack<int> s1, s2;

public:

    // Function to insert (enqueue) an element into the queue
    void push(int x) {
        // STEP 1: Move all elements from s1 → s2
        // Purpose: to make space so that the new element can be placed
        // at the "bottom" of s1 (rear of the queue)
        while (!s1.empty()) {            // while s1 has elements
            s2.push(s1.top());           // move top of s1 into s2
            s1.pop();                    // remove that element from s1
        }

        // STEP 2: Push the new element into s1
        // Since s1 is now empty, this new element will be at the bottom
        // — which means it will be the "last" in queue order.
        s1.push(x);

        // STEP 3: Move everything back from s2 → s1
        // This step restores the correct order of the queue
        // so that the oldest element (front of queue) stays on top of s1.
        while (!s2.empty()) {            // while s2 has elements
            s1.push(s2.top());           // move top of s2 back into s1
            s2.pop();                    // remove that element from s2
        }
    }

    // Function to remove (dequeue) the front element from the queue
    int pop() {
        // Check if the queue is empty first
        if (s1.empty()) {
            throw runtime_error("Queue is empty — cannot pop an element!");
        }

        // STEP 1: Get the top element from s1
        // (Top of s1 represents the front of the queue)
        int val = s1.top();

        // STEP 2: Remove it (since pop in queue means remove front)
        s1.pop();

        // STEP 3: Return the removed value
        return val;
    }

    // Function to return (peek) the front element without removing it
    int peek() {
        // Check if queue is empty
        if (s1.empty()) {
            throw runtime_error("Queue is empty — nothing to peek!");
        }

        // Return the top element of s1 (which is the front of queue)
        return s1.top();
    }

    // Function to check whether the queue is empty
    bool empty() {
        // Returns true if s1 has no elements
        return s1.empty();
    }
};



//pop-costly interview preferred
#include <stack>   // required for using std::stack
using namespace std;

// Queue implementation using two stacks (pop-costly method)
class myQueue {
    stack<int> s1, s2;   // s1 is the main stack where elements are pushed
                         // s2 is used temporarily when popping/peeking

public:
    // Function to insert (enqueue) an element into the queue
    void push(int x) {
        // In the pop-costly method, we simply push into s1.
        // No extra work is done here.
        s1.push(x);   // O(1) operation
    }

    // Function to remove (dequeue) the front element from the queue
    int pop() {
        // STEP 1: If both stacks are empty → queue is empty
        if (s1.empty() && s2.empty()) {
            throw runtime_error("Queue is empty — cannot pop!");
        }

        // STEP 2: If s2 is empty, move all elements from s1 → s2
        // This reverses their order so that the oldest (front of queue)
        // ends up on top of s2.
        if (s2.empty()) {
            while (!s1.empty()) {
                s2.push(s1.top());  // move element from s1 to s2
                s1.pop();           // remove from s1
            }
        }

        // STEP 3: Now s2.top() is the front of the queue.
        int val = s2.top();   // store the value to return
        s2.pop();             // remove it (dequeue operation)

        // STEP 4: Return the front value that was removed.
        return val;
    }

    // Function to return the front element without removing it
    int peek() {
        // STEP 1: If both stacks are empty, queue is empty
        if (s1.empty() && s2.empty()) {
            throw runtime_error("Queue is empty — nothing to peek!");
        }

        // STEP 2: If s2 is empty, move elements from s1 → s2
        // (same logic as in pop)
        if (s2.empty()) {
            while (!s1.empty()) {
                s2.push(s1.top());
                s1.pop();
            }
        }

        // STEP 3: Now top of s2 is the front element of the queue.
        return s2.top();
    }

    // Function to check whether the queue is empty
    bool empty() {
        // The queue is empty only when both stacks are empty
        return s1.empty() && s2.empty();
    }
};
```

## Implement Stack using Queues (LC 225)
@difficulty: easy
@tags: stack, queue, design
@frequency: medium

**Problem:** Implement a LIFO stack with queues.

**Idea:** Push-costly: push into q2, move all of q1 behind it, swap q1 and q2 (one queue rotated n − 1 times also works).

**Complexity:** push O(n), pop/top O(1).

**My code** (`stacksQueues/stackUsingQueue.cpp`)

```cpp
#include <queue>    // required for using std::queue
using namespace std;

// Stack implementation using two queues (push-costly version)
class MyStack {
    queue<int> q1, q2;   // q1 will always hold the current stack elements
                         // q2 is a helper queue used during push()

public:
    // Function to push (insert) an element into the stack
    void push(int x) {
        // STEP 1: Push the new element into q2 first.
        // We do this because we want the new element to appear
        // at the *front* of the final queue (to simulate stack top).
        q2.push(x);

        // STEP 2: Move all existing elements from q1 → q2
        // This ensures that the newly added element stays in front,
        // and older elements are placed behind it — preserving LIFO order.
        while (!q1.empty()) {
            q2.push(q1.front());  // take front of q1 and push into q2
            q1.pop();             // remove that element from q1
        }

        // STEP 3: Swap the names of q1 and q2
        // Now q1 becomes the main queue containing the stack elements
        // in correct order (newest at front).
        swap(q1, q2);  // q2 becomes empty, ready for next use
    }

    // Function to remove (pop) the top element from the stack
    int pop() {
        // STEP 1: If q1 is empty → stack is empty
        if (q1.empty()) {
            throw runtime_error("Stack is empty — cannot pop!");
        }

        // STEP 2: The front of q1 is the top of the stack
        int val = q1.front();  // store the top value
        q1.pop();              // remove it (LIFO behavior)
        return val;            // return the popped value
    }

    // Function to get (peek) the top element without removing it
    int top() {
        // If stack is empty → error
        if (q1.empty()) {
            throw runtime_error("Stack is empty — no top element!");
        }

        // The front of q1 always represents the stack's top
        return q1.front();
    }

    // Function to check if the stack is empty
    bool isEmpty() {
        return q1.empty();
    }
};
```

## Daily Temperatures (LC 739)
@difficulty: medium
@tags: stack, monotonic-stack
@frequency: high
@important: true

**Problem:** For each day, how many days until a warmer temperature?

**Idea:** Monotonic stack of indices with decreasing temperatures; a warmer day pops and answers every colder index.

**Complexity:** O(n) time, O(n) space.

**My code** (`stacksQueues/dailyTemerature.cpp`)

```cpp
#include <vector>
#include <stack>
using namespace std;

// Function that, for each temperature, returns how many days until a warmer temperature
vector<int> Temp(vector<int> &temp) {
    int n = temp.size();          // number of elements in input
    vector<int> ans(n, 0);        // output vector initialized with 0s (n elements)
    stack<int> st;                // stack to store indices of temperatures

    // Traverse all temperatures
    for (int i = 0; i < n; i++) {

        // While the stack is not empty AND
        // current temperature > temperature at index on top of the stack
        // it means we found a *warmer* temperature for that earlier day
        while (!st.empty() && temp[i] > temp[st.top()]) {

            int prevIdx = st.top();   // get index of that previous day
            st.pop();                 // remove it from stack because we found its answer

            // difference between indices gives number of days waited
            ans[prevIdx] = i - prevIdx;
        }

        // push current day's index into the stack
        // (we haven't yet found a warmer day for it)
        st.push(i);
    }

    // return result vector
    return ans;
}
```

## Next Greater Element I (LC 496)
@difficulty: easy
@tags: stack, monotonic-stack, hashing
@frequency: high
@important: true

**Problem:** For each element of nums1, find its next greater element in nums2.

**Idea:** Monotonic stack over nums2 fills a map value → next greater; then look up each nums1 value.

**Complexity:** O(n + m) time, O(n) space.

**My code** (`stacksQueues/nextGreaterElement1.cpp`)

```cpp
vector<int> nextGreaterElement(vector<int>& nums1, vector<int>& nums2) {

    // This map will store:
    // key   -> number from nums2
    // value -> its next greater element (or -1 if none exists)
    unordered_map<int,int> nextGreater;

    // Monotonic stack (will store elements in decreasing order)
    // The TOP of the stack will always be the "next greater candidate"
    stack<int> st;

    // We traverse nums2 from RIGHT to LEFT
    // Because "next greater" means: look to the RIGHT side of a number
    for (int i = nums2.size() - 1; i >= 0; i--) {

        int num = nums2[i];   // current number we are processing

        // Remove (pop) all elements that are
        // smaller than OR equal to current number
        //
        // Why?
        // Because they can NEVER be "next greater"
        // for this number or for any number to its left.
        while (!st.empty() && st.top() <= num) {
            st.pop();
        }

        // Now, if stack is empty -> nothing greater on the right
        if (st.empty()) {
            nextGreater[num] = -1;
        }
        else {
            // Top of stack is the first greater element to the right
            nextGreater[num] = st.top();
        }

        // Push current number into stack
        // It may become the "next greater" for elements to its left
        st.push(num);
    }

    // Result vector (for nums1 order)
    vector<int> res;

    // For every number in nums1, just fetch the precomputed answer
    // from our map
    for (int num : nums1) {
        res.push_back(nextGreater[num]);
    }

    // Return final output
    return res;
}
```

## Next Greater Element II, circular (LC 503)
@difficulty: medium
@tags: stack, monotonic-stack
@frequency: medium

**Problem:** Next greater element for each index of a circular array.

**Idea:** Loop i from 0 to 2n − 1 using i % n, with a monotonic stack of indices.

**Complexity:** O(n) time, O(n) space.

**My code** (`stacksQueues/nextGreaterElement2.cpp`)

```cpp
vector<int> nextGreater(vector<int> &nums) {

    int n = nums.size();

    // This will store the answer
    // res[i] = next greater element of nums[i]
    // Initialize all with -1 (default answer if no greater element exists)
    vector<int> res(n, -1);

    // Monotonic stack (will store INDEXES, not values)
    stack<int> st;

    // We iterate from (2*n - 1) → 0
    // because the array is CIRCULAR
    // We simulate 2 passes over the array
    for (int i = 2 * n - 1; i >= 0; i--) {

        // Map i back into 0…n-1 (circular behavior)
        int idx = i % n;

        // While stack is NOT empty AND
        // current element is GREATER than the element at stack top
        //
        // Pop because the stack’s top cannot be "next greater"
        // for any element to its left anymore
        while (!st.empty() && nums[st.top()] <= nums[idx]) {
            st.pop();
        }

        // During the FIRST PASS ONLY (i < n)
        // We should start assigning answers
        //
        // Before pushing current index,
        // whatever is on stack top is the next greater element
        if (i < n) {

            // If stack empty → no greater element
            if (!st.empty()) {
                res[idx] = nums[st.top()];
            }
        }

        // Push current index to stack
        // Because it may serve as "next greater" for future elements
        st.push(idx);
    }

    return res;
}
```

## Evaluate Reverse Polish Notation (LC 150)
@difficulty: medium
@tags: stack
@frequency: medium

**Problem:** Evaluate an expression in postfix notation.

**Idea:** Push numbers; on an operator pop b then a and push `a op b` (order matters for − and /).

**Complexity:** O(n) time, O(n) space.

**My code** (`stacksQueues/reversePolishNotation.cpp`)

```cpp
#include <vector>
#include <string>
#include <stack>
using namespace std;

// Function to evaluate the value of an expression in Reverse Polish Notation (RPN)
int evalRPN(vector<string>& tokens) {
    stack<int> st;  // Stack to store operands during evaluation

    // Iterate over all tokens in the input expression
    for (int i = 0; i < tokens.size(); i++) {
        string &token = tokens[i];  // Get a reference to the current token

        // Check if the current token is an operator
        if (token == "+" || token == "-" || token == "*" || token == "/") {
            // Pop the top two operands from the stack
            int b = st.top();  // Operand 2
            st.pop();
            int a = st.top();  // Operand 1
            st.pop();

            // Apply the operation based on the current token
            if (token == "+")
                st.push(a + b);  // Push the result of addition
            else if (token == "-")
                st.push(a - b);  // Push the result of subtraction
            else if (token == "*")
                st.push(a * b);  // Push the result of multiplication
            else if (token == "/")
                st.push(a / b);  // Push the result of division (integer division)
        } else {
            // If token is not an operator, it must be a number (operand)
            st.push(stoi(token));  // Convert string to integer and push onto the stack
        }
    }

    // After evaluating all tokens, the final result is on top of the stack
    return st.top();  // Return the result
}
```

## Reverse a string using a stack
@difficulty: easy
@tags: stack, strings
@frequency: low

**Problem:** Reverse a string using a stack.

**Idea:** Push every character, then pop them all into the result. (Two-pointer swapping does it in O(1) space.)

**Complexity:** O(n) time, O(n) space.

**My code** (`stacksQueues/reverseString.cpp`)

```cpp
#include <iostream>
#include <stack>
using namespace std;

string rev(string s) {
    stack<char> st;

    // push all characters
    for (char c : s) {
        st.push(c);
    }

    // pop and build string
    string r = "";
    while (!st.empty()) {
        r += st.top();
        st.pop();
    }

    return r;
}

int main() {
    string s = "hello";

    cout << rev(s);
}

//2nd

#include <iostream>
#include <string>
using namespace std;

void rev(string &s) {
    int i = 0;
    int j = s.size() - 1;

    while (i < j) {
        swap(s[i], s[j]);
        i++;
        j--;
    }
}

int main() {
    string s = "hello";

    rev(s);

    cout << s;
}
//3rd

#include <iostream>
using namespace std;

string rev(string s) {
    string r = "";

    for (int i = s.size() - 1; i >= 0; i--) {
        r += s[i];
    }

    return r;
}

int main() {
    string s = "hello";

    cout << rev(s);
}
```

## Design Circular Queue (LC 622)
@difficulty: medium
@tags: queue, design
@frequency: medium

**Problem:** Design a fixed-size circular queue.

**Idea:** Array plus `front` and a count (or rear); move indices with `(i + 1) % k`.

**Complexity:** All operations O(1).

**My code** (`stacksQueues/circularQueue.cpp`)

```cpp
class MyCircularQueue {

private:

    vector<int> data;   // underlying array to store elements
    int front;          // index of FIRST element in queue
    int rear;           // index of LAST element in queue
    int count;          // total number of elements currently present
    int capacity;       // maximum size of queue

public:

    // Constructor — create queue of size k
    MyCircularQueue(int k) {

        data.resize(k);     // allocate memory for k items
        capacity = k;       // store capacity

        front = 0;          // front starts at 0
        rear  = -1;         // rear is -1 (queue is empty)
        count = 0;          // no elements yet
    }

    // Insert value at REAR
    bool enQueue(int value) {

        // If queue is already full → cannot insert
        if (isFull()) return false;

        // Move rear forward circularly
        rear = (rear + 1) % capacity;

        // Place value at rear position
        data[rear] = value;

        // Increase element count
        count++;

        return true;
    }

    // Delete value from FRONT
    bool deQueue() {

        // If queue empty → nothing to delete
        if (isEmpty()) return false;

        // Move front forward circularly
        front = (front + 1) % capacity;

        // One element removed
        count--;

        return true;
    }

    // Get FRONT element (without removing)
    int Front() {

        // If empty → no element
        if (isEmpty()) return -1;

        // front always points to current front element
        return data[front];
    }

    // Get REAR element (without removing)
    int Rear() {

        if (isEmpty()) return -1;

        return data[rear];
    }

    // Check if queue has no elements
    bool isEmpty() {
        return count == 0;
    }

    // Check if queue is full
    bool isFull() {
        return count == capacity;
    }
};
```

# Trees

## Preorder, inorder and postorder traversal
@difficulty: easy
@tags: trees
@frequency: high
@important: true

**Problem:** Traverse a binary tree in pre-, in- and post-order.

**Idea:** Preorder: root, left, right. Inorder: left, root, right (sorted order for a BST). Postorder: left, right, root.

**Complexity:** O(n) time, O(h) recursion stack.

**My code** (`Trees/preOrderInOrderPostOrder.cpp`)

```cpp
class Solution {
public:
    vector<int> result;   // stores preorder traversal result

    void preorder(TreeNode* root) {

        // BASE CASE:
        // If the current node is NULL, nothing to process
        if (root == NULL)
            return;

        // STEP 1: Visit the ROOT node
        result.push_back(root->val);

        // STEP 2: Traverse LEFT subtree
        preorder(root->left);

        // STEP 3: Traverse RIGHT subtree
        preorder(root->right);
    }

    vector<int> preorderTraversal(TreeNode* root) {
        preorder(root);      // start recursion from root
        return result;       // return final traversal
    }
};



class Solution {
public:
    vector<int> result;   // stores inorder traversal result

    void inorder(TreeNode* root) {

        // BASE CASE:
        if (root == NULL)
            return;

        // STEP 1: Traverse LEFT subtree
        inorder(root->left);

        // STEP 2: Visit the ROOT node
        result.push_back(root->val);

        // STEP 3: Traverse RIGHT subtree
        inorder(root->right);
    }

    vector<int> inorderTraversal(TreeNode* root) {
        inorder(root);       // start recursion
        return result;       // return inorder traversal
    }
};



class Solution {
public:
    vector<int> result;   // stores postorder traversal result

    void postorder(TreeNode* root) {

        // BASE CASE:
        if (root == NULL)
            return;

        // STEP 1: Traverse LEFT subtree
        postorder(root->left);

        // STEP 2: Traverse RIGHT subtree
        postorder(root->right);

        // STEP 3: Visit the ROOT node
        result.push_back(root->val);
    }

    vector<int> postorderTraversal(TreeNode* root) {
        postorder(root);     // start recursion
        return result;       // return postorder traversal
    }
};
```

## Binary Tree Level Order Traversal (LC 102)
@difficulty: medium
@tags: trees, bfs
@frequency: high
@important: true

**Problem:** Return node values level by level.

**Idea:** BFS with a queue; process `queue.size()` nodes per level (or DFS passing the depth).

**Complexity:** O(n) time, O(n) space.

**My code** (`Trees/binaryTreeLevelOrderTraversal.cpp`)

```cpp
class Solution {
public:
    // This will store the final level order traversal result
    // ans[0] -> values at level 0 (root level)
    // ans[1] -> values at level 1
    // ans[2] -> values at level 2 ... and so on
    vector<vector<int>> ans;

    // DFS function to traverse the tree
    // root  -> current node
    // level -> current depth / level of the node
    void dfs(TreeNode* root, int level) {

        // Base case:
        // If the current node is NULL, there is nothing to process
        if (root == NULL)
            return;

        // If we have reached a level that does not exist in 'ans'
        // it means this is the first node of this level
        // so we create a new empty vector for this level
        if (level == ans.size())
            ans.push_back({});

        // Add the current node's value to its corresponding level
        ans[level].push_back(root->val);

        // Recursively visit the left child
        // Increase level by 1 because we are going down one level
        dfs(root->left, level + 1);

        // Recursively visit the right child
        // Again increase level by 1
        dfs(root->right, level + 1);
    }

    // Main function called by LeetCode
    vector<vector<int>> levelOrder(TreeNode* root) {

        // Start DFS from the root node at level 0
        dfs(root, 0);

        // Return the final level order traversal
        return ans;
    }
};
```

## Binary Tree Zigzag Level Order Traversal (LC 103)
@difficulty: medium
@tags: trees, bfs
@frequency: medium

**Problem:** Level order traversal, alternating left-to-right and right-to-left.

**Idea:** Normal level order, reversing every other level (or filling each level array from the end).

**Complexity:** O(n) time, O(n) space.

**My code** (`Trees/binaryTreeZigZagTraversal.cpp`)

```cpp
//1st approach O(N)
class Solution {
public:
    // This will store the final zigzag result level by level
    // We use deque so that we can insert from both front and back efficiently
    vector<deque<int>> res;

    // DFS function
    // root  → current node
    // level → depth (or level) of current node in the tree
    void dfs(TreeNode* root, int level) {

        // Base case:
        // If the current node is NULL, there is nothing to process
        if (root == NULL) return;

        // If we are visiting this level for the first time
        // res.size() means how many levels are already created
        // If level == res.size(), this level does not exist yet
        if (level == res.size()) {
            // Create an empty deque for this new level
            res.push_back(deque<int>());
        }

        // Zigzag logic:
        // Even level (0, 2, 4, ...) → left to right
        if (level % 2 == 0) {
            // Insert value at the back of deque
            // Example: [1, 2, 3]
            res[level].push_back(root->val);
        } 
        // Odd level (1, 3, 5, ...) → right to left
        else {
            // Insert value at the front of deque
            // Example: inserting 3 into [4,5] → [3,4,5]
            res[level].push_front(root->val);
        }

        // Recursive call on left child
        // Move to next level (level + 1)
        dfs(root->left, level + 1);

        // Recursive call on right child
        // Move to next level (level + 1)
        dfs(root->right, level + 1);
    }

    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {

        // Start DFS from root at level 0
        dfs(root, 0);

        // Final answer required is vector<vector<int>>
        vector<vector<int>> ans;

        // Convert each deque into a vector
        for (auto &d : res) {
            // d.begin() to d.end() copies elements of deque into vector
            ans.push_back(vector<int>(d.begin(), d.end()));
        }

        // Return the zigzag level order traversal
        return ans;
    }
};




//2nd approach 


class Solution {
public:
    // This will store the final answer.
    // ans[level] will contain all node values at that level.
    vector<vector<int>> ans;

    // DFS function:
    // root  -> current node we are visiting
    // level -> depth (or level) of the current node in the tree
    void dfs(TreeNode* root, int level) {

        // BASE CASE:
        // If the current node is NULL, there is nothing to process.
        // So we return immediately.
        if (root == NULL)
            return;

        // If we are visiting this level for the first time,
        // then ans does not yet have a vector for this level.
        //
        // Example:
        // level = 2
        // ans.size() = 2
        // This means index 2 does not exist yet.
        if (level == ans.size())
            ans.push_back({});   // create an empty vector for this level

        // ZIGZAG LOGIC:
        //
        // If level is EVEN:
        //   insert values from LEFT to RIGHT
        //
        // If level is ODD:
        //   insert values from RIGHT to LEFT
        //
        // We use level % 2 to check even or odd.

        if (level % 2 == 0) {
            // Even level (0, 2, 4, ...)
            // Normal order: push value at the end
            ans[level].push_back(root->val);
        } else {
            // Odd level (1, 3, 5, ...)
            // Reverse order: insert value at the beginning
            ans[level].insert(ans[level].begin(), root->val);
        }

        // RECURSIVE CALLS:
        //
        // First go to the LEFT child
        // Increase level by 1 because we are going down one level
        dfs(root->left, level + 1);

        // Then go to the RIGHT child
        dfs(root->right, level + 1);
    }

    vector<vector<int>> zigzagLevelOrder(TreeNode* root) {

        // Start DFS traversal from the root node
        // Root is at level 0
        dfs(root, 0);

        // After DFS completes,
        // ans contains the zigzag level order traversal
        return ans;
    }
};
```

## Binary Tree Right Side View (LC 199)
@difficulty: medium
@tags: trees, bfs, dfs
@frequency: medium

**Problem:** Return the values visible from the right side.

**Idea:** Last node of each BFS level, or DFS visiting right first and recording the first node seen at each depth.

**Complexity:** O(n) time, O(h) to O(n) space.

**My code** (`Trees/binaryTreeRightSideView.cpp`)

```cpp
class Solution {
public:
    // This vector will store the final right side view
    // res[i] will store the value of the rightmost node at level i
    vector<int> res;

    // DFS helper function
    // root  -> current node
    // level -> current depth of the tree (root starts at level 0)
    void dfs(TreeNode* root, int level) {

        // Base case:
        // If the current node is NULL, there is nothing to process
        // So we simply return
        if (root == NULL)
            return;

        // IMPORTANT CONDITION:
        // If level == res.size(), it means:
        // - We are visiting this level for the FIRST time
        // - No node from this level has been added yet
        //
        // Since we traverse RIGHT first,
        // the first node we see at this level is the RIGHTMOST node
        if (level == res.size()) {
            res.push_back(root->val);   // store the rightmost node value
        }

        // Recursive call on the RIGHT child first
        // This ensures right side nodes are visited before left ones
        dfs(root->right, level + 1);

        // Recursive call on the LEFT child
        // Left nodes are visited later and usually ignored
        // because the level is already filled
        dfs(root->left, level + 1);
    }

    // Main function called by LeetCode
    vector<int> rightSideView(TreeNode* root) {

        // Start DFS traversal from the root
        // Initial level is 0 because root is at depth 0
        dfs(root, 0);

        // After DFS is complete, res contains the right side view
        return res;
    }
};
```

## Maximum Depth of Binary Tree (LC 104)
@difficulty: easy
@tags: trees, dfs
@frequency: high
@important: true

**Problem:** Return the height of a binary tree.

**Idea:** `1 + max(depth(left), depth(right))`, with NULL as 0.

**Complexity:** O(n) time, O(h) space.

**My code** (`Trees/maximumDepthOfBinaryTree.cpp`)

```cpp
class Solution {
public:
    int maxDepth(TreeNode* root) {
        if (root == NULL)
            return 0;

        int leftDepth = maxDepth(root->left);
        int rightDepth = maxDepth(root->right);

        return 1 + max(leftDepth, rightDepth);
    }
};
```

## Diameter of Binary Tree (LC 543)
@difficulty: easy
@tags: trees, dfs
@frequency: high
@important: true

**Problem:** Find the longest path (in edges) between any two nodes.

**Idea:** While computing heights, update `diameter = max(diameter, leftHeight + rightHeight)` at every node.

**Complexity:** O(n) time, O(h) space.

**My code** (`Trees/diameterOfBinaryTree.cpp`)

```cpp
class Solution {
public:
    int diameter = 0;

    int height(TreeNode* root) {
        // Base case: empty tree has height 0
        if (root == NULL)
            return 0;

        // Get height of left and right subtrees
        int leftHeight = height(root->left);
        int rightHeight = height(root->right);

        // Update diameter at current node
        diameter = max(diameter, leftHeight + rightHeight);

        // Return height of current node
        return 1 + max(leftHeight, rightHeight);
    }

    int diameterOfBinaryTree(TreeNode* root) {
        height(root);
        return diameter;
    }
};
```

## Balanced Binary Tree (LC 110)
@difficulty: easy
@tags: trees, dfs
@frequency: high
@important: true

**Problem:** Check whether every node's subtrees differ in height by at most 1.

**Idea:** Bottom-up: return the height, or −1 as soon as any subtree is unbalanced. Calling height() at every node is the O(n²) brute force.

**Complexity:** O(n) time, O(h) space.

**My code** (`Trees/balancedBinaryTree.cpp`)

```cpp
// 1st approach bruteforce O(n^2)

// Function to calculate the height of a binary tree
int height(TreeNode* root) {

    // BASE CASE:
    // If the current node is NULL, it means:
    // - Tree is empty OR
    // - We have gone past a leaf node
    // Height of an empty tree is 0
    if(root == NULL)
        return 0;

    // RECURSIVE CASE:
    // 1. Find height of left subtree
    // 2. Find height of right subtree
    // 3. Take the maximum of both
    // 4. Add 1 for the current node
    //
    // Why +1?
    // Because height is counted as number of nodes
    // from current node to the deepest leaf
    return 1 + max(
        height(root->left),   // height of left subtree
        height(root->right)   // height of right subtree
    );
}

// Function to check if a binary tree is height-balanced
bool isBalanced(TreeNode* root) {

    // BASE CASE:
    // An empty tree is always balanced
    if(root == NULL)
        return true;

    // Step 1:
    // Calculate height of left subtree
    int lh = height(root->left);

    // Step 2:
    // Calculate height of right subtree
    int rh = height(root->right);

    // Step 3:
    // Check the balance condition at current node
    // A tree is balanced if:
    // |height(left) - height(right)| <= 1
    if(abs(lh - rh) > 1)
        return false;  // Current node is unbalanced

    // Step 4:
    // Even if current node is balanced,
    // we must check balance of:
    // - left subtree
    // - right subtree
    //
    // If either subtree is unbalanced,
    // the whole tree is unbalanced
    return isBalanced(root->left)   // check left subtree
        && isBalanced(root->right); // check right subtree
}



// 2nd approach optimal solution O(n)



// This function does TWO jobs at the same time:
// 1 Calculates the height of the tree
// 2 Checks whether the tree is balanced
//
// IMPORTANT IDEA:
// - If the tree is balanced → return its height
// - If the tree is NOT balanced → return -1
//
// Returning -1 is a SIGNAL that imbalance is detected
int height(TreeNode* root) {

    // BASE CASE:
    // If the node is NULL, it means:
    // - tree is empty OR
    // - we reached past a leaf
    // Height of an empty tree is 0
    if(root == NULL)
        return 0;

    // Step 1:
    // Recursively find height of left subtree
    int lh = height(root->left);

    // If left subtree already returned -1,
    // it means left subtree is NOT balanced
    // So we immediately return -1 without
    // checking anything else (early exit)
    if(lh == -1)
        return -1;

    // Step 2:
    // Recursively find height of right subtree
    int rh = height(root->right);

    // If right subtree already returned -1,
    // it means right subtree is NOT balanced
    // So we immediately return -1
    if(rh == -1)
        return -1;

    // Step 3:
    // Check balance condition at CURRENT node
    // If height difference is more than 1,
    // then this subtree is NOT balanced
    if(abs(lh - rh) > 1)
        return -1;

    // Step 4:
    // If current node is balanced,
    // return height of current subtree
    //
    // Height = 1 (current node)
    //          + max height of left/right subtree
    return 1 + max(lh, rh);
}

// This function simply checks the result of height()
bool isBalanced(TreeNode* root) {

    // If height() returns -1 → tree is NOT balanced
    // If height() returns >= 0 → tree IS balanced
    return height(root) != -1;
}
```

## Invert Binary Tree (LC 226)
@difficulty: easy
@tags: trees, dfs
@frequency: high
@important: true

**Problem:** Mirror a binary tree.

**Idea:** Swap the left and right children at every node, recursively.

**Complexity:** O(n) time, O(h) space.

**My code** (`Trees/invertBinaryTree.cpp`)

```cpp
class Solution {
public:
    TreeNode* invertTree(TreeNode* root) {
        if (root == NULL)
            return NULL;

        // Swap left and right subtrees
        TreeNode* temp = root->left;
        root->left = root->right;
        root->right = temp;

        // Recursively invert children
        invertTree(root->left);
        invertTree(root->right);

        return root;
    }
};
```

## Same Tree (LC 100)
@difficulty: easy
@tags: trees, dfs
@frequency: medium

**Problem:** Check whether two binary trees are identical.

**Idea:** Both NULL → true; one NULL or values differ → false; otherwise compare left and right recursively.

**Complexity:** O(n) time, O(h) space.

**My code** (`Trees/sameTree.cpp`)

```cpp
class Solution {
public:
    bool isSameTree(TreeNode* p, TreeNode* q) {
        // Case 1: both are NULL
        if (p == NULL && q == NULL)
            return true;

        // Case 2: one is NULL, other is not
        if (p == NULL || q == NULL)
            return false;

        // Case 3: values are different
        if (p->val != q->val)
            return false;

        // Case 4: check left and right subtrees
        return isSameTree(p->left, q->left) &&
               isSameTree(p->right, q->right);
    }
};
```

## Symmetric Tree (LC 101)
@difficulty: easy
@tags: trees, dfs
@frequency: medium

**Problem:** Check whether a tree is a mirror of itself.

**Idea:** `isMirror(a, b)`: values equal, and isMirror(a.left, b.right) and isMirror(a.right, b.left).

**Complexity:** O(n) time, O(h) space.

**My code** (`Trees/symmetricTree.cpp`)

```cpp
class Solution {
public:
    bool isMirror(TreeNode* t1, TreeNode* t2) {
        // Both null → symmetric
        if (t1 == NULL && t2 == NULL)
            return true;

        // One null → not symmetric
        if (t1 == NULL || t2 == NULL)
            return false;

        // Values must match and subtrees must be mirror
        return (t1->val == t2->val) &&
               isMirror(t1->left, t2->right) &&
               isMirror(t1->right, t2->left);
    }

    bool isSymmetric(TreeNode* root) {
        // Tree is symmetric with itself
        return isMirror(root, root);
    }
};
```

## Subtree of Another Tree (LC 572)
@difficulty: easy
@tags: trees, dfs
@frequency: medium

**Problem:** Check whether `subRoot` appears as a subtree of `root`.

**Idea:** At every node of root, run `isSameTree(node, subRoot)`.

**Complexity:** O(m · n) time, O(h) space.

**My code** (`Trees/subTreeOfAnotherTree.cpp`)

```cpp
class Solution {
public:
    // Check if two trees are exactly the same
    bool isSameTree(TreeNode* a, TreeNode* b) {
        if (a == NULL && b == NULL)
            return true;

        if (a == NULL || b == NULL)
            return false;

        if (a->val != b->val)
            return false;

        return isSameTree(a->left, b->left) &&
               isSameTree(a->right, b->right);
    }

    // Check if subRoot is a subtree of root
    bool isSubtree(TreeNode* root, TreeNode* subRoot) {
        if (root == NULL)
            return false;

        if (isSameTree(root, subRoot))
            return true;

        return isSubtree(root->left, subRoot) ||
               isSubtree(root->right, subRoot);
    }
};
```

## Count Good Nodes in Binary Tree (LC 1448)
@difficulty: medium
@tags: trees, dfs
@frequency: low

**Problem:** A node is good if no node on the path from the root to it has a greater value. Count them.

**Idea:** DFS passing the max value seen so far on the path.

**Complexity:** O(n) time, O(h) space.

**My code** (`Trees/countGoodNodeInBinaryTree.cpp`)

```cpp
class Solution {
public:
    int count = 0;

    void dfs(TreeNode* root, int maxSoFar) {
        if (root == NULL)
            return;

        // Check if current node is good
        if (root->val >= maxSoFar) {
            count++;
            maxSoFar = root->val;
        }

        dfs(root->left, maxSoFar);
        dfs(root->right, maxSoFar);
    }

    int goodNodes(TreeNode* root) {
        dfs(root, root->val);
        return count;
    }
};
```

## Kth Smallest Element in a BST (LC 230)
@difficulty: medium
@tags: trees, bst
@frequency: medium

**Problem:** Return the kth smallest value in a BST.

**Idea:** Inorder traversal visits values in sorted order; stop at the kth node.

**Complexity:** O(h + k) time, O(h) space.

**My code** (`Trees/kthSmallestElementInBST.cpp`)

```cpp
class Solution {
public:
    int count = 0;   // to count visited nodes
    int ans = -1;    // to store kth smallest value

    void inorder(TreeNode* root, int k) {
        // base case
        if (root == NULL)
            return;

        // go to left subtree
        inorder(root->left, k);

        // visit current node
        count++;

        // if this is the kth node, store answer
        if (count == k) {
            ans = root->val;
            return;
        }

        // go to right subtree
        inorder(root->right, k);
    }

    int kthSmallest(TreeNode* root, int k) {
        inorder(root, k);
        return ans;
    }
};
```

## Lowest Common Ancestor of a BST (LC 235)
@difficulty: medium
@tags: trees, bst
@frequency: high
@important: true

**Problem:** Find the lowest common ancestor of two nodes in a binary search tree.

**Idea:** If both values are smaller than the root go left, if both are larger go right; otherwise the root is the split point and the answer. (For a general binary tree, LC 236, recurse into both sides instead.)

**Complexity:** O(h) time, O(h) space recursively (O(1) iteratively).

**My code** (`Trees/lowestCommonAncestor.cpp`)

```cpp
class Solution {
public:
    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {

        // -------------------------------
        // BASE CASE
        // -------------------------------
        // If the current node is NULL, it means we reached
        // the end of a path without finding LCA
        if (root == NULL)
            return NULL;

        // -------------------------------
        // CASE 1: BOTH p AND q ARE SMALLER THAN root
        // -------------------------------
        // Since this is a BST:
        // - If both values are smaller than root->val,
        //   then both nodes MUST lie in the LEFT subtree
        if (p->val < root->val && q->val < root->val)
            return lowestCommonAncestor(root->left, p, q);

        // -------------------------------
        // CASE 2: BOTH p AND q ARE GREATER THAN root
        // -------------------------------
        // Again using BST property:
        // - If both values are greater than root->val,
        //   then both nodes MUST lie in the RIGHT subtree
        if (p->val > root->val && q->val > root->val)
            return lowestCommonAncestor(root->right, p, q);

        // -------------------------------
        // CASE 3: SPLIT POINT (THIS IS THE ANSWER)
        // -------------------------------
        // If we reach here, it means:
        // - Either p is on the left and q is on the right
        // - OR one of them is equal to root
        //
        // This node is the FIRST node where paths diverge,
        // so this node is the Lowest Common Ancestor (LCA)
        return root;
    }
};
```

## Find Leaves of Binary Tree (LC 366)
@difficulty: medium
@tags: trees, dfs
@frequency: low

**Problem:** Collect leaves, remove them, and repeat until the tree is empty.

**Idea:** A node's round = its height from the bottom (leaves are 0). Compute heights with DFS and group nodes by height.

**Complexity:** O(n) time, O(n) space.

**My code** (`Trees/findLeavesOfBinaryTree.cpp`)

```cpp
class Solution {
public:
    
    // This vector will store the final answer.
    // ans[i] will contain all nodes that are removed in the i-th round.
    // i.e., nodes having height = i from the bottom.
    vector<vector<int>> ans;

    
    // This function returns the "height from bottom" of the current node
    // and simultaneously fills the answer vector.
    int dfs(TreeNode* root) {

        // BASE CASE:
        // If the current node is NULL, return -1.
        // Why -1?
        // Because leaf nodes will then get height:
        // max(-1, -1) + 1 = 0
        if (root == NULL)
            return -1;

        
        // Recursively find height of left subtree
        // This call goes all the way down to the leftmost leaf first
        int leftHeight = dfs(root->left);

        
        // Recursively find height of right subtree
        // This call processes the right subtree after the left one
        int rightHeight = dfs(root->right);

        
        // Height of current node is:
        // 1 + maximum height of its left and right children
        // This means the node survives until both children are removed
        int currHeight = max(leftHeight, rightHeight) + 1;

        
        // If there is no vector created yet for this height,
        // we create a new empty vector.
        // Example:
        // If currHeight = 2 and ans.size() == 2,
        // it means ans[2] does not exist yet.
        if (ans.size() == currHeight)
            ans.push_back({});

        
        // Store current node's value in its corresponding height group
        // Nodes with same height are removed in the same round
        ans[currHeight].push_back(root->val);

        
        // Return current node's height to its parent
        // Parent will use this value to calculate its own height
        return currHeight;
    }

    
    // This is the function LeetCode calls
    vector<vector<int>> findLeaves(TreeNode* root) {

        // Start DFS from the root of the tree
        // This will fill the ans vector completely
        dfs(root);

        // Return the final grouped leaf-removal result
        return ans;
    }
};
```

## Flatten Binary Tree to Linked List (LC 114)
@difficulty: medium
@tags: trees, linked-list
@frequency: medium

**Problem:** Flatten a binary tree in place into a "linked list" in preorder using right pointers.

**Idea:** Three ways: stack-based preorder, reverse-preorder recursion (right, left, root) with a `prev` pointer, or Morris traversal.

**Complexity:** O(n) time; O(1) space with Morris, O(h) to O(n) otherwise.

**My code** (`linkedList/flattenBinaryTreeLL.cpp`)

```cpp
//1st approach
// In this approach, we will use a stack to flatten the binary tree

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(NULL), right(NULL) {}
};

void flatten(TreeNode* root) {
    if (!root) return;

    stack<TreeNode*> s;
    s.push(root);

    while (!s.empty()) {
        TreeNode* curr = s.top();
        s.pop();

        if (curr->right) s.push(curr->right);
        if (curr->left) s.push(curr->left);

        if (!s.empty()) {
            curr->right = s.top();
        }
        curr->left = NULL;
    }
}

//2nd approach
// In this approach, we will use recursion to flatten the binary tree
void flatten(TreeNode* root) {
    if (!root) return;

    flatten(root->left);
    flatten(root->right);

    TreeNode* temp = root->right;
    root->right = root->left;
    root->left = NULL;

    TreeNode* curr = root;
    while (curr->right) {
        curr = curr->right;
    }
    curr->right = temp;
}

//3rd approach
// In this approach, we will use Morris Traversal to flatten the binary tree
void flatten(TreeNode* root) {
    TreeNode* curr = root;
    while (curr) {
        if (curr->left) {
            TreeNode* rightmost = curr->left;
            while (rightmost->right) {
                rightmost = rightmost->right;
            }
            rightmost->right = curr->right;
            curr->right = curr->left;
            curr->left = NULL;
        }
        curr = curr->right;
    }
}
```

## Implement Trie (prefix tree) (LC 208)
@difficulty: medium
@tags: trees, trie, design
@frequency: high
@important: true

**Problem:** Implement `insert`, `search` and `startsWith` for lowercase words.

**Idea:** Each node has 26 child pointers and an `isEnd` flag. Walk or create nodes character by character.

**Complexity:** O(L) per operation for a word of length L; O(total characters × 26) space.

**My code** (`Trees/implementTrie.cpp`)

```cpp
class TrieNode {
public:
    // Each node has 26 pointers (for 'a' to 'z')
    TrieNode* children[26];

    // Tells whether a word ends at this node
    bool isEnd;

    // Constructor
    TrieNode() {
        // Initially, no children exist
        for (int i = 0; i < 26; i++) {
            children[i] = NULL;
        }

        // No word ends here initially
        isEnd = false;
    }
};

class Trie {
private:
    // Root node of the Trie
    // Root does NOT store any character
    TrieNode* root;

public:
    // Constructor of Trie
    Trie() {
        // Create an empty root node
        root = new TrieNode();
    }

    // =========================
    // INSERT A WORD INTO TRIE
    // =========================
    void insert(string word) {

        // Start from the root node
        TrieNode* curr = root;

        // Traverse each character of the word
        for (char ch : word) {

            // Convert character to index
            // 'a' -> 0, 'b' -> 1, ..., 'z' -> 25
            int idx = ch - 'a';

            // If the child node does NOT exist
            if (curr->children[idx] == NULL) {

                // Create a new TrieNode for this character
                curr->children[idx] = new TrieNode();
            }

            // Move current pointer to the child node
            curr = curr->children[idx];
        }

        // After inserting all characters,
        // mark the end of the word
        curr->isEnd = true;
    }

    // =========================
    // SEARCH A WORD IN TRIE
    // =========================
    bool search(string word) {

        // Start from root
        TrieNode* curr = root;

        // Traverse each character of the word
        for (char ch : word) {

            int idx = ch - 'a';

            // If path does NOT exist
            if (curr->children[idx] == NULL) {

                // Word cannot be present
                return false;
            }

            // Move to the next node
            curr = curr->children[idx];
        }

        // Word is found ONLY if isEnd is true
        // This ensures full word match, not prefix
        return curr->isEnd;
    }

    // =========================
    // CHECK IF PREFIX EXISTS
    // =========================
    bool startsWith(string prefix) {

        // Start from root
        TrieNode* curr = root;

        // Traverse each character of the prefix
        for (char ch : prefix) {

            int idx = ch - 'a';

            // If at any point path does not exist
            if (curr->children[idx] == NULL) {

                // Prefix is not present
                return false;
            }

            // Move forward in Trie
            curr = curr->children[idx];
        }

        // All characters of prefix found
        return true;
    }
};
```

# Graphs

## BFS traversal of a graph
@difficulty: easy
@tags: graphs, bfs
@frequency: high
@important: true

**Problem:** Traverse a graph breadth-first from a source.

**Idea:** Queue plus visited array; mark a node visited when it's pushed, not when it's popped.

**Complexity:** O(V + E) time, O(V) space.

**My code** (`graphs/bfs.cpp`)

```cpp
class Solution {
public:

    // Function to perform BFS traversal of a graph
    // n  -> number of nodes in graph (nodes are 0 to n-1)
    // adj -> adjacency list where adj[i] contains all neighbors of node i
    vector<int> bfsOfGraph(int n, vector<vector<int>>& adj) {

        // This vector will store the final BFS traversal order
        vector<int> ans;

        // Visited array to keep track of which nodes are already visited
        // Initially all nodes are NOT visited → false
        vector<bool> visited(n, false);

        // Queue is used in BFS because BFS works level by level (FIFO)
        queue<int> q;

        // ----- STEP 1 : Start BFS from node 0 -----

        q.push(0);          // Push starting node into queue
        visited[0] = true;  // Mark node 0 as visited

        // ----- STEP 2 : Process queue until empty -----
        while(!q.empty()) {

            // Take the front node from queue
            int node = q.front();
            q.pop();        // Remove it from queue

            // Store this node in BFS answer
            ans.push_back(node);

            // ----- STEP 3 : Visit all neighbors of this node -----

            // adj[node] → list of all nodes connected to 'node'
            for(int nbr : adj[node]) {

                // If this neighbor is NOT visited yet
                if(!visited[nbr]) {

                    // Mark it visited so we don’t process again
                    visited[nbr] = true;

                    // Push neighbor into queue for future processing
                    q.push(nbr);
                }
            }
        }

        // After queue becomes empty, BFS is complete
        return ans;
    }
};
```

## DFS traversal of a graph
@difficulty: easy
@tags: graphs, dfs
@frequency: high
@important: true

**Problem:** Traverse a graph depth-first from a source.

**Idea:** Recursive (or explicit stack) with a visited array.

**Complexity:** O(V + E) time, O(V) space.

**My code** (`graphs/dfs.cpp`)

```cpp
class Solution {
public:

    // Helper recursive function for DFS
    void dfs(int node, vector<vector<int>>& adj, vector<bool>& visited, vector<int>& ans) {

        // Step 1: Mark current node as visited
        visited[node] = true;

        // Step 2: Store this node in DFS result
        ans.push_back(node);

        // Step 3: Explore all neighbors of this node one by one
        for(int nbr : adj[node]) {

            // If neighbor is NOT visited → go deep into that path
            if(!visited[nbr]) {

                // Recursive call → go inside neighbor
                dfs(nbr, adj, visited, ans);
            }
        }

        // When all neighbors are done,
        // recursion will automatically return to previous node
    }

    // Main function called by user
    vector<int> dfsOfGraph(int n, vector<vector<int>>& adj) {

        // This will store final DFS traversal order
        vector<int> ans;

        // Visited array to avoid infinite loops
        vector<bool> visited(n, false);

        // We start DFS from node 0 (as per most questions)
        dfs(0, adj, visited, ans);

        // Return final DFS order
        return ans;
    }
};
```

## Dijkstra's shortest path
@difficulty: medium
@tags: graphs, shortest-path, heap
@frequency: high
@important: true

**Problem:** Find the shortest distance from a source to every node in a graph with non-negative weights.

**Idea:** Min-heap of (distance, node). Pop the closest node and relax its edges: if `d + w < dist[v]`, update and push. Doesn't work with negative edges (use Bellman-Ford).

**Complexity:** O((V + E) log V) time, O(V + E) space.

> **Note on my code:** The first draft at the top of the file has typos (`grater`, `pq.pq.top()`); the second, commented version is correct. Optional speed-up: skip a popped entry if `d > dist[node]`, since it's stale.

**My code** (`dijkstras.cpp`)

```cpp
vector<int> dijkstra(int v,vector<vector<int>>adj[],int source){
    priority_queue<pair<int,int>,vector<pair<int,int>>,grater<pair<int,int>>pq;

    vector<int> result(v,INT_MAX);

    result[source]=0;
    pq.push({0,source});

    while(!pq.empty()){
        int d=pq.pq.top().first;
        int node=pq.top().second;
        pq.pop();
    
    for(auto &vec :adj[node]){
        int adjNode=vec[0];
        int wt=vec[1];

        if(d+wt<result[adjNode]){
            result[adjNode]=d+wt;
            pq.push({d+wt,adjNode});
        }
    }
}
return result;

}



#include <bits/stdc++.h>
using namespace std;

// Function to perform Dijkstra's algorithm
vector<int> dijkstra(int v, vector<vector<int>> adj[], int source) {
    // Min-heap priority queue -> stores {distance, node}
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;

    // Distance array (initially set to infinity)
    vector<int> result(v, INT_MAX);

    // Distance from source to itself is 0
    result[source] = 0;

    // Push the source into queue with distance 0
    pq.push({0, source});

    // Process until priority queue becomes empty
    while (!pq.empty()) {
        // Take out the node with the smallest distance
        int d = pq.top().first;
        int node = pq.top().second;
        pq.pop();

        // Check all adjacent nodes
        for (auto &vec : adj[node]) {
            int adjNode = vec[0]; // neighbour
            int wt = vec[1];      // weight of edge

            // Relaxation step: check if we found a shorter path
            if (d + wt < result[adjNode]) {
                result[adjNode] = d + wt;     // update shortest distance
                pq.push({result[adjNode], adjNode}); // push into priority queue
            }
        }
    }

    return result; // return the shortest distances
}

int main() {
    int v, e;
    cout << "Enter number of vertices: ";
    cin >> v;

    cout << "Enter number of edges: ";
    cin >> e;

    // Adjacency list -> each node stores {neighbour, weight}
    vector<vector<int>> adj[v];

    cout << "Enter edges in format: u v w (u=from, v=to, w=weight)\n";
    cout << "(For undirected graph, edge will be added both ways)\n";

    for (int i = 0; i < e; i++) {
        int u, vtx, w;
        cin >> u >> vtx >> w;
        adj[u].push_back({vtx, w});
        adj[vtx].push_back({u, w}); // comment this line if graph is directed
    }

    int source;
    cout << "Enter source vertex: ";
    cin >> source;

    // Run Dijkstra
    vector<int> shortestPaths = dijkstra(v, adj, source);

    // Print results
    cout << "\nShortest distances from source node " << source << ":\n";
    for (int i = 0; i < v; i++) {
        cout << "Node " << i << " : ";
        if (shortestPaths[i] == INT_MAX) cout << "Unreachable\n";
        else cout << shortestPaths[i] << "\n";
    }

    return 0;
}
```

## Clone Graph (LC 133)
@difficulty: medium
@tags: graphs, dfs, hashing
@frequency: medium

**Problem:** Deep-copy a connected undirected graph.

**Idea:** DFS/BFS with a map original → clone; create the clone the first time a node is seen, then connect neighbours through the map.

**Complexity:** O(V + E) time, O(V) space.

**My code** (`graphs/cloneGraph.cpp`)

```cpp
class Solution {
public:
    // This map stores the mapping:
    // original node  ->  its cloned node
    // Why needed?
    // 1. To avoid cloning the same node multiple times
    // 2. To handle cycles in the graph
    unordered_map<Node*, Node*> mp;

    Node* cloneGraph(Node* node) {

        // ---------- BASE CASE ----------
        // If the input node is NULL, there is no graph to clone
        // So simply return NULL
        if (node == NULL)
            return NULL;

        // ---------- ALREADY CLONED CHECK ----------
        // If this node has already been cloned earlier,
        // it will be present in the map
        // We return the cloned node directly
        // This prevents:
        // - infinite recursion (due to cycles)
        // - duplicate node creation
        if (mp.find(node) != mp.end())
            return mp[node];

        // ---------- CREATE CLONE ----------
        // Create a new node with the same value as the original node
        // Neighbors will be filled later
        Node* clone = new Node(node->val);

        // ---------- STORE MAPPING ----------
        // Store the mapping from original node to cloned node
        // IMPORTANT:
        // This must be done BEFORE cloning neighbors
        // so cycles can be handled safely
        mp[node] = clone;

        // ---------- CLONE NEIGHBORS ----------
        // Iterate through all neighbors of the original node
        for (Node* neigh : node->neighbors) {

            // Recursively clone each neighbor
            // cloneGraph(neigh) returns the cloned neighbor node

            // Add the cloned neighbor to the clone's neighbor list
            clone->neighbors.push_back(cloneGraph(neigh));
        }

        // ---------- RETURN RESULT ----------
        // Return the cloned version of the current node
        return clone;
    }
};
```

## Course Schedule (LC 207)
@difficulty: medium
@tags: graphs, topological-sort
@frequency: high
@important: true

**Problem:** Can all courses be finished given the prerequisite pairs? (Is the directed graph acyclic?)

**Idea:** Kahn's algorithm: start from courses with in-degree 0 and remove their edges. If every course gets processed there's no cycle. (DFS with a recursion-stack colour also works.)

**Complexity:** O(V + E) time, O(V + E) space.

**My code** (`graphs/courseSchedule.cpp`)

```cpp
class Solution {
public:
    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {

        // ---------------------------------------------------
        // STEP 1: Create Adjacency List and Indegree Array
        // ---------------------------------------------------

        // adj[i] will store list of courses that depend on course i
        vector<vector<int>> adj(numCourses);

        // indegree[i] = how many prerequisites course i has
        vector<int> indegree(numCourses, 0);

        // ---------------------------------------------------
        // STEP 2: Build Graph from prerequisites
        // ---------------------------------------------------

        // Each prerequisite pair is like [a, b]
        // Meaning: to do course a → you must finish course b first
        // So we create a directed edge:  b → a
        for(auto &p : prerequisites) {

            int a = p[0];   // course we want to take
            int b = p[1];   // prerequisite course

            // Add edge b → a
            adj[b].push_back(a);

            // Increase indegree of a
            indegree[a]++;
        }

        // ---------------------------------------------------
        // STEP 3: Put all courses with indegree 0 in queue
        // ---------------------------------------------------

        queue<int> q;

        for(int i = 0; i < numCourses; i++) {

            // If a course has NO prerequisite
            // we can take it immediately
            if(indegree[i] == 0) {
                q.push(i);
            }
        }

        // This will count how many courses we are able to finish
        int count = 0;

        // ---------------------------------------------------
        // STEP 4: Start BFS (Kahn's Algorithm)
        // ---------------------------------------------------

        while(!q.empty()) {

            // Take one course that has no remaining prerequisite
            int current = q.front();
            q.pop();

            // We are able to complete this course
            count++;

            // Now check all courses that depend on 'current'
            for(int nextCourse : adj[current]) {

                // Since we completed 'current',
                // one prerequisite of nextCourse is removed
                indegree[nextCourse]--;

                // If nextCourse has no more prerequisites
                // it becomes ready to take
                if(indegree[nextCourse] == 0) {
                    q.push(nextCourse);
                }
            }
        }

        // ---------------------------------------------------
        // STEP 5: Final Check
        // ---------------------------------------------------

        // If we were able to finish ALL courses → no cycle
        if(count == numCourses)
            return true;

        // Else some courses are stuck in cycle
        return false;
    }
};
```

## Course Schedule II (LC 210)
@difficulty: medium
@tags: graphs, topological-sort
@frequency: medium

**Problem:** Return an order in which all courses can be taken, or an empty array if impossible.

**Idea:** Kahn's algorithm, recording the order nodes come out of the queue; if fewer than n come out, there's a cycle.

**Complexity:** O(V + E) time, O(V + E) space.

**My code** (`graphs/courseSchedule2.cpp`)

```cpp
class Solution {
public:
    vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {

        // Step 1: Create adjacency list
        vector<vector<int>> adj(numCourses);

        // Step 2: Create indegree array
        vector<int> indegree(numCourses, 0);

        // Build graph
        for(auto &p : prerequisites) {
            int course = p[0];
            int pre = p[1];

            // edge: pre → course
            adj[pre].push_back(course);

            // increase indegree of course
            indegree[course]++;
        }

        // Step 3: Push all nodes with indegree 0 into queue
        queue<int> q;

        for(int i = 0; i < numCourses; i++) {
            if(indegree[i] == 0) {
                q.push(i);
            }
        }

        // This will store our final order
        vector<int> order;

        // Step 4: BFS
        while(!q.empty()) {

            int node = q.front();
            q.pop();

            // add to answer
            order.push_back(node);

            // reduce indegree of neighbors
            for(int nbr : adj[node]) {

                indegree[nbr]--;

                // if becomes 0, push to queue
                if(indegree[nbr] == 0) {
                    q.push(nbr);
                }
            }
        }

        // Step 5: If we processed all courses → valid
        if(order.size() == numCourses)
            return order;

        // else cycle existed
        return {};
    }
};
```

## Max Area of Island (LC 695)
@difficulty: medium
@tags: graphs, dfs, matrix
@frequency: medium

**Problem:** Return the largest group of connected 1s in a grid (4-directional).

**Idea:** DFS flood fill from each unvisited 1, counting cells and marking them visited (e.g. set them to 0).

**Complexity:** O(m · n) time, O(m · n) recursion in the worst case.

**My code** (`graphs/maxAreaOfIsland.cpp`)

```cpp
class Solution {
public:

    // ------------------------------------------------------------
    // DFS FUNCTION
    // ------------------------------------------------------------
    // This function calculates the area of an island starting
    // from cell (i, j) using Depth First Search
    // ------------------------------------------------------------
    int dfs(vector<vector<int>>& grid, int i, int j) {

        // --------------------------------------------------------
        // BASE CONDITION 1: Boundary check
        // --------------------------------------------------------
        // If the current cell goes outside the grid,
        // it cannot be part of an island
        if (i < 0 || j < 0 || i >= grid.size() || j >= grid[0].size())
            return 0;

        // --------------------------------------------------------
        // BASE CONDITION 2: Water or already visited cell
        // --------------------------------------------------------
        // If the current cell is water (0),
        // it does not contribute to island area
        if (grid[i][j] == 0)
            return 0;

        // --------------------------------------------------------
        // MARK CURRENT CELL AS VISITED
        // --------------------------------------------------------
        // We mark the current land cell as water (0)
        // so that it is not counted again in future DFS calls
        grid[i][j] = 0;

        // --------------------------------------------------------
        // COUNT CURRENT CELL
        // --------------------------------------------------------
        // Since this is a land cell, it contributes 1 to area
        int area = 1;

        // --------------------------------------------------------
        // EXPLORE ALL 4 DIRECTIONS
        // --------------------------------------------------------

        // Explore the cell below
        area += dfs(grid, i + 1, j);

        // Explore the cell above
        area += dfs(grid, i - 1, j);

        // Explore the cell to the right
        area += dfs(grid, i, j + 1);

        // Explore the cell to the left
        area += dfs(grid, i, j - 1);

        // --------------------------------------------------------
        // RETURN TOTAL AREA OF CURRENT ISLAND
        // --------------------------------------------------------
        return area;
    }

    // ------------------------------------------------------------
    // MAIN FUNCTION
    // ------------------------------------------------------------
    int maxAreaOfIsland(vector<vector<int>>& grid) {

        // This variable will store the maximum island area found
        int maxArea = 0;

        // --------------------------------------------------------
        // TRAVERSE EACH CELL OF THE GRID
        // --------------------------------------------------------
        for (int i = 0; i < grid.size(); i++) {
            for (int j = 0; j < grid[0].size(); j++) {

                // ------------------------------------------------
                // START DFS WHEN LAND IS FOUND
                // ------------------------------------------------
                // If the current cell is land (1),
                // it means we found a new island
                if (grid[i][j] == 1) {

                    // Calculate area of this island
                    int currentIslandArea = dfs(grid, i, j);

                    // Update the maximum area if needed
                    maxArea = max(maxArea, currentIslandArea);
                }
            }
        }

        // --------------------------------------------------------
        // RETURN FINAL ANSWER
        // --------------------------------------------------------
        return maxArea;
    }
};
```

## Rotting Oranges (LC 994)
@difficulty: medium
@tags: graphs, bfs, matrix
@frequency: high
@important: true

**Problem:** Each minute, rotten oranges rot their fresh neighbours. Return the minutes until none are fresh, or −1.

**Idea:** Multi-source BFS: start with all rotten oranges in the queue at once; each BFS level is one minute. Check for leftover fresh oranges.

**Complexity:** O(m · n) time, O(m · n) space.

**My code** (`graphs/rottenOranges.cpp`)

```cpp
class Solution {
public:
    int orangesRotting(vector<vector<int>>& grid) {

        // number of rows in the grid
        int rows = grid.size();

        // number of columns in the grid
        int cols = grid[0].size();

        // queue to perform BFS
        // it will store the positions (row, column) of rotten oranges
        queue<pair<int,int>> q;

        // count of fresh oranges (value = 1)
        int fresh = 0;

        // --------------------------------------------------
        // STEP 1: Traverse the grid
        // --------------------------------------------------
        // - Count how many fresh oranges exist
        // - Push all initially rotten oranges into the queue
        // --------------------------------------------------
        for(int i = 0; i < rows; i++) {
            for(int j = 0; j < cols; j++) {

                // if the orange is rotten
                if(grid[i][j] == 2) {
                    // push its position into the queue
                    q.push({i, j});
                }
                // if the orange is fresh
                else if(grid[i][j] == 1) {
                    // increase fresh orange count
                    fresh++;
                }
            }
        }

        // --------------------------------------------------
        // EDGE CASE:
        // If there are no fresh oranges initially,
        // no time is needed
        // --------------------------------------------------
        if(fresh == 0)
            return 0;

        // this variable will store the total time required
        int minutes = 0;

        // --------------------------------------------------
        // Direction arrays for moving:
        // down, up, right, left
        // --------------------------------------------------
        vector<int> dx = {1, -1, 0, 0};
        vector<int> dy = {0, 0, 1, -1};

        // --------------------------------------------------
        // STEP 2: Multi-source BFS
        // --------------------------------------------------
        // Each level of BFS represents 1 minute
        // --------------------------------------------------
        while(!q.empty()) {

            // number of rotten oranges to process
            // in the current minute
            int size = q.size();

            // flag to check if at least one fresh orange
            // becomes rotten in this minute
            bool rottedThisMinute = false;

            // process all rotten oranges of this level
            for(int i = 0; i < size; i++) {

                // get the front rotten orange position
                auto [x, y] = q.front();
                q.pop();

                // try all 4 directions
                for(int d = 0; d < 4; d++) {

                    // new row index
                    int nx = x + dx[d];

                    // new column index
                    int ny = y + dy[d];

                    // --------------------------------------------------
                    // Check:
                    // 1. within grid bounds
                    // 2. the adjacent cell has a fresh orange
                    // --------------------------------------------------
                    if(nx >= 0 && ny >= 0 &&
                       nx < rows && ny < cols &&
                       grid[nx][ny] == 1) {

                        // make the fresh orange rotten
                        grid[nx][ny] = 2;

                        // decrease fresh orange count
                        fresh--;

                        // push the newly rotten orange
                        // into the queue for next minute
                        q.push({nx, ny});

                        // mark that something rotted this minute
                        rottedThisMinute = true;
                    }
                }
            }

            // --------------------------------------------------
            // Only increase time if at least one orange rotted
            // --------------------------------------------------
            if(rottedThisMinute)
                minutes++;
        }

        // --------------------------------------------------
        // If fresh oranges still remain,
        // it is impossible to rot all oranges
        // --------------------------------------------------
        if(fresh == 0)
            return minutes;
        else
            return -1;
    }
};
```

## Redundant Connection (LC 684)
@difficulty: medium
@tags: graphs, union-find
@frequency: medium

**Problem:** A tree had one extra edge added. Return the edge that can be removed.

**Idea:** Union-Find: process edges in order; the first edge whose two ends already have the same root closes a cycle. Use path compression and union by rank.

**Complexity:** O(E · α(V)) time (almost linear), O(V) space.

**My code** (`graphs/redundantConnection.cpp`)

```cpp
class Solution {
public:

    // This array will store the "parent" of each node.
    // parent[i] = representative (leader) of the set containing i
    vector<int> parent;



    // ---------------- FIND FUNCTION ----------------
    // This function finds the ultimate parent (root) of node x
    // It also performs PATH COMPRESSION:
    // → while coming back from recursion, we directly attach x to root
    // → makes future find operations very fast (almost O(1))

    int find(int x) {

        // BASE CASE:
        // If a node is parent of itself, it is the root of its set
        if (parent[x] == x)
            return x;

        // RECURSIVE CASE:
        // Find root of parent[x] and attach x directly to that root
        // This is path compression optimization
        return parent[x] = find(parent[x]);
    }



    // ---------------- UNION FUNCTION ----------------
    // Tries to connect two nodes x and y
    // Returns:
    //   true  → if union was successful (no cycle)
    //   false → if x and y already connected (cycle detected)

    bool unite(int x, int y) {

        // Find representatives (ultimate parents) of both nodes
        int px = find(x);
        int py = find(y);

        // If both have SAME parent → already in same component
        // Adding this edge would create a CYCLE
        if (px == py)
            return false;

        // Otherwise, connect them:
        // Make parent of py as px
        // (merge set of y into set of x)
        parent[py] = px;

        return true;
    }



    // ---------------- MAIN FUNCTION ----------------
    vector<int> findRedundantConnection(vector<vector<int>>& edges) {

        // Number of nodes = number of edges (given in problem)
        int n = edges.size();

        // Resize parent array for nodes 1 to n
        parent.resize(n + 1);



        // ---------- INITIALIZATION ----------
        // Initially every node is its own parent
        // Each node is a separate component
        for (int i = 1; i <= n; i++)
            parent[i] = i;



        // ---------- PROCESS EACH EDGE ----------
        for (auto &e : edges) {

            int u = e[0];
            int v = e[1];

            // Try to unite u and v
            // If unite returns false → this edge forms a cycle
            if (!unite(u, v)) {

                // This is the redundant edge asked in question
                return e;
            }
        }



        // Ideally we never reach here because problem guarantees
        // one redundant edge exists
        return {};
    }
};



//2nd approach


class Solution {
public:
    // -------------------------------------------------------------------------
    // Helper Function: DFS (Depth First Search)
    // Purpose: Determines if a path exists between 'src' and 'dest' using
    // the current state of the adjacency list ('graph').
    // -------------------------------------------------------------------------
    bool dfs(int src, int dest, vector<vector<int>>& graph, vector<int>& vis) {
        // Base Case: If the current node (src) is the target (dest),
        // we have successfully found a path.
        if (src == dest)
            return true;

        // Mark the current node as visited to prevent infinite loops 
        // (handling cycles in the traversal).
        vis[src] = 1;

        // Iterate through all neighbors of the current node.
        // 'nbr' represents an adjacent node connected to 'src'.
        for (int nbr : graph[src]) {
            
            // Only proceed if the neighbor has NOT been visited yet.
            if (!vis[nbr]) {
                
                // Recursively call DFS starting from this neighbor.
                // If the recursive call returns true, it means the 'dest'
                // was found deep in that path. Propagate 'true' upwards.
                if (dfs(nbr, dest, graph, vis))
                    return true;
            }
        }

        // If we check all neighbors and find no path to 'dest', return false.
        // This causes the recursion to backtrack.
        return false;
    }

    // -------------------------------------------------------------------------
    // Main Function: Find Redundant Connection
    // Purpose: Iterates through edges and finds the first one that creates a cycle.
    // -------------------------------------------------------------------------
    vector<int> findRedundantConnection(vector<vector<int>>& edges) {
        
        // Initialize the Adjacency List.
        // Size 1001 is used because problem constraints usually state N <= 1000.
        // graph[i] will store a list of nodes connected to node i.
        vector<vector<int>> graph(1001);

        // Iterate through every edge in the input list.
        // 'e' represents a single edge, e.g., {1, 2}
        for (auto &e : edges) {
            
            // Extract the two nodes involved in this edge.
            int u = e[0];
            int v = e[1];

            // Initialize a 'visited' array for the DFS.
            // We must reset this to 0 for every single edge check because
            // each DFS is a fresh search for a path between the specific u and v.
            vector<int> vis(1001, 0);

            // -----------------------------------------------------------------
            // THE CORE LOGIC: CHECK BEFORE ADDING
            // -----------------------------------------------------------------
            
            // 1. !graph[u].empty() && !graph[v].empty(): 
            //    Optimization check. If either u or v has no edges yet, 
            //    they are isolated/new, so a path definitely cannot exist 
            //    between them yet. We can skip the DFS in that case.
            // 
            // 2. dfs(u, v, graph, vis):
            //    Run DFS to see if 'u' and 'v' are ALREADY connected indirectly.
            if (!graph[u].empty() && !graph[v].empty() && 
                dfs(u, v, graph, vis)) {
                
                // If DFS returns true, a path already exists.
                // Adding the current edge (u, v) would close the loop and create a cycle.
                // Therefore, this is the redundant connection.
                return e; 
            }

            // -----------------------------------------------------------------
            // ADD EDGE
            // -----------------------------------------------------------------
            // If no path existed (or nodes were new), we add this edge to the graph.
            // Since it is an undirected graph, we update both adjacency lists.
            graph[u].push_back(v);
            graph[v].push_back(u);
        }

        // Default return (though problem constraints guarantee a solution exists).
        return {};
    }
};
```

# Dynamic Programming

## House Robber (LC 198)
@difficulty: medium
@tags: dp
@frequency: high
@important: true

**Problem:** Rob houses in a line for the most money without robbing two adjacent houses.

**Idea:** `dp[i] = max(dp[i − 1], nums[i] + dp[i − 2])`, kept in two variables.

**Complexity:** O(n) time, O(1) space.

**My code** (`DP/houseRobber.cpp`)

```cpp
class Solution {
public:
    int rob(vector<int>& nums) {
        
        // prev2 represents dp[i-2]
        // means maximum money we can rob till house (i-2)
        // initially no house robbed, so 0
        int prev2 = 0;   

        // prev1 represents dp[i-1]
        // means maximum money we can rob till previous house
        // initially no house robbed, so 0
        int prev1 = 0;   
        
        
        // loop through every house
        // i = current house index
        for (int i = 0; i < nums.size(); i++) {
            
            // if we ROB current house
            // then we cannot rob previous house
            // so we add current money + prev2 (dp[i-2])
            int take = nums[i] + prev2;
            
            
            // if we SKIP current house
            // then max money remains what we had till previous house
            // which is prev1 (dp[i-1])
            int skip = prev1;
            
            
            // choose maximum of robbing or skipping
            // this becomes dp[i]
            int curr = max(take, skip);
            
            
            // now we move forward
            // prev2 should become old prev1
            // because next iteration needs dp[i-1] as dp[i-2]
            prev2 = prev1;
            
            
            // prev1 becomes current result
            // because next iteration needs dp[i] as dp[i-1]
            prev1 = curr;
        }
        
        
        // at the end prev1 stores answer for last house
        // which is maximum money we can rob
        return prev1;
    }
};
//2nd

class Solution {
public:
    int rob(vector<int>& nums) {
        int n = nums.size();

        if (n == 1)
            return nums[0];

        int prev2 = nums[0];                     // dp[i-2]
        int prev1 = max(nums[0], nums[1]);      // dp[i-1]

        for (int i = 2; i < n; i++) {
            int curr = max(prev1, nums[i] + prev2);

            prev2 = prev1;
            prev1 = curr;
        }

        return prev1;
    }
};
```

## House Robber II, houses in a circle (LC 213)
@difficulty: medium
@tags: dp
@frequency: medium

**Problem:** Same as House Robber, but the first and last houses are neighbours.

**Idea:** Run House Robber twice, on houses [0 … n − 2] and [1 … n − 1], and take the max (handle n = 1 separately).

**Complexity:** O(n) time, O(1) space.

**My code** (`DP/houseRobber2.cpp`)

```cpp
class Solution {
public:

    int solve(vector<int>& nums, int start, int end) {

        int prev2 = 0;
        int prev1 = 0;

        for (int i = start; i <= end; i++) {

            int take = nums[i] + prev2;

            int skip = prev1;

            int curr = max(take, skip);

            prev2 = prev1;
            prev1 = curr;
        }

        return prev1;
    }

    int rob(vector<int>& nums) {

        int n = nums.size();

        if (n == 1)
            return nums[0];

        int case1 = solve(nums, 0, n - 2);

        int case2 = solve(nums, 1, n - 1);

        return max(case1, case2);
    }
};
```

## 0/1 Knapsack
@difficulty: medium
@tags: dp
@frequency: high
@important: true

**Problem:** Given item weights and values and a capacity, maximise the total value (each item used at most once).

**Idea:** For each item choose include (if it fits) or exclude: `dp[i][w] = max(value[i] + dp[i − 1][w − weight[i]], dp[i − 1][w])`. Memoize on (index, capacity).

**Complexity:** O(n · W) time and space (O(W) space with a 1D bottom-up table).

> **Note on my code:** Your file has a few bugs: the base case should take item 0 when `weight[0] <= capacity` (not `==`), the recursive calls use an undefined `weight_value`, and the "exclude" branch shouldn't subtract the weight. Corrected version:

```cpp
int solveMem(vector<int>& weight, vector<int>& value, int index, int capacity,
             vector<vector<int>>& dp) {
    if (index == 0) return weight[0] <= capacity ? value[0] : 0;   // fits, not "== capacity"
    if (dp[index][capacity] != -1) return dp[index][capacity];

    int include = 0;
    if (weight[index] <= capacity)
        include = value[index] + solveMem(weight, value, index - 1, capacity - weight[index], dp);
    int exclude = solveMem(weight, value, index - 1, capacity, dp);   // capacity unchanged

    return dp[index][capacity] = max(include, exclude);
}

int knapsack(vector<int>& weight, vector<int>& value, int n, int maxWeight) {
    vector<vector<int>> dp(n, vector<int>(maxWeight + 1, -1));
    return solveMem(weight, value, n - 1, maxWeight, dp);
}
```

**My code** (`knapsack.cpp`)

```cpp
int solveMem(vector<int>&weight,vector<int>&value,int index,int capacity,vector<vector<int>>&dp){

    if(index==0){
        if(weight[0]==capacity){
            return value[0];
        } else {
            return 0;
        }
    }
    if(dp[index][capacity]!=-1){
        return dp[index][capacity];
    }

    int include=0;

    if(weight[index]<=capacity){
        include=value[index] + solveMem(weight_value,index-1,capacity-weight[index],dp);
    } 
    int exclude=0+solveMem(weight_value,index-1,capacity-weight[index],dp);

    dp[index][capacity]=max(include,exclude);
   
    return dp[index][capacity];
}

 int knapsack(vector<int>&weight,vector<int>&value,int index,int capacity,vector<vector<int>>&dp){

    vector<vector<int>>dp(n,vector<int>(maxWeight+1,-1));

    return solveMem(weight,value,n-1,maxWeight,dp);
 }
```

# Bit Manipulation

## Single Number (LC 136)
@difficulty: easy
@tags: bit-manipulation
@frequency: high
@important: true

**Problem:** Every element appears twice except one. Find it.

**Idea:** XOR everything: x ^ x = 0 and x ^ 0 = x, so the pairs cancel out.

**Complexity:** O(n) time, O(1) space.

**My code** (`bitManipulation/singleNumber.cpp`)

```cpp
// Function to find the single element in an array
// where every other element appears twice except one.
int single(vector<int>& nums) {
    // Initialize the answer with 0.
    // We'll use XOR property to cancel out duplicate numbers.
    int ans = 0;

    // Loop through every number in the array
    for (int num : nums) {
        /*
          XOR (^) properties we are using here:
          1. x ^ x = 0   (any number XOR with itself is 0)
          2. x ^ 0 = x   (any number XOR with 0 remains same)
          3. XOR is commutative and associative 
             (order does not matter)

          So, if we XOR all numbers:
          - The numbers appearing twice will cancel each other to 0
          - The unique number will remain because x ^ 0 = x
        */

        ans ^= num;  // Keep XORing numbers
    }

    // After the loop, ans will hold the unique element
    return ans;
}
```

## Missing Number (LC 268)
@difficulty: easy
@tags: bit-manipulation, math
@frequency: medium

**Problem:** The array has n distinct numbers from 0..n. Find the missing one.

**Idea:** XOR all indices 0..n with all values; everything cancels except the missing number (or n(n + 1)/2 − sum).

**Complexity:** O(n) time, O(1) space.

**My code** (`bitManipulation/missingNumber.cpp`)

```cpp
#include <vector>
using namespace std;

int missing(vector<int>& nums) {
    int n = nums.size();

    // Start with res = n (because indices go from 0 to n-1,
    // but one number is from [0...n], so we must include n as well)
    int res = n;

    // Loop through the array
    for (int i = 0; i < n; i++) {
        /*
          XOR properties used:
          1. x ^ x = 0   (a number cancels with itself)
          2. x ^ 0 = x   (XOR with 0 keeps the number)
          3. XOR is commutative and associative (order doesn’t matter)

          We XOR all indices [0..n-1] and all numbers in nums.
          Since nums contains all numbers except one missing,
          everything cancels out except the missing number.
        */
        res ^= i ^ nums[i];
    }

    return res; // missing number remains
    
}
```

## Number of 1 Bits (LC 191)
@difficulty: easy
@tags: bit-manipulation
@frequency: medium

**Problem:** Count the set bits in an unsigned integer.

**Idea:** Check `n & 1` and shift right, or use `n &= (n − 1)`, which clears the lowest set bit each time.

**Complexity:** O(number of bits) time, O(1) space.

**My code** (`bitManipulation/numberOf1Bits.cpp`)

```cpp
#include <cstdint>  // for uint32_t

int hammingWeight(uint32_t n) {
    int count = 0;   // count how many 1 bits

    // keep shifting n until it becomes 0
    while (n != 0) {
        // (n & 1) extracts the last bit of n
        // if last bit = 1, add 1 to count, else add 0
        count += (n & 1);

        // shift n right by 1, discarding the last bit we just checked
        n >>= 1;
    }

    return count; // return total number of 1s
}
```

## Reverse Bits (LC 190)
@difficulty: easy
@tags: bit-manipulation
@frequency: low

**Problem:** Reverse the bits of a 32-bit unsigned integer.

**Idea:** 32 times: shift the result left, add `n & 1`, shift n right.

**Complexity:** O(32) time, O(1) space.

**My code** (`bitManipulation/reverseBits.cpp`)

```cpp
#include <cstdint>  // for uint32_t

// Function to reverse the bits of a 32-bit unsigned integer
uint32_t reverseBits(uint32_t n) {
    // Result will hold the reversed number
    uint32_t res = 0;

    // Loop exactly 32 times (since we are dealing with 32-bit integers)
    for (int i = 0; i < 32; i++) {
        // Step 1: Shift res to the left by 1
        //         This creates space at the rightmost bit (LSB) of res
        res = res << 1;

        // Step 2: Extract the least significant bit (LSB) from n
        //         (n & 1) gives either 0 or 1 depending on the last bit
        // Step 3: Add this extracted bit to res using bitwise OR
        res = res | (n & 1);

        // Step 4: Right shift n by 1
        //         This removes the bit we just processed
        n = n >> 1;
    }

    // After processing all 32 bits, res contains the reversed binary number
    return res;
}
```
