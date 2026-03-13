import type { ProgrammingLanguage } from "@/components/LanguageSelector";

export interface TheorySection {
  title: string;
  content: string;
  code?: Record<ProgrammingLanguage, string>;
}

export interface TopicTheory {
  topicId: string;
  sections: TheorySection[];
}

export const theoryContent: TopicTheory[] = [
  {
    topicId: "arrays",
    sections: [
      {
        title: "What is an Array?",
        content:
          "An array is a collection of elements stored in contiguous memory locations. Each element can be accessed directly using its index, making access O(1). Arrays are the most fundamental data structure in programming.",
        code: {
          python: `# Creating arrays (lists in Python)
numbers = [1, 2, 3, 4, 5]

# Access by index - O(1)
print(numbers[0])   # 1
print(numbers[-1])  # 5 (last element)

# Length
print(len(numbers)) # 5`,
          cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    // Static array
    int arr[] = {1, 2, 3, 4, 5};

    // Dynamic array (vector)
    vector<int> numbers = {1, 2, 3, 4, 5};

    // Access by index - O(1)
    cout << numbers[0] << endl; // 1
    cout << numbers.size() << endl; // 5
    return 0;
}`,
          java: `import java.util.ArrayList;
import java.util.Arrays;

public class Main {
    public static void main(String[] args) {
        // Static array
        int[] arr = {1, 2, 3, 4, 5};

        // Dynamic array
        ArrayList<Integer> numbers = new ArrayList<>(
            Arrays.asList(1, 2, 3, 4, 5)
        );

        // Access by index - O(1)
        System.out.println(arr[0]); // 1
        System.out.println(numbers.get(0)); // 1
    }
}`,
          javascript: `// Creating arrays
const numbers = [1, 2, 3, 4, 5];

// Access by index - O(1)
console.log(numbers[0]);   // 1
console.log(numbers.at(-1)); // 5 (last element)

// Length
console.log(numbers.length); // 5`,
        },
      },
      {
        title: "Common Array Operations",
        content:
          "Arrays support insertion, deletion, searching, and traversal. Inserting/deleting at the end is O(1), but at the beginning or middle is O(n) because elements must be shifted.",
        code: {
          python: `numbers = [1, 2, 3]

# Append (end) - O(1) amortized
numbers.append(4)       # [1, 2, 3, 4]

# Insert at index - O(n)
numbers.insert(0, 0)    # [0, 1, 2, 3, 4]

# Remove by value - O(n)
numbers.remove(2)       # [0, 1, 3, 4]

# Pop last - O(1)
numbers.pop()           # [0, 1, 3]

# Slice - O(k) where k is slice size
sub = numbers[1:3]      # [1, 3]`,
          cpp: `#include <vector>
using namespace std;

vector<int> nums = {1, 2, 3};

// Push back - O(1) amortized
nums.push_back(4);     // {1, 2, 3, 4}

// Insert at beginning - O(n)
nums.insert(nums.begin(), 0); // {0, 1, 2, 3, 4}

// Erase at index - O(n)
nums.erase(nums.begin() + 2); // {0, 1, 3, 4}

// Pop back - O(1)
nums.pop_back();       // {0, 1, 3}

// Size
int sz = nums.size();  // 3`,
          java: `import java.util.ArrayList;

ArrayList<Integer> nums = new ArrayList<>();
nums.add(1); nums.add(2); nums.add(3);

// Add at end - O(1) amortized
nums.add(4);           // [1, 2, 3, 4]

// Insert at index - O(n)
nums.add(0, 0);        // [0, 1, 2, 3, 4]

// Remove at index - O(n)
nums.remove(2);        // [0, 1, 3, 4]

// Get element - O(1)
int val = nums.get(0); // 0

// Size
int sz = nums.size();  // 4`,
          javascript: `const nums = [1, 2, 3];

// Push (end) - O(1) amortized
nums.push(4);          // [1, 2, 3, 4]

// Unshift (beginning) - O(n)
nums.unshift(0);       // [0, 1, 2, 3, 4]

// Splice (remove/insert) - O(n)
nums.splice(2, 1);     // [0, 1, 3, 4]

// Pop (end) - O(1)
nums.pop();            // [0, 1, 3]

// Slice (copy range) - O(k)
const sub = nums.slice(1); // [1, 3]`,
        },
      },
      {
        title: "Searching in Arrays",
        content:
          "Linear search checks every element (O(n)). Binary search works on sorted arrays and halves the search space each step (O(log n)). Always consider sorting first if you need multiple lookups.",
        code: {
          python: `# Linear search - O(n)
def linear_search(arr, target):
    for i, val in enumerate(arr):
        if val == target:
            return i
    return -1

# Binary search - O(log n) - array must be sorted!
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

nums = [1, 3, 5, 7, 9]
print(binary_search(nums, 7))  # 3`,
          cpp: `#include <vector>
#include <algorithm>
using namespace std;

// Linear search - O(n)
int linearSearch(vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) return i;
    }
    return -1;
}

// Binary search - O(log n)
int binarySearch(vector<int>& arr, int target) {
    int left = 0, right = arr.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
          java: `public class Search {
    // Linear search - O(n)
    static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) return i;
        }
        return -1;
    }

    // Binary search - O(log n)
    static int binarySearch(int[] arr, int target) {
        int left = 0, right = arr.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (arr[mid] == target) return mid;
            else if (arr[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return -1;
    }
}`,
          javascript: `// Linear search - O(n)
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// Binary search - O(log n)
function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

// Or use built-in:
const idx = [1, 3, 5, 7].indexOf(5); // 2`,
        },
      },
    ],
  },
  {
    topicId: "sorting",
    sections: [
      {
        title: "Why Sorting Matters",
        content:
          "Sorting organizes data to make searching, merging, and analysis efficient. Sorted data enables binary search (O(log n)) instead of linear search (O(n)). Understanding sorting algorithms teaches you about time/space tradeoffs.",
      },
      {
        title: "Bubble Sort",
        content:
          "Bubble Sort repeatedly swaps adjacent elements if they're in the wrong order. It's simple but slow — O(n²) average and worst case. Good for learning, rarely used in practice.",
        code: {
          python: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        swapped = False
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break  # Already sorted
    return arr

print(bubble_sort([64, 34, 25, 12, 22]))
# [12, 22, 25, 34, 64]`,
          cpp: `#include <vector>
using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
          java: `public static void bubbleSort(int[] arr) {
    int n = arr.length;
    for (int i = 0; i < n; i++) {
        boolean swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}`,
          javascript: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}

console.log(bubbleSort([64, 34, 25, 12, 22]));`,
        },
      },
      {
        title: "Quick Sort",
        content:
          "Quick Sort picks a 'pivot' element and partitions the array so elements smaller than the pivot go left and larger go right, then recurses on each partition. Average O(n log n), worst O(n²) with bad pivot choice.",
        code: {
          python: `def quick_sort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quick_sort(left) + middle + quick_sort(right)

print(quick_sort([3, 6, 8, 10, 1, 2, 1]))
# [1, 1, 2, 3, 6, 8, 10]`,
          cpp: `#include <vector>
using namespace std;

int partition(vector<int>& arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr[i], arr[j]);
        }
    }
    swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(vector<int>& arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}`,
          java: `public static void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

static int partition(int[] arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            int temp = arr[i];
            arr[i] = arr[j];
            arr[j] = temp;
        }
    }
    int temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
    return i + 1;
}`,
          javascript: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[Math.floor(arr.length / 2)];
  const left = arr.filter(x => x < pivot);
  const middle = arr.filter(x => x === pivot);
  const right = arr.filter(x => x > pivot);
  return [...quickSort(left), ...middle, ...quickSort(right)];
}

console.log(quickSort([3, 6, 8, 10, 1, 2, 1]));
// [1, 1, 2, 3, 6, 8, 10]`,
        },
      },
      {
        title: "Merge Sort",
        content:
          "Merge Sort divides the array in half, sorts each half recursively, then merges them. It's always O(n log n) but uses O(n) extra space. It's stable — equal elements keep their original order.",
        code: {
          python: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    result.extend(left[i:])
    result.extend(right[j:])
    return result`,
          cpp: `void merge(vector<int>& arr, int l, int m, int r) {
    vector<int> left(arr.begin() + l, arr.begin() + m + 1);
    vector<int> right(arr.begin() + m + 1, arr.begin() + r + 1);
    int i = 0, j = 0, k = l;
    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j])
            arr[k++] = left[i++];
        else
            arr[k++] = right[j++];
    }
    while (i < left.size()) arr[k++] = left[i++];
    while (j < right.size()) arr[k++] = right[j++];
}

void mergeSort(vector<int>& arr, int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
          java: `public static void mergeSort(int[] arr, int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}

static void merge(int[] arr, int l, int m, int r) {
    int[] left = Arrays.copyOfRange(arr, l, m + 1);
    int[] right = Arrays.copyOfRange(arr, m + 1, r + 1);
    int i = 0, j = 0, k = l;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) arr[k++] = left[i++];
        else arr[k++] = right[j++];
    }
    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
}`,
          javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}`,
        },
      },
    ],
  },
  {
    topicId: "recursion",
    sections: [
      {
        title: "What is Recursion?",
        content:
          "Recursion is when a function calls itself to solve a smaller version of the same problem. Every recursive function needs: a base case (when to stop) and a recursive case (how to break the problem down).",
        code: {
          python: `# Simple countdown
def countdown(n):
    if n <= 0:        # Base case
        print("Go!")
        return
    print(n)
    countdown(n - 1)  # Recursive case

countdown(3)
# 3, 2, 1, Go!`,
          cpp: `#include <iostream>
using namespace std;

void countdown(int n) {
    if (n <= 0) {        // Base case
        cout << "Go!" << endl;
        return;
    }
    cout << n << endl;
    countdown(n - 1);    // Recursive case
}

int main() {
    countdown(3); // 3, 2, 1, Go!
    return 0;
}`,
          java: `public class Main {
    static void countdown(int n) {
        if (n <= 0) {        // Base case
            System.out.println("Go!");
            return;
        }
        System.out.println(n);
        countdown(n - 1);    // Recursive case
    }

    public static void main(String[] args) {
        countdown(3); // 3, 2, 1, Go!
    }
}`,
          javascript: `function countdown(n) {
  if (n <= 0) {        // Base case
    console.log("Go!");
    return;
  }
  console.log(n);
  countdown(n - 1);    // Recursive case
}

countdown(3);
// 3, 2, 1, Go!`,
        },
      },
      {
        title: "Factorial & Fibonacci",
        content:
          "Classic recursive examples: factorial (n! = n × (n-1)!) and Fibonacci (fib(n) = fib(n-1) + fib(n-2)). Naive Fibonacci is O(2^n) — use memoization to make it O(n).",
        code: {
          python: `# Factorial - O(n)
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

# Fibonacci (naive) - O(2^n)
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

# Fibonacci with memoization - O(n)
from functools import lru_cache

@lru_cache(maxsize=None)
def fib_memo(n):
    if n <= 1:
        return n
    return fib_memo(n - 1) + fib_memo(n - 2)

print(fib_memo(50))  # Instant!`,
          cpp: `#include <map>
using namespace std;

// Factorial - O(n)
long long factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// Fibonacci with memoization - O(n)
map<int, long long> memo;
long long fib(int n) {
    if (n <= 1) return n;
    if (memo.count(n)) return memo[n];
    memo[n] = fib(n - 1) + fib(n - 2);
    return memo[n];
}`,
          java: `import java.util.HashMap;

public class Recursion {
    // Factorial - O(n)
    static long factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }

    // Fibonacci with memoization - O(n)
    static HashMap<Integer, Long> memo = new HashMap<>();
    static long fib(int n) {
        if (n <= 1) return n;
        if (memo.containsKey(n)) return memo.get(n);
        long result = fib(n - 1) + fib(n - 2);
        memo.put(n, result);
        return result;
    }
}`,
          javascript: `// Factorial - O(n)
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

// Fibonacci with memoization - O(n)
function fibMemo(n, memo = {}) {
  if (n <= 1) return n;
  if (memo[n]) return memo[n];
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

console.log(fibMemo(50)); // Instant!`,
        },
      },
      {
        title: "Recursion vs Iteration",
        content:
          "Any recursive solution can be converted to iteration (and vice versa). Recursion is more elegant for tree/graph problems but uses call stack memory. Tail recursion can be optimized by some compilers to use constant stack space.",
        code: {
          python: `# Recursive sum - O(n) time, O(n) stack space
def sum_recursive(arr):
    if not arr:
        return 0
    return arr[0] + sum_recursive(arr[1:])

# Iterative sum - O(n) time, O(1) space
def sum_iterative(arr):
    total = 0
    for num in arr:
        total += num
    return total

# Both give the same result
print(sum_recursive([1, 2, 3, 4, 5]))  # 15
print(sum_iterative([1, 2, 3, 4, 5]))  # 15`,
          cpp: `// Recursive sum
int sumRecursive(vector<int>& arr, int i = 0) {
    if (i >= arr.size()) return 0;
    return arr[i] + sumRecursive(arr, i + 1);
}

// Iterative sum
int sumIterative(vector<int>& arr) {
    int total = 0;
    for (int num : arr) total += num;
    return total;
}`,
          java: `// Recursive sum
static int sumRecursive(int[] arr, int i) {
    if (i >= arr.length) return 0;
    return arr[i] + sumRecursive(arr, i + 1);
}

// Iterative sum
static int sumIterative(int[] arr) {
    int total = 0;
    for (int num : arr) total += num;
    return total;
}`,
          javascript: `// Recursive sum - O(n) time, O(n) stack
function sumRecursive(arr) {
  if (arr.length === 0) return 0;
  return arr[0] + sumRecursive(arr.slice(1));
}

// Iterative sum - O(n) time, O(1) space
function sumIterative(arr) {
  let total = 0;
  for (const num of arr) total += num;
  return total;
}

console.log(sumRecursive([1, 2, 3, 4, 5])); // 15`,
        },
      },
    ],
  },
  {
    topicId: "graphs",
    sections: [
      {
        title: "What is a Graph?",
        content:
          "A graph is a set of vertices (nodes) connected by edges. Graphs can be directed or undirected, weighted or unweighted. They model networks, maps, social connections, and many real-world relationships.",
        code: {
          python: `# Adjacency list representation
graph = {
    'A': ['B', 'C'],
    'B': ['A', 'D'],
    'C': ['A', 'D'],
    'D': ['B', 'C']
}

# Weighted graph
weighted = {
    'A': [('B', 4), ('C', 2)],
    'B': [('A', 4), ('D', 3)],
    'C': [('A', 2), ('D', 1)],
    'D': [('B', 3), ('C', 1)]
}`,
          cpp: `#include <vector>
#include <unordered_map>
using namespace std;

// Adjacency list
unordered_map<char, vector<char>> graph = {
    {'A', {'B', 'C'}},
    {'B', {'A', 'D'}},
    {'C', {'A', 'D'}},
    {'D', {'B', 'C'}}
};

// Weighted graph
unordered_map<char, vector<pair<char, int>>> weighted = {
    {'A', {{'B', 4}, {'C', 2}}},
    {'B', {{'A', 4}, {'D', 3}}},
    {'C', {{'A', 2}, {'D', 1}}},
    {'D', {{'B', 3}, {'C', 1}}}
};`,
          java: `import java.util.*;

// Adjacency list
Map<String, List<String>> graph = new HashMap<>();
graph.put("A", Arrays.asList("B", "C"));
graph.put("B", Arrays.asList("A", "D"));
graph.put("C", Arrays.asList("A", "D"));
graph.put("D", Arrays.asList("B", "C"));`,
          javascript: `// Adjacency list
const graph = {
  A: ['B', 'C'],
  B: ['A', 'D'],
  C: ['A', 'D'],
  D: ['B', 'C']
};

// Weighted graph
const weighted = {
  A: [{ node: 'B', weight: 4 }, { node: 'C', weight: 2 }],
  B: [{ node: 'A', weight: 4 }, { node: 'D', weight: 3 }],
  C: [{ node: 'A', weight: 2 }, { node: 'D', weight: 1 }],
  D: [{ node: 'B', weight: 3 }, { node: 'C', weight: 1 }]
};`,
        },
      },
      {
        title: "BFS — Breadth-First Search",
        content:
          "BFS explores nodes level by level using a queue. It finds the shortest path in unweighted graphs. Time complexity: O(V + E).",
        code: {
          python: `from collections import deque

def bfs(graph, start):
    visited = set()
    queue = deque([start])
    visited.add(start)
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)
    return order

graph = {'A': ['B','C'], 'B': ['D'], 'C': ['D'], 'D': []}
print(bfs(graph, 'A'))  # ['A', 'B', 'C', 'D']`,
          cpp: `#include <queue>
#include <unordered_set>
using namespace std;

vector<char> bfs(unordered_map<char, vector<char>>& graph, char start) {
    unordered_set<char> visited;
    queue<char> q;
    vector<char> order;

    q.push(start);
    visited.insert(start);

    while (!q.empty()) {
        char node = q.front(); q.pop();
        order.push_back(node);
        for (char neighbor : graph[node]) {
            if (visited.find(neighbor) == visited.end()) {
                visited.insert(neighbor);
                q.push(neighbor);
            }
        }
    }
    return order;
}`,
          java: `static List<String> bfs(Map<String, List<String>> graph, String start) {
    Set<String> visited = new HashSet<>();
    Queue<String> queue = new LinkedList<>();
    List<String> order = new ArrayList<>();

    queue.add(start);
    visited.add(start);

    while (!queue.isEmpty()) {
        String node = queue.poll();
        order.add(node);
        for (String neighbor : graph.get(node)) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor);
                queue.add(neighbor);
            }
        }
    }
    return order;
}`,
          javascript: `function bfs(graph, start) {
  const visited = new Set();
  const queue = [start];
  const order = [];
  visited.add(start);

  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}`,
        },
      },
      {
        title: "DFS — Depth-First Search",
        content:
          "DFS explores as deep as possible before backtracking, using a stack or recursion. It's useful for detecting cycles, topological sorting, and finding connected components. Time complexity: O(V + E).",
        code: {
          python: `def dfs(graph, start, visited=None):
    if visited is None:
        visited = set()
    visited.add(start)
    print(start, end=' ')

    for neighbor in graph[start]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)

# Iterative DFS
def dfs_iterative(graph, start):
    visited = set()
    stack = [start]
    order = []

    while stack:
        node = stack.pop()
        if node not in visited:
            visited.add(node)
            order.append(node)
            for neighbor in reversed(graph[node]):
                stack.append(neighbor)
    return order`,
          cpp: `void dfs(unordered_map<char, vector<char>>& graph,
         char node, unordered_set<char>& visited) {
    visited.insert(node);
    cout << node << " ";

    for (char neighbor : graph[node]) {
        if (visited.find(neighbor) == visited.end()) {
            dfs(graph, neighbor, visited);
        }
    }
}

// Iterative
vector<char> dfsIterative(unordered_map<char, vector<char>>& graph, char start) {
    unordered_set<char> visited;
    stack<char> s;
    vector<char> order;
    s.push(start);

    while (!s.empty()) {
        char node = s.top(); s.pop();
        if (visited.find(node) == visited.end()) {
            visited.insert(node);
            order.push_back(node);
            for (char n : graph[node]) s.push(n);
        }
    }
    return order;
}`,
          java: `static void dfs(Map<String, List<String>> graph,
                String node, Set<String> visited) {
    visited.add(node);
    System.out.print(node + " ");

    for (String neighbor : graph.get(node)) {
        if (!visited.contains(neighbor)) {
            dfs(graph, neighbor, visited);
        }
    }
}

// Iterative
static List<String> dfsIterative(Map<String, List<String>> graph, String start) {
    Set<String> visited = new HashSet<>();
    Stack<String> stack = new Stack<>();
    List<String> order = new ArrayList<>();
    stack.push(start);

    while (!stack.isEmpty()) {
        String node = stack.pop();
        if (!visited.contains(node)) {
            visited.add(node);
            order.add(node);
            for (String n : graph.get(node)) stack.push(n);
        }
    }
    return order;
}`,
          javascript: `// Recursive DFS
function dfs(graph, node, visited = new Set()) {
  visited.add(node);
  console.log(node);
  for (const neighbor of graph[node]) {
    if (!visited.has(neighbor)) {
      dfs(graph, neighbor, visited);
    }
  }
}

// Iterative DFS
function dfsIterative(graph, start) {
  const visited = new Set();
  const stack = [start];
  const order = [];

  while (stack.length > 0) {
    const node = stack.pop();
    if (!visited.has(node)) {
      visited.add(node);
      order.push(node);
      for (const n of graph[node]) stack.push(n);
    }
  }
  return order;
}`,
        },
      },
    ],
  },
  {
    topicId: "data-structures",
    sections: [
      {
        title: "Stacks & Queues",
        content:
          "A Stack is LIFO (Last-In-First-Out) — think of a stack of plates. A Queue is FIFO (First-In-First-Out) — think of a line at a store. Both have O(1) push/pop or enqueue/dequeue operations.",
        code: {
          python: `# Stack using list
stack = []
stack.append(1)    # push
stack.append(2)
stack.append(3)
top = stack.pop()  # 3 (LIFO)

# Queue using deque
from collections import deque
queue = deque()
queue.append(1)     # enqueue
queue.append(2)
queue.append(3)
front = queue.popleft()  # 1 (FIFO)`,
          cpp: `#include <stack>
#include <queue>
using namespace std;

// Stack
stack<int> s;
s.push(1); s.push(2); s.push(3);
int top = s.top();  // 3
s.pop();            // removes 3

// Queue
queue<int> q;
q.push(1); q.push(2); q.push(3);
int front = q.front(); // 1
q.pop();               // removes 1`,
          java: `import java.util.*;

// Stack
Stack<Integer> stack = new Stack<>();
stack.push(1); stack.push(2); stack.push(3);
int top = stack.pop(); // 3 (LIFO)

// Queue
Queue<Integer> queue = new LinkedList<>();
queue.add(1); queue.add(2); queue.add(3);
int front = queue.poll(); // 1 (FIFO)`,
          javascript: `// Stack using array
const stack = [];
stack.push(1); stack.push(2); stack.push(3);
const top = stack.pop(); // 3 (LIFO)

// Queue using array (simple but shift is O(n))
const queue = [];
queue.push(1); queue.push(2); queue.push(3);
const front = queue.shift(); // 1 (FIFO)

// For performance-critical queues, use a
// linked list or circular buffer implementation`,
        },
      },
      {
        title: "Linked Lists",
        content:
          "A linked list stores elements as nodes, each pointing to the next. Insertion/deletion at the head is O(1), but access by index is O(n) since you must traverse from the head.",
        code: {
          python: `class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class LinkedList:
    def __init__(self):
        self.head = None

    def prepend(self, data):
        new_node = Node(data)
        new_node.next = self.head
        self.head = new_node

    def display(self):
        current = self.head
        while current:
            print(current.data, end=" -> ")
            current = current.next
        print("None")

ll = LinkedList()
ll.prepend(3); ll.prepend(2); ll.prepend(1)
ll.display()  # 1 -> 2 -> 3 -> None`,
          cpp: `struct Node {
    int data;
    Node* next;
    Node(int val) : data(val), next(nullptr) {}
};

class LinkedList {
    Node* head = nullptr;
public:
    void prepend(int val) {
        Node* node = new Node(val);
        node->next = head;
        head = node;
    }

    void display() {
        Node* curr = head;
        while (curr) {
            cout << curr->data << " -> ";
            curr = curr->next;
        }
        cout << "nullptr" << endl;
    }
};`,
          java: `class Node {
    int data;
    Node next;
    Node(int data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    Node head;

    void prepend(int data) {
        Node node = new Node(data);
        node.next = head;
        head = node;
    }

    void display() {
        Node curr = head;
        while (curr != null) {
            System.out.print(curr.data + " -> ");
            curr = curr.next;
        }
        System.out.println("null");
    }
}`,
          javascript: `class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() { this.head = null; }

  prepend(data) {
    const node = new Node(data);
    node.next = this.head;
    this.head = node;
  }

  display() {
    let curr = this.head;
    const parts = [];
    while (curr) {
      parts.push(curr.data);
      curr = curr.next;
    }
    console.log(parts.join(" -> ") + " -> null");
  }
}`,
        },
      },
      {
        title: "Hash Tables",
        content:
          "Hash tables (dictionaries/maps) store key-value pairs using a hash function. Average O(1) for insert, lookup, and delete. Worst case O(n) if many collisions occur. The most commonly used data structure in interviews.",
        code: {
          python: `# Python dict IS a hash table
scores = {}

# Insert - O(1) average
scores["Alice"] = 95
scores["Bob"] = 87

# Lookup - O(1) average
print(scores["Alice"])   # 95
print(scores.get("Eve", 0))  # 0 (default)

# Check existence - O(1)
if "Bob" in scores:
    print("Found Bob!")

# Count frequency pattern
text = "hello world"
freq = {}
for char in text:
    freq[char] = freq.get(char, 0) + 1
print(freq)  # {'h': 1, 'e': 1, 'l': 3, ...}`,
          cpp: `#include <unordered_map>
using namespace std;

unordered_map<string, int> scores;

// Insert - O(1) average
scores["Alice"] = 95;
scores["Bob"] = 87;

// Lookup - O(1) average
cout << scores["Alice"] << endl; // 95

// Check existence
if (scores.count("Bob")) {
    cout << "Found Bob!" << endl;
}

// Count frequency
string text = "hello world";
unordered_map<char, int> freq;
for (char c : text) {
    freq[c]++;
}`,
          java: `import java.util.HashMap;

HashMap<String, Integer> scores = new HashMap<>();

// Insert - O(1) average
scores.put("Alice", 95);
scores.put("Bob", 87);

// Lookup - O(1) average
System.out.println(scores.get("Alice")); // 95
System.out.println(scores.getOrDefault("Eve", 0)); // 0

// Check existence
if (scores.containsKey("Bob")) {
    System.out.println("Found Bob!");
}

// Count frequency
String text = "hello world";
HashMap<Character, Integer> freq = new HashMap<>();
for (char c : text.toCharArray()) {
    freq.merge(c, 1, Integer::sum);
}`,
          javascript: `// Object or Map
const scores = new Map();

// Insert - O(1) average
scores.set("Alice", 95);
scores.set("Bob", 87);

// Lookup - O(1) average
console.log(scores.get("Alice")); // 95

// Check existence
if (scores.has("Bob")) {
  console.log("Found Bob!");
}

// Count frequency
const text = "hello world";
const freq = {};
for (const char of text) {
  freq[char] = (freq[char] || 0) + 1;
}
console.log(freq);`,
        },
      },
    ],
  },
];
