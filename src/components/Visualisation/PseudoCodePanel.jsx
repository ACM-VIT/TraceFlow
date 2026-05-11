import React, { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";

const pseudoCode = {
  linear: [
    "procedure linearSearch(arr, target)",
    "    for i = 0 to length(arr) - 1 do",
    "        if (arr[i] = target) then",
    "            return i // target found at index i",
    "        end if",
    "    end for",
    "    return -1 // target not found",
    "end procedure",
  ],
  binary: [
    "procedure binarySearch(arr, target)",
    "    left = 0",
    "    right = length(arr) - 1",
    "    while (left <= right) do",
    "        mid = (left + right) / 2",
    "        if (arr[mid] = target) then",
    "            return mid",
    "        else if (arr[mid] < target) then",
    "            left = mid + 1",
    "        else",
    "            right = mid - 1",
    "        end if",
    "    end while",
    "    return -1",
    "end procedure",
  ],
  bubble: [
    "procedure bubbleSort(arr)",
    "    n = length(arr)",
    "    for i = 0 to n - 2 do",
    "        for j = 0 to n - i - 2 do",
    "            if (arr[j] > arr[j + 1]) then",
    "                swap arr[j] and arr[j + 1]",
    "            end if",
    "        end for",
    "    end for",
    "end procedure",
  ],
  selection: [
    "procedure selectionSort(arr)",
    "    n = length(arr)",
    "    for i = 0 to n - 2 do",
    "        minIndex = i",
    "        for j = i + 1 to n - 1 do",
    "            if (arr[j] < arr[minIndex]) then",
    "                minIndex = j",
    "            end if",
    "        end for",
    "        swap arr[i] and arr[minIndex]",
    "    end for",
    "end procedure",
  ],
  insertion: [
    "procedure insertionSort(arr)",
    "    n = length(arr)",
    "    for i = 1 to n - 1 do",
    "        key = arr[i]",
    "        j = i - 1",
    "        while (j >= 0 and arr[j] > key) do",
    "            arr[j + 1] = arr[j]",
    "            j = j - 1",
    "        end while",
    "        arr[j + 1] = key",
    "    end for",
    "end procedure",
  ],
  quick: [
    "procedure quickSort(arr, left, right)",
    "  if left < right then",
    "    pivotIndex = partition(arr, left, right)",
    "    quickSort(arr, left, pivotIndex - 1)",
    "    quickSort(arr, pivotIndex + 1, right)",
    "  end if",
    "end procedure",
    "procedure partition(arr, left, right)",
    "  pivot = arr[right]",
    "  i = left - 1",
    "  for j = left to right - 1 do",
    "    if arr[j] < pivot then",
    "      i = i + 1",
    "      swap arr[i] and arr[j]",
    "    end if",
    "  end for",
    "  swap arr[i+1] and arr[right]",
    "  return i + 1",
    "end procedure",
  ],
  merge: [
    "procedure mergeSort(arr, left, right)",
    "  if left < right then",
    "    mid = (left + right) / 2",
    "    mergeSort(arr, left, mid)",
    "    mergeSort(arr, mid + 1, right)",
    "    merge(arr, left, mid, right)",
    "  end if",
    "end procedure",
    "procedure merge(arr, left, mid, right)",
    "  n1 = mid - left + 1",
    "  n2 = right - mid",
    "  create temp arrays L[0..n1-1] and R[0..n2-1]",
    "  copy data to temp arrays",
    "  merge the temp arrays back into arr[left..right]",
    "  copy any remaining elements of L and R",
    "end procedure",
  ],
  queue: [
    "procedure enqueue(queue, value)",
    "  rear = rear + 1",
    "  queue[rear] = value",
    "end procedure",
    "",
    "procedure dequeue(queue)",
    "  if queue is empty then",
    '    return "Queue Underflow"',
    "  value = queue[front]",
    "  front = front + 1",
    "  return value",
    "end procedure",
  ],
  linkedlist: [
    "<Functions for Single Linked Lists>",
    "function insertAtBeginning(value):",
    "  newNode = Node(value)",
    "  newNode.next = head",
    "  head = newNode",
    "end procedure",
    "",
    "function insertAtEnd(value):",
    "  newNode = Node(value)",
    "  if head == null:",
    "    head = newNode",
    "  else:",
    "    traverse to last node",
    "    lastNode.next = newNode",
    "end procedure",
    "",
    "function insertAtIndex(index, value):",
    "  if index == 0:",
    "    insertAtBeginning(value)",
    "  else:",
    "    traverse to (index-1)th node",
    "    newNode = Node(value)",
    "    newNode.next = prev.next",
    "    prev.next = newNode",
    "end procedure",
    "",
    "function deleteFromBeginning():",
    "  if head != null:",
    "    head = head.next",
    "end procedure",
    "",
    "function deleteFromEnd():",
    "  if head == null:",
    "    return",
    "  if head.next == null:",
    "    head = null",
    "  else:",
    "    traverse to second last node",
    "    secondLast.next = null",
    "end procedure",
    "",
    "function deleteAtIndex(index):",
    "  if index == 0:",
    "    deleteFromBeginning()",
    "  else:",
    "    traverse to (index-1)th node",
    "    prev.next = prev.next.next",
    "end procedure",
  ],
  stack: [
    "procedure push(stack, value)",
    "  top = top + 1",
    "  stack[top] = value",
    "end procedure",
    "",
    "procedure pop(stack)",
    "  if stack is empty then",
    '    return "Stack Underflow"',
    "  value = stack[top]",
    "  top = top - 1",
    "  return value",
    "end procedure",
  ],
  doublylinkedlist: [
    "<Functions for Doubly Linked Lists>",
    "structure Node:",
    "  value, next, prev",
    "",
    "function insertAtBeginning(value):",
    "  newNode = Node(value)",
    "  newNode.next = head",
    "  if head != null:",
    "    head.prev = newNode",
    "  head = newNode",
    "end procedure",
    "",
    "function insertAtEnd(value):",
    "  newNode = Node(value)",
    "  if head == null:",
    "    head = newNode",
    "  else:",
    "    traverse to last node",
    "    lastNode.next = newNode",
    "    newNode.prev = lastNode",
    "end procedure",
    "",
    "function deleteFromBeginning():",
    "  if head != null:",
    "    head = head.next",
    "    if head != null:",
    "      head.prev = null",
    "end procedure",
    "",
    "function deleteFromEnd():",
    "  traverse to last node",
    "  lastNode.prev.next = null",
    "end procedure",
  ],
  circularlinkedlist: [
    "<Functions for Circular Linked Lists>",
    "structure Node:",
    "  value, next",
    "",
    "function insertAtBeginning(value):",
    "  newNode = Node(value)",
    "  if head == null:",
    "    head = newNode",
    "    newNode.next = head",
    "  else:",
    "    traverse to last node",
    "    newNode.next = head",
    "    lastNode.next = newNode",
    "    head = newNode",
    "end procedure",
    "",
    "function insertAtEnd(value):",
    "  newNode = Node(value)",
    "  if head == null:",
    "    head = newNode",
    "    newNode.next = head",
    "  else:",
    "    traverse to last node",
    "    lastNode.next = newNode",
    "    newNode.next = head",
    "end procedure",
    "",
    "function deleteFromBeginning():",
    "  if head.next == head:",
    "    head = null",
    "  else:",
    "    traverse to last node",
    "    head = head.next",
    "    lastNode.next = head",
    "end procedure",
  ],
  tortoisehare: [
    "<Code for Tortoise-Hare Problem>",
    "function hasCycle(head):",
    "  tortoise = head",
    "  hare = head",
    "",
    "  while hare != null and hare.next != null:",
    "    tortoise = tortoise.next       // move 1 step",
    "    hare = hare.next.next          // move 2 steps",
    "",
    "    if tortoise == hare:",
    "      return true   // cycle detected!",
    "",
    "  return false       // no cycle",
    "end function",
    "",
    "// To find cycle start:",
    "function findCycleStart(head):",
    "  // After detection, reset one pointer",
    "  tortoise = head",
    "  while tortoise != hare:",
    "    tortoise = tortoise.next",
    "    hare = hare.next",
    "  return tortoise    // cycle start node",
    "end function",
  ],
};

const pythonCode = {
  linear: [
    "def linear_search(arr, target):",
    "    for i in range(len(arr)):",
    "        if arr[i] == target:",
    "            return i",
    "    return -1",
  ],
  binary: [
    "def binary_search(arr, target):",
    "    left, right = 0, len(arr) - 1",
    "    while left <= right:",
    "        mid = (left + right) // 2",
    "        if arr[mid] == target:",
    "            return mid",
    "        elif arr[mid] < target:",
    "            left = mid + 1",
    "        else:",
    "            right = mid - 1",
    "    return -1",
  ],
  bubble: [
    "def bubble_sort(arr):",
    "    n = len(arr)",
    "    for i in range(n - 1):",
    "        for j in range(n - i - 1):",
    "            if arr[j] > arr[j + 1]:",
    "                arr[j], arr[j + 1] = arr[j + 1], arr[j]",
    "    return arr",
  ],
  selection: [
    "def selection_sort(arr):",
    "    n = len(arr)",
    "    for i in range(n - 1):",
    "        min_index = i",
    "        for j in range(i + 1, n):",
    "            if arr[j] < arr[min_index]:",
    "                min_index = j",
    "        arr[i], arr[min_index] = arr[min_index], arr[i]",
    "    return arr",
  ],
  insertion: [
    "def insertion_sort(arr):",
    "    n = len(arr)",
    "    for i in range(1, n):",
    "        key = arr[i]",
    "        j = i - 1",
    "        while j >= 0 and arr[j] > key:",
    "            arr[j + 1] = arr[j]",
    "            j -= 1",
    "        arr[j + 1] = key",
    "    return arr",
  ],
  quick: [
    "def quick_sort(arr, left, right):",
    "    if left < right:",
    "        pivot_index = partition(arr, left, right)",
    "        quick_sort(arr, left, pivot_index - 1)",
    "        quick_sort(arr, pivot_index + 1, right)",
    "    return arr",
    "",
    "def partition(arr, left, right):",
    "    pivot = arr[right]",
    "    i = left - 1",
    "    for j in range(left, right):",
    "        if arr[j] < pivot:",
    "            i += 1",
    "            arr[i], arr[j] = arr[j], arr[i]",
    "    arr[i + 1], arr[right] = arr[right], arr[i + 1]",
    "    return i + 1",
    "//end procedure",
  ],
  merge: [
    "def merge(arr, left, mid, right):",
    "    n1 = mid - left + 1",
    "    n2 = right - mid",
    "    L = arr[left:left + n1]",
    "    R = arr[mid + 1:mid + 1 + n2]",
    "    i = j = 0",
    "    k = left",
    "    while i < n1 and j < n2:",
    "        if L[i] <= R[j]:",
    "            arr[k] = L[i] # place from L",
    "            i += 1",
    "        else:",
    "            arr[k] = R[j] # place from R",
    "            j += 1",
    "        k += 1",
    "    while i < n1:",
    "        arr[k] = L[i] # place rest from L",
    "        i += 1",
    "        k += 1",
    "    while j < n2:",
    "        arr[k] = R[j] # place rest from R",
    "        j += 1",
    "        k += 1",
    "",
    "def merge_sort(arr, left, right):",
    "    if left < right:",
    "        mid = (left + right) // 2",
    "        merge_sort(arr, left, mid)",
    "        merge_sort(arr, mid + 1, right)",
    "        merge(arr, left, mid, right)",
    "    return arr",
  ],
  queue: [
    "def enqueue(queue, rear, value, size):",
    "    if rear[0] == size - 1:",
    '        print("Queue Overflow")',
    "        return",
    "    rear[0] += 1",
    "    queue[rear[0]] = value",
    "",
    "def dequeue(queue, front, rear):",
    "    if front[0] > rear[0]:",
    '        print("Queue Underflow")',
    "        return",
    "    value = queue[front[0]]",
    "    front[0] += 1",
    "    return value",
  ],
  linkedlist: [
    "# <Functions for Single Linked Lists>",
    "class Node:",
    "    def __init__(self, value):",
    "        self.value = value",
    "        self.next = None",
    "",
    "def insert_at_beginning(head, value):",
    "    new_node = Node(value)",
    "    new_node.next = head",
    "    return new_node",
    "",
    "def insert_at_end(head, value):",
    "    new_node = Node(value)",
    "    if not head:",
    "        return new_node",
    "    curr = head",
    "    while curr.next:",
    "        curr = curr.next",
    "    curr.next = new_node",
    "    return head",
    "",
    "def insert_at_index(head, index, value):",
    "    if index == 0:",
    "        return insert_at_beginning(head, value)",
    "    curr = head",
    "    for _ in range(index-1):",
    "        curr = curr.next",
    "    new_node = Node(value)",
    "    new_node.next = curr.next",
    "    curr.next = new_node",
    "    return head",
    "",
    "def delete_from_beginning(head):",
    "    if head:",
    "        return head.next",
    "    return None",
    "",
    "def delete_from_end(head):",
    "    if not head:",
    "        return None",
    "    if not head.next:",
    "        return None",
    "    curr = head",
    "    while curr.next.next:",
    "        curr = curr.next",
    "    curr.next = None",
    "    return head",
    "",
    "def delete_at_index(head, index):",
    "    if index == 0:",
    "        return delete_from_beginning(head)",
    "    curr = head",
    "    for _ in range(index-1):",
    "        curr = curr.next",
    "    curr.next = curr.next.next",
    "    return head",
    "# end of functions",
  ],
  doublylinkedlist: [
    "# <Functions for Doubly Linked Lists>",
    "class DNode:",
    "    def __init__(self, value):",
    "        self.value = value",
    "        self.next = None",
    "        self.prev = None",
    "",
    "def insert_at_beginning(head, value):",
    "    new_node = DNode(value)",
    "    new_node.next = head",
    "    if head:",
    "        head.prev = new_node",
    "    return new_node",
    "",
    "def insert_at_end(head, value):",
    "    new_node = DNode(value)",
    "    if not head:",
    "        return new_node",
    "    curr = head",
    "    while curr.next:",
    "        curr = curr.next",
    "    curr.next = new_node",
    "    new_node.prev = curr",
    "    return head",
    "",
    "def delete_from_beginning(head):",
    "    if head:",
    "        head = head.next",
    "        if head:",
    "            head.prev = None",
    "    return head",
    "",
    "def delete_from_end(head):",
    "    if not head or not head.next:",
    "        return None",
    "    curr = head",
    "    while curr.next:",
    "        curr = curr.next",
    "    curr.prev.next = None",
    "    return head",
    "# end of functions",
  ],
  circularlinkedlist: [
    "# <Functions for Circular Linked Lists>",
    "class Node:",
    "    def __init__(self, value):",
    "        self.value = value",
    "        self.next = None",
    "",
    "def insert_at_beginning(head, value):",
    "    new_node = Node(value)",
    "    if not head:",
    "        new_node.next = new_node",
    "        return new_node",
    "    curr = head",
    "    while curr.next != head:",
    "        curr = curr.next",
    "    new_node.next = head",
    "    curr.next = new_node",
    "    return new_node",
    "",
    "def insert_at_end(head, value):",
    "    new_node = Node(value)",
    "    if not head:",
    "        new_node.next = new_node",
    "        return new_node",
    "    curr = head",
    "    while curr.next != head:",
    "        curr = curr.next",
    "    curr.next = new_node",
    "    new_node.next = head",
    "    return head",
    "",
    "def delete_from_beginning(head):",
    "    if head.next == head:",
    "        return None",
    "    curr = head",
    "    while curr.next != head:",
    "        curr = curr.next",
    "    head = head.next",
    "    curr.next = head",
    "    return head",
    "# end of functions",
  ],
  tortoisehare: [
    "# <Code for Tortoise-Hare Problem>",
    "def has_cycle(head):",
    "    tortoise = head",
    "    hare = head",
    "",
    "    while hare and hare.next:",
    "        tortoise = tortoise.next",
    "        hare = hare.next.next",
    "",
    "        if tortoise == hare:",
    "            return True  # cycle detected",
    "",
    "    return False  # no cycle",
    "",
    "def find_cycle_start(head):",
    "    tortoise = head",
    "    hare = head",
    "    while hare and hare.next:",
    "        tortoise = tortoise.next",
    "        hare = hare.next.next",
    "        if tortoise == hare:",
    "            break",
    "    tortoise = head",
    "    while tortoise != hare:",
    "        tortoise = tortoise.next",
    "        hare = hare.next",
    "    return tortoise  # cycle start",
    "# end function",
  ],
};

const cCode = {
  linear: [
    "int linearSearch(int arr[], int n, int target) {",
    "    for (int i = 0; i < n; i++) {",
    "        if (arr[i] == target)",
    "            return i;",
    "    }",
    "    return -1;",
    "}",
  ],
  binary: [
    "int binarySearch(int arr[], int n, int target) {",
    "    int left = 0, right = n - 1;",
    "    while (left <= right) {",
    "        int mid = left + (right - left) / 2;",
    "        if (arr[mid] == target)",
    "            return mid;",
    "        else if (arr[mid] < target)",
    "            left = mid + 1;",
    "        else",
    "            right = mid - 1;",
    "    }",
    "    return -1;",
    "}",
  ],
  bubble: [
    "void bubbleSort(int arr[], int n) {",
    "    for (int i = 0; i < n - 1; i++) {",
    "        for (int j = 0; j < n - i - 1; j++) {",
    "            if (arr[j] > arr[j + 1]) {",
    "                int temp = arr[j];",
    "                arr[j] = arr[j + 1];",
    "                arr[j + 1] = temp;",
    "            }",
    "        }",
    "    }",
    "    return arr;",
    "}",
  ],
  selection: [
    "void selectionSort(int arr[], int n) {",
    "    for (int i = 0; i < n - 1; i++) {",
    "        int minIndex = i;",
    "        for (int j = i + 1; j < n; j++) {",
    "            if (arr[j] < arr[minIndex])",
    "                minIndex = j;",
    "        }",
    "        int temp = arr[i];",
    "        arr[i] = arr[minIndex];",
    "        arr[minIndex] = temp;",
    "    }",
    "    return arr;",
    "}",
  ],
  insertion: [
    "void insertionSort(int arr[], int n) {",
    "    for (int i = 1; i < n; i++) {",
    "        int key = arr[i];",
    "        int j = i - 1;",
    "        while (j >= 0 && arr[j] > key) {",
    "            arr[j + 1] = arr[j];",
    "            j--;",
    "        }",
    "        arr[j + 1] = key;",
    "    }",
    "    return arr;",
    "}",
  ],
  quick: [
    "int partition(int arr[], int left, int right) {",
    "    int pivot = arr[right];",
    "    int i = left - 1;",
    "    for (int j = left; j < right; j++) {",
    "        if (arr[j] < pivot) {",
    "            i++;",
    "            int temp = arr[i];",
    "            arr[i] = arr[j];",
    "            arr[j] = temp;",
    "        }",
    "    }",
    "    int temp = arr[i + 1];",
    "    arr[i + 1] = arr[right];",
    "    arr[right] = temp;",
    "    return i + 1;",
    "}",
    "void quickSort(int arr[], int left, int right) {",
    "    if (left < right) {",
    "        int pivotIndex = partition(arr, left, right);",
    "        quickSort(arr, left, pivotIndex - 1);",
    "        quickSort(arr, pivotIndex + 1, right);",
    "    }",
    "    return arr;",
    "}",
  ],
  merge: [
    "void merge(int arr[], int left, int mid, int right) {",
    "    int n1 = mid - left + 1;",
    "    int n2 = right - mid;",
    "    int L[n1], R[n2];",
    "    for (int i = 0; i < n1; i++)",
    "        L[i] = arr[left + i];",
    "    for (int j = 0; j < n2; j++)",
    "        R[j] = arr[mid + 1 + j];",
    "    int i = 0, j = 0, k = left;",
    "    while (i < n1 && j < n2) {",
    "        if (L[i] <= R[j])",
    "            arr[k++] = L[i++]; // place from L",
    "        else",
    "            arr[k++] = R[j++]; // place from R",
    "    }",
    "    while (i < n1)",
    "        arr[k++] = L[i++]; // place rest from L",
    "    while (j < n2)",
    "        arr[k++] = R[j++]; // place rest from R",
    "}",
    "void mergeSort(int arr[], int left, int right) {",
    "    if (left < right) {",
    "        int mid = left + (right - left) / 2;",
    "        mergeSort(arr, left, mid);",
    "        mergeSort(arr, mid + 1, right);",
    "        merge(arr, left, mid, right);",
    "    }",
    "    return arr;",
    "}",
  ],
  queue: [
    "void enqueue(int queue[], int *rear, int value, int size) {",
    "    if (*rear == size - 1) {",
    '        printf("Queue Overflow\n");',
    "        return;",
    "    }",
    "    *rear = *rear + 1;",
    "    queue[*rear] = value;",
    "}",
    "",
    "int dequeue(int queue[], int *front, int rear) {",
    "    if (*front > rear) {",
    '        printf("Queue Underflow\n");',
    "        return -1;",
    "    }",
    "    int value = queue[*front];",
    "    *front = *front + 1;",
    "    return value;",
    "}",
  ],
  doublylinkedlist: [
    "// <Functions for Doubly Linked Lists>",
    "struct DNode {",
    "    int value;",
    "    DNode* next;",
    "    DNode* prev;",
    "    DNode(int v) : value(v), next(nullptr), prev(nullptr) {}",
    "};",
    "",
    "void insertAtBeginning(DNode*& head, int value) {",
    "    DNode* newNode = new DNode(value);",
    "    newNode->next = head;",
    "    if (head) head->prev = newNode;",
    "    head = newNode;",
    "}",
    "",
    "void insertAtEnd(DNode*& head, int value) {",
    "    DNode* newNode = new DNode(value);",
    "    if (!head) { head = newNode; return; }",
    "    DNode* curr = head;",
    "    while (curr->next) curr = curr->next;",
    "    curr->next = newNode;",
    "    newNode->prev = curr;",
    "}",
    "",
    "void deleteFromBeginning(DNode*& head) {",
    "    if (head) {",
    "        head = head->next;",
    "        if (head) head->prev = nullptr;",
    "    }",
    "}",
    "",
    "void deleteFromEnd(DNode*& head) {",
    "    if (!head || !head->next) { head = nullptr; return; }",
    "    DNode* curr = head;",
    "    while (curr->next) curr = curr->next;",
    "    curr->prev->next = nullptr;",
    "}",
    "// end of functions",
  ],
  circularlinkedlist: [
    "// <Functions for Circular Linked Lists>",
    "struct Node {",
    "    int value;",
    "    Node* next;",
    "    Node(int v) : value(v), next(nullptr) {}",
    "};",
    "",
    "void insertAtBeginning(Node*& head, int value) {",
    "    Node* newNode = new Node(value);",
    "    if (!head) {",
    "        newNode->next = newNode;",
    "        head = newNode;",
    "        return;",
    "    }",
    "    Node* curr = head;",
    "    while (curr->next != head) curr = curr->next;",
    "    newNode->next = head;",
    "    curr->next = newNode;",
    "    head = newNode;",
    "}",
    "",
    "void insertAtEnd(Node*& head, int value) {",
    "    Node* newNode = new Node(value);",
    "    if (!head) {",
    "        newNode->next = newNode;",
    "        head = newNode;",
    "        return;",
    "    }",
    "    Node* curr = head;",
    "    while (curr->next != head) curr = curr->next;",
    "    curr->next = newNode;",
    "    newNode->next = head;",
    "}",
    "",
    "void deleteFromBeginning(Node*& head) {",
    "    if (head->next == head) { head = nullptr; return; }",
    "    Node* curr = head;",
    "    while (curr->next != head) curr = curr->next;",
    "    head = head->next;",
    "    curr->next = head;",
    "}",
    "// end of functions",
  ],
  tortoisehare: [
    "// <Code for Tortoise-Hare Problem>",
    "bool hasCycle(Node* head) {",
    "    Node* tortoise = head;",
    "    Node* hare = head;",
    "",
    "    while (hare && hare->next) {",
    "        tortoise = tortoise->next;",
    "        hare = hare->next->next;",
    "",
    "        if (tortoise == hare)",
    "            return true;  // cycle detected",
    "    }",
    "    return false;  // no cycle",
    "}",
    "",
    "Node* findCycleStart(Node* head) {",
    "    Node *tortoise = head, *hare = head;",
    "    while (hare && hare->next) {",
    "        tortoise = tortoise->next;",
    "        hare = hare->next->next;",
    "        if (tortoise == hare) break;",
    "    }",
    "    tortoise = head;",
    "    while (tortoise != hare) {",
    "        tortoise = tortoise->next;",
    "        hare = hare->next;",
    "    }",
    "    return tortoise;",
    "}",
    "// end function",
  ],
  linkedlist: [
    "// <Functions for Single Linked Lists>",
    "struct Node {",
    "    int value;",
    "    struct Node* next;",
    "};",
    "",
    "struct Node* insertAtBeginning(struct Node* head, int value) {",
    "    struct Node* newNode = malloc(sizeof(struct Node));",
    "    newNode->value = value;",
    "    newNode->next = head;",
    "    return newNode;",
    "}",
    "",
    "struct Node* insertAtEnd(struct Node* head, int value) {",
    "    struct Node* newNode = malloc(sizeof(struct Node));",
    "    newNode->value = value;",
    "    newNode->next = NULL;",
    "    if (!head) return newNode;",
    "    struct Node* curr = head;",
    "    while (curr->next) curr = curr->next;",
    "    curr->next = newNode;",
    "    return head;",
    "}",
    "",
    "struct Node* insertAtIndex(struct Node* head, int index, int value) {",
    "    if (index == 0) return insertAtBeginning(head, value);",
    "    struct Node* curr = head;",
    "    for (int i = 0; i < index-1; i++) curr = curr->next;",
    "    struct Node* newNode = malloc(sizeof(struct Node));",
    "    newNode->value = value;",
    "    newNode->next = curr->next;",
    "    curr->next = newNode;",
    "    return head;",
    "}",
    "",
    "struct Node* deleteFromBeginning(struct Node* head) {",
    "    if (head) return head->next;",
    "    return NULL;",
    "}",
    "",
    "struct Node* deleteFromEnd(struct Node* head) {",
    "    if (!head) return NULL;",
    "    if (!head->next) return NULL;",
    "    struct Node* curr = head;",
    "    while (curr->next->next) curr = curr->next;",
    "    curr->next = NULL;",
    "    return head;",
    "}",
    "",
    "struct Node* deleteAtIndex(struct Node* head, int index) {",
    "    if (index == 0) return deleteFromBeginning(head);",
    "    struct Node* curr = head;",
    "    for (int i = 0; i < index-1; i++) curr = curr->next;",
    "    curr->next = curr->next->next;",
    "    return head;",
    "}",
    "// end of functions",
  ],
};

const cppCode = {
  linear: [
    "int linearSearch(vector<int>& arr, int target) {",
    "    for (int i = 0; i < arr.size(); i++) {",
    "        if (arr[i] == target)",
    "            return i;",
    "    }",
    "    return -1;",
    "}",
  ],
  binary: [
    "int binarySearch(vector<int>& arr, int target) {",
    "    int left = 0, right = arr.size() - 1;",
    "    while (left <= right) {",
    "        int mid = left + (right - left) / 2;",
    "        if (arr[mid] == target)",
    "            return mid;",
    "        else if (arr[mid] < target)",
    "            left = mid + 1;",
    "        else",
    "            right = mid - 1;",
    "    }",
    "    return -1;",
    "}",
  ],
  bubble: [
    "void bubbleSort(vector<int>& arr) {",
    "    int n = arr.size();",
    "    for (int i = 0; i < n - 1; i++) {",
    "        for (int j = 0; j < n - i - 1; j++) {",
    "            if (arr[j] > arr[j + 1]) {",
    "                swap(arr[j], arr[j + 1]);",
    "            }",
    "        }",
    "    }",
    "    return arr;",
    "}",
  ],
  selection: [
    "void selectionSort(vector<int>& arr) {",
    "    int n = arr.size();",
    "    for (int i = 0; i < n - 1; i++) {",
    "        int minIndex = i;",
    "        for (int j = i + 1; j < n; j++) {",
    "            if (arr[j] < arr[minIndex])",
    "                minIndex = j;",
    "        }",
    "        swap(arr[i], arr[minIndex]);",
    "    }",
    "    return arr;",
    "}",
  ],
  insertion: [
    "void insertionSort(vector<int>& arr) {",
    "    int n = arr.size();",
    "    for (int i = 1; i < n; i++) {",
    "        int key = arr[i];",
    "        int j = i - 1;",
    "        while (j >= 0 && arr[j] > key) {",
    "            arr[j + 1] = arr[j];",
    "            j--;",
    "        }",
    "        arr[j + 1] = key;",
    "    }",
    "    return arr;",
    "}",
  ],
  quick: [
    "int partition(vector<int>& arr, int left, int right) {",
    "    int pivot = arr[right];",
    "    int i = left - 1;",
    "    for (int j = left; j < right; j++) {",
    "        if (arr[j] < pivot) {",
    "            i++;",
    "            swap(arr[i], arr[j]);",
    "        }",
    "    }",
    "    swap(arr[i + 1], arr[right]);",
    "    return i + 1;",
    "}",
    "void quickSort(vector<int>& arr, int left, int right) {",
    "    if (left < right) {",
    "        int pivotIndex = partition(arr, left, right);",
    "        quickSort(arr, left, pivotIndex - 1);",
    "        quickSort(arr, pivotIndex + 1, right);",
    "    }",
    "    return arr;",
    "}",
  ],
  merge: [
    "void merge(vector<int>& arr, int left, int mid, int right) {",
    "    int n1 = mid - left + 1;",
    "    int n2 = right - mid;",
    "    vector<int> L(n1), R(n2);",
    "    for (int i = 0; i < n1; i++)",
    "        L[i] = arr[left + i];",
    "    for (int j = 0; j < n2; j++)",
    "        R[j] = arr[mid + 1 + j];",
    "    int i = 0, j = 0, k = left;",
    "    while (i < n1 && j < n2) {",
    "        if (L[i] <= R[j])",
    "            arr[k++] = L[i++]; // place from L",
    "        else",
    "            arr[k++] = R[j++]; // place from R",
    "    }",
    "    while (i < n1)",
    "        arr[k++] = L[i++]; // place rest from L",
    "    while (j < n2)",
    "        arr[k++] = R[j++]; // place rest from R",
    "}",
    "void mergeSort(vector<int>& arr, int left, int right) {",
    "    if (left < right) {",
    "        int mid = left + (right - left) / 2;",
    "        mergeSort(arr, left, mid);",
    "        mergeSort(arr, mid + 1, right);",
    "        merge(arr, left, mid, right);",
    "    }",
    "    return arr;",
    "}",
  ],
  queue: [
    "void enqueue(int queue[], int &rear, int value, int size) {",
    "    if (rear == size - 1) {",
    '        cout << "Queue Overflow" << endl;',
    "        return;",
    "    }",
    "    rear++;",
    "    queue[rear] = value;",
    "}",
    "",
    "int dequeue(int queue[], int &front, int rear) {",
    "    if (front > rear) {",
    '        cout << "Queue Underflow" << endl;',
    "        return -1;",
    "    }",
    "    int value = queue[front];",
    "    front++;",
    "    return value;",
    "}",
  ],
  linkedlist: [
    "// <Functions for Single Linked Lists>",
    "struct Node {",
    "    int value;",
    "    Node* next;",
    "};",
    "",
    "Node* insertAtBeginning(Node* head, int value) {",
    "    Node* newNode = new Node;",
    "    newNode->value = value;",
    "    newNode->next = head;",
    "    return newNode;",
    "}",
    "",
    "Node* insertAtEnd(Node* head, int value) {",
    "    Node* newNode = new Node;",
    "    newNode->value = value;",
    "    newNode->next = nullptr;",
    "    if (!head) return newNode;",
    "    Node* curr = head;",
    "    while (curr->next) curr = curr->next;",
    "    curr->next = newNode;",
    "    return head;",
    "}",
    "",
    "Node* insertAtIndex(Node* head, int index, int value) {",
    "    if (index == 0) return insertAtBeginning(head, value);",
    "    Node* curr = head;",
    "    for (int i = 0; i < index-1; i++) curr = curr->next;",
    "    Node* newNode = new Node;",
    "    newNode->value = value;",
    "    newNode->next = curr->next;",
    "    curr->next = newNode;",
    "    return head;",
    "}",
    "",
    "Node* deleteFromBeginning(Node* head) {",
    "    if (head) return head->next;",
    "    return nullptr;",
    "}",
    "",
    "Node* deleteFromEnd(Node* head) {",
    "    if (!head) return nullptr;",
    "    if (!head->next) return nullptr;",
    "    Node* curr = head;",
    "    while (curr->next->next) curr = curr->next;",
    "    curr->next = nullptr;",
    "    return head;",
    "}",
    "",
    "Node* deleteAtIndex(Node* head, int index) {",
    "    if (index == 0) return deleteFromBeginning(head);",
    "    Node* curr = head;",
    "    for (int i = 0; i < index-1; i++) curr = curr->next;",
    "    curr->next = curr->next->next;",
    "    return head;",
    "}",
    "// end of functions",
  ],
  doublylinkedlist: [
    "// <Functions for Doubly Linked Lists>",
    "struct DNode {",
    "    int value;",
    "    DNode* next;",
    "    DNode* prev;",
    "    DNode(int v) : value(v), next(nullptr), prev(nullptr) {}",
    "};",
    "",
    "void insertAtBeginning(DNode*& head, int value) {",
    "    DNode* newNode = new DNode(value);",
    "    newNode->next = head;",
    "    if (head) head->prev = newNode;",
    "    head = newNode;",
    "}",
    "",
    "void insertAtEnd(DNode*& head, int value) {",
    "    DNode* newNode = new DNode(value);",
    "    if (!head) { head = newNode; return; }",
    "    DNode* curr = head;",
    "    while (curr->next) curr = curr->next;",
    "    curr->next = newNode;",
    "    newNode->prev = curr;",
    "}",
    "",
    "void deleteFromBeginning(DNode*& head) {",
    "    if (head) {",
    "        head = head->next;",
    "        if (head) head->prev = nullptr;",
    "    }",
    "}",
    "",
    "void deleteFromEnd(DNode*& head) {",
    "    if (!head || !head->next) { head = nullptr; return; }",
    "    DNode* curr = head;",
    "    while (curr->next) curr = curr->next;",
    "    curr->prev->next = nullptr;",
    "}",
    "// end of functions",
  ],
  circularlinkedlist: [
    "// <Functions for Circular Linked Lists>",
    "struct Node {",
    "    int value;",
    "    Node* next;",
    "    Node(int v) : value(v), next(nullptr) {}",
    "};",
    "",
    "void insertAtBeginning(Node*& head, int value) {",
    "    Node* newNode = new Node(value);",
    "    if (!head) {",
    "        newNode->next = newNode;",
    "        head = newNode;",
    "        return;",
    "    }",
    "    Node* curr = head;",
    "    while (curr->next != head) curr = curr->next;",
    "    newNode->next = head;",
    "    curr->next = newNode;",
    "    head = newNode;",
    "}",
    "",
    "void insertAtEnd(Node*& head, int value) {",
    "    Node* newNode = new Node(value);",
    "    if (!head) {",
    "        newNode->next = newNode;",
    "        head = newNode;",
    "        return;",
    "    }",
    "    Node* curr = head;",
    "    while (curr->next != head) curr = curr->next;",
    "    curr->next = newNode;",
    "    newNode->next = head;",
    "}",
    "",
    "void deleteFromBeginning(Node*& head) {",
    "    if (head->next == head) { head = nullptr; return; }",
    "    Node* curr = head;",
    "    while (curr->next != head) curr = curr->next;",
    "    head = head->next;",
    "    curr->next = head;",
    "}",
    "// end of functions",
  ],
  tortoisehare: [
    "// <Code for Tortoise-Hare Problem>",
    "bool hasCycle(Node* head) {",
    "    Node* tortoise = head;",
    "    Node* hare = head;",
    "",
    "    while (hare && hare->next) {",
    "        tortoise = tortoise->next;",
    "        hare = hare->next->next;",
    "",
    "        if (tortoise == hare)",
    "            return true;  // cycle detected",
    "    }",
    "    return false;  // no cycle",
    "}",
    "",
    "Node* findCycleStart(Node* head) {",
    "    Node *tortoise = head, *hare = head;",
    "    while (hare && hare->next) {",
    "        tortoise = tortoise->next;",
    "        hare = hare->next->next;",
    "        if (tortoise == hare) break;",
    "    }",
    "    tortoise = head;",
    "    while (tortoise != hare) {",
    "        tortoise = tortoise->next;",
    "        hare = hare->next;",
    "    }",
    "    return tortoise;",
    "}",
    "// end function",
  ],
};

const javaCode = {
  linear: [
    "int linearSearch(int[] arr, int target) {",
    "    for (int i = 0; i < arr.length; i++) {",
    "        if (arr[i] == target)",
    "            return i;",
    "    }",
    "    return -1;",
    "}",
  ],
  binary: [
    "int binarySearch(int[] arr, int target) {",
    "    int left = 0, right = arr.length - 1;",
    "    while (left <= right) {",
    "        int mid = left + (right - left) / 2;",
    "        if (arr[mid] == target)",
    "            return mid;",
    "        else if (arr[mid] < target)",
    "            left = mid + 1;",
    "        else",
    "            right = mid - 1;",
    "    }",
    "    return -1;",
    "}",
  ],
  bubble: [
    "void bubbleSort(int[] arr) {",
    "    int n = arr.length;",
    "    for (int i = 0; i < n - 1; i++) {",
    "        for (int j = 0; j < n - i - 1; j++) {",
    "            if (arr[j] > arr[j + 1]) {",
    "                int temp = arr[j];",
    "                arr[j] = arr[j + 1];",
    "                arr[j + 1] = temp;",
    "            }",
    "        }",
    "    }",
    "    return arr;",
    "}",
  ],
  selection: [
    "void selectionSort(int[] arr) {",
    "    int n = arr.length;",
    "    for (int i = 0; i < n - 1; i++) {",
    "        int minIndex = i;",
    "        for (int j = i + 1; j < n; j++) {",
    "            if (arr[j] < arr[minIndex])",
    "                minIndex = j;",
    "        }",
    "        int temp = arr[i];",
    "        arr[i] = arr[minIndex];",
    "        arr[minIndex] = temp;",
    "    }",
    "    return arr;",
    "}",
  ],
  insertion: [
    "void insertionSort(int[] arr) {",
    "    int n = arr.length;",
    "    for (int i = 1; i < n; i++) {",
    "        int key = arr[i];",
    "        int j = i - 1;",
    "        while (j >= 0 && arr[j] > key) {",
    "            arr[j + 1] = arr[j];",
    "            j--;",
    "        }",
    "        arr[j + 1] = key;",
    "    }",
    "    return arr;",
    "}",
  ],
  quick: [
    "int partition(int[] arr, int left, int right) {",
    "    int pivot = arr[right];",
    "    int i = left - 1;",
    "    for (int j = left; j < right; j++) {",
    "        if (arr[j] < pivot) {",
    "            i++;",
    "            int temp = arr[i];",
    "            arr[i] = arr[j];",
    "            arr[j] = temp;",
    "        }",
    "    }",
    "    int temp = arr[i + 1];",
    "    arr[i + 1] = arr[right];",
    "    arr[right] = temp;",
    "    return i + 1;",
    "}",
    "void quickSort(int[] arr, int left, int right) {",
    "    if (left < right) {",
    "        int pivotIndex = partition(arr, left, right);",
    "        quickSort(arr, left, pivotIndex - 1);",
    "        quickSort(arr, pivotIndex + 1, right);",
    "    }",
    "    return arr;",
    "}",
  ],
  merge: [
    "void merge(int[] arr, int left, int mid, int right) {",
    "    int n1 = mid - left + 1;",
    "    int n2 = right - mid;",
    "    int[] L = new int[n1];",
    "    int[] R = new int[n2];",
    "    for (int i = 0; i < n1; i++)",
    "        L[i] = arr[left + i];",
    "    for (int j = 0; j < n2; j++)",
    "        R[j] = arr[mid + 1 + j];",
    "    int i = 0, j = 0, k = left;",
    "    while (i < n1 && j < n2) {",
    "        if (L[i] <= R[j])",
    "            arr[k++] = L[i++]; // place from L",
    "        else",
    "            arr[k++] = R[j++]; // place from R",
    "    }",
    "    while (i < n1)",
    "        arr[k++] = L[i++]; // place rest from L",
    "    while (j < n2)",
    "        arr[k++] = R[j++]; // place rest from R",
    "}",
    "void mergeSort(int[] arr, int left, int right) {",
    "    if (left < right) {",
    "        int mid = left + (right - left) / 2;",
    "        mergeSort(arr, left, mid);",
    "        mergeSort(arr, mid + 1, right);",
    "        merge(arr, left, mid, right);",
    "    }",
    "    return arr;",
    "}",
  ],
  queue: [
    "void enqueue(int[] queue, int[] rear, int value, int size) {",
    "    if (rear[0] == size - 1) {",
    '        System.out.println("Queue Overflow");',
    "        return;",
    "    }",
    "    rear[0]++;",
    "    queue[rear[0]] = value;",
    "}",
    "",
    "int dequeue(int[] queue, int[] front, int rear) {",
    "    if (front[0] > rear) {",
    '        System.out.println("Queue Underflow");',
    "        return -1;",
    "    }",
    "    int value = queue[front[0]];",
    "    front[0]++;",
    "    return value;",
    "}",
  ],
  linkedlist: [
    "// <Functions for Single Linked Lists>",
    "class Node {",
    "    int value;",
    "    Node next;",
    "    Node(int value) { this.value = value; this.next = null; }",
    "}",
    "",
    "Node insertAtBeginning(Node head, int value) {",
    "    Node newNode = new Node(value);",
    "    newNode.next = head;",
    "    return newNode;",
    "}",
    "",
    "Node insertAtEnd(Node head, int value) {",
    "    Node newNode = new Node(value);",
    "    if (head == null) return newNode;",
    "    Node curr = head;",
    "    while (curr.next != null) curr = curr.next;",
    "    curr.next = newNode;",
    "    return head;",
    "}",
    "",
    "Node insertAtIndex(Node head, int index, int value) {",
    "    if (index == 0) return insertAtBeginning(head, value);",
    "    Node curr = head;",
    "    for (int i = 0; i < index-1; i++) curr = curr.next;",
    "    Node newNode = new Node(value);",
    "    newNode.next = curr.next;",
    "    curr.next = newNode;",
    "    return head;",
    "}",
    "",
    "Node deleteFromBeginning(Node head) {",
    "    if (head != null) return head.next;",
    "    return null;",
    "}",
    "",
    "Node deleteFromEnd(Node head) {",
    "    if (head == null) return null;",
    "    if (head.next == null) return null;",
    "    Node curr = head;",
    "    while (curr.next.next != null) curr = curr.next;",
    "    curr.next = null;",
    "    return head;",
    "}",
    "",
    "Node deleteAtIndex(Node head, int index) {",
    "    if (index == 0) return deleteFromBeginning(head);",
    "    Node curr = head;",
    "    for (int i = 0; i < index-1; i++) curr = curr.next;",
    "    curr.next = curr.next.next;",
    "    return head;",
    "}",
    "// end of functions",
  ],
  doublylinkedlist: [
    "// <Functions for Doubly Linked Lists>",
    "class DNode {",
    "    int value;",
    "    DNode next, prev;",
    "    DNode(int v) { value = v; next = null; prev = null; }",
    "}",
    "",
    "void insertAtBeginning(int value) {",
    "    DNode newNode = new DNode(value);",
    "    newNode.next = head;",
    "    if (head != null) head.prev = newNode;",
    "    head = newNode;",
    "}",
    "",
    "void insertAtEnd(int value) {",
    "    DNode newNode = new DNode(value);",
    "    if (head == null) { head = newNode; return; }",
    "    DNode curr = head;",
    "    while (curr.next != null) curr = curr.next;",
    "    curr.next = newNode;",
    "    newNode.prev = curr;",
    "}",
    "",
    "void deleteFromBeginning() {",
    "    if (head != null) {",
    "        head = head.next;",
    "        if (head != null) head.prev = null;",
    "    }",
    "}",
    "",
    "void deleteFromEnd() {",
    "    if (head == null || head.next == null) { head = null; return; }",
    "    DNode curr = head;",
    "    while (curr.next != null) curr = curr.next;",
    "    curr.prev.next = null;",
    "}",
    "// end of functions",
  ],
  circularlinkedlist: [
    "// <Functions for Circular Linked Lists>",
    "class Node {",
    "    int value;",
    "    Node next;",
    "    Node(int v) { value = v; next = null; }",
    "}",
    "",
    "void insertAtBeginning(int value) {",
    "    Node newNode = new Node(value);",
    "    if (head == null) {",
    "        newNode.next = newNode;",
    "        head = newNode;",
    "        return;",
    "    }",
    "    Node curr = head;",
    "    while (curr.next != head) curr = curr.next;",
    "    newNode.next = head;",
    "    curr.next = newNode;",
    "    head = newNode;",
    "}",
    "",
    "void insertAtEnd(int value) {",
    "    Node newNode = new Node(value);",
    "    if (head == null) {",
    "        newNode.next = newNode;",
    "        head = newNode;",
    "        return;",
    "    }",
    "    Node curr = head;",
    "    while (curr.next != head) curr = curr.next;",
    "    curr.next = newNode;",
    "    newNode.next = head;",
    "}",
    "",
    "void deleteFromBeginning() {",
    "    if (head.next == head) { head = null; return; }",
    "    Node curr = head;",
    "    while (curr.next != head) curr = curr.next;",
    "    head = head.next;",
    "    curr.next = head;",
    "}",
    "// end of functions",
  ],
  tortoisehare: [
    "// <Code for Tortoise-Hare Problem>",
    "boolean hasCycle(Node head) {",
    "    Node tortoise = head;",
    "    Node hare = head;",
    "",
    "    while (hare != null && hare.next != null) {",
    "        tortoise = tortoise.next;",
    "        hare = hare.next.next;",
    "",
    "        if (tortoise == hare)",
    "            return true;  // cycle detected",
    "    }",
    "    return false;  // no cycle",
    "}",
    "",
    "Node findCycleStart(Node head) {",
    "    Node tortoise = head, hare = head;",
    "    while (hare != null && hare.next != null) {",
    "        tortoise = tortoise.next;",
    "        hare = hare.next.next;",
    "        if (tortoise == hare) break;",
    "    }",
    "    tortoise = head;",
    "    while (tortoise != hare) {",
    "        tortoise = tortoise.next;",
    "        hare = hare.next;",
    "    }",
    "    return tortoise;",
    "}",
    "// end function",
  ],
};

// Highlight logic function for all languages/algorithms
function shouldHighlight({ language, algorithm, currentStep, index, code }) {
  if (!algorithm || !currentStep) return index === 0;
  const id = algorithm.id;
  // Pseudo Code (original logic)
  if (language === "Pseudo Code") {
    if (id === "linear") {
      if (currentStep.description?.startsWith("Iterating index"))
        return index === 1;
      if (currentStep.description?.startsWith("Checking element"))
        return index === 2;
      if (currentStep.found && currentStep.description?.includes("Found"))
        return index === 3;
      if (currentStep.comparison === "Match found!") return index === 3;
      if (currentStep.comparison === "Element not found") return index === 6;
      if (currentStep.description?.startsWith("Starting Linear Search"))
        return index === 0;
      if (
        currentStep.description?.startsWith("Linear Search Complete!") ||
        currentStep.notFound ||
        currentStep.found ||
        currentStep.description?.includes("not found in array")
      )
        return index === code.length - 1;
      if (!currentStep || Object.keys(currentStep).length === 0)
        return index === 0;
    }
    if (id === "binary") {
      if (currentStep.description?.startsWith("Starting Binary Search"))
        return index === 0;
      if (currentStep.description?.startsWith("Setting search range"))
        return index === 3;
      if (currentStep.description?.startsWith("Comparing")) return index === 5;
      if (
        currentStep.description?.includes("Found") ||
        currentStep.comparison === "Match found!"
      )
        return index === 6;
      if (
        currentStep.description?.includes("search right half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate left half"))
      )
        return index === 7 || index === 8;
      if (
        currentStep.description?.includes("search left half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate right half"))
      )
        return index === 9 || index === 10;
      if (
        currentStep.comparison ===
        "Element not found - search space exhausted" ||
        currentStep.description?.includes("not found in array") ||
        currentStep.description?.startsWith("Binary Search Complete!") ||
        currentStep.notFound ||
        currentStep.found
      )
        return index === code.length - 1;
      if (!currentStep || Object.keys(currentStep).length === 0)
        return index === 0;
    }
    if (id === "bubble") {
      if (currentStep.description?.startsWith("Starting i loop iteration"))
        return index === 2;
      if (currentStep.description?.startsWith("Comparing elements"))
        return index === 3 || index === 4;
      if (currentStep.swapped) return index === 5;
      if (currentStep.description?.startsWith("Starting Bubble Sort"))
        return index === 0;
      if (
        currentStep.description?.startsWith("Bubble Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return index === code.length - 1;
      if (!currentStep || Object.keys(currentStep).length === 0)
        return index === 0;
    }
    if (id === "selection") {
      if (currentStep.description?.startsWith("Finding minimum element"))
        return index === 2;
      if (currentStep.description?.startsWith("Comparing element"))
        return index === 4 || index === 5;
      if (currentStep.description?.startsWith("Found new minimum"))
        return index === 6;
      if (currentStep.swapped) return index === 9;
      if (currentStep.description?.startsWith("Starting Selection Sort"))
        return index === 0;
      if (
        currentStep.description?.startsWith("Selection Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return index === code.length - 1;
      if (!currentStep || Object.keys(currentStep).length === 0)
        return index === 0;
    }
    if (id === "insertion") {
      if (currentStep.description?.startsWith("Extracting element"))
        return index === 2 || index === 3 || index === 4;
      if (currentStep.description?.startsWith("Comparing"))
        return index === 5 || index === 6;
      if (currentStep.shiftingAndInserting) return index === 7;
      if (currentStep.insertionComplete) return index === 8;
      if (currentStep.description?.startsWith("Starting Insertion Sort"))
        return index === 0;
      if (
        currentStep.description?.startsWith("Insertion Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return index === code.length - 1;
      if (!currentStep || Object.keys(currentStep).length === 0)
        return index === 0;
    }
    if (id === "quick") {
      if (currentStep.description?.startsWith("Starting Quick Sort"))
        return index === 0;
      if (currentStep.description?.startsWith("Partitioning"))
        return index === 7 || index === 8;
      if (currentStep.description?.includes("base case")) return index === 1;
      if (currentStep.description?.includes("recursive call left"))
        return index === 3;
      if (currentStep.description?.includes("recursive call right"))
        return index === 4;
      if (currentStep.comparing) return index === 10 || index === 11;
      if (currentStep.swapped) return index === 13;
      if (
        currentStep.pivotPlaced ||
        (currentStep.description &&
          /Element at index \d+ is in correct position/.test(
            currentStep.description,
          ))
      )
        return index === 16;
      if (
        currentStep.description?.startsWith("Quick Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return index === code.length - 1;
      if (currentStep.sorted) return index === code.length - 1;
      if (!currentStep || Object.keys(currentStep).length === 0)
        return index === 0;
    }
    if (id === "merge") {
      if (currentStep.description?.startsWith("Starting Merge Sort"))
        return index === 0;
      if (currentStep.description?.includes("Splitting subarray"))
        return [1, 2, 3, 4].includes(index);
      if (currentStep.description?.includes("Merging subarrays"))
        return index === 5 || index === 6;
      if (currentStep.description?.includes("Comparing")) return index === 13;
      if (currentStep.description?.includes("Placed")) return index === 14;
      if (
        currentStep.description?.startsWith("Merge Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return index === code.length - 1;
      if (!currentStep || Object.keys(currentStep).length === 0)
        return index === 0;
    }
    if (id === "queue") {
      if (currentStep.description?.startsWith("Enqueue"))
        return index >= 0 && index <= 3;
      if (currentStep.description?.startsWith("Dequeue"))
        return index >= 5 && index <= 12;
      if (currentStep.description?.startsWith("Queue Overflow"))
        return code[index].includes("Queue Overflow");
      if (currentStep.description?.startsWith("Queue Underflow"))
        return code[index].includes("Queue Underflow");
    }
    if (id === "linkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 1 && index <= 5;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 7 && index <= 14;
      if (currentStep.description?.startsWith("Insert at index"))
        return index >= 16 && index <= 24;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 26 && index <= 29;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 31 && index <= 39;
      if (currentStep.description?.startsWith("Delete at index"))
        return index >= 41 && index <= 47;
    }
    if (id === "doublylinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 4 && index <= 10;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 12 && index <= 20;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 22 && index <= 27;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 29 && index <= 32;
    }
    if (id === "circularlinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 4 && index <= 14;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 16 && index <= 25;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 27 && index <= 34;
    }
    if (id === "tortoisehare") {
      return index >= 0 && index < code.length;
    }
  }
  // Python
  if (language === "Python") {
    if (id === "linear") {
      if (currentStep.description?.startsWith("Iterating index"))
        return code[index].includes("for i in range");
      if (currentStep.description?.startsWith("Checking element"))
        return code[index].includes("if arr[i] == target");
      if (currentStep.found && currentStep.description?.includes("Found"))
        return code[index].includes("return i");
      if (currentStep.comparison === "Element not found")
        return code[index].includes("return -1");
      if (currentStep.description?.startsWith("Starting Linear Search"))
        return code[index].includes("def linear_search");
      if (
        currentStep.description?.startsWith("Linear Search Complete!") ||
        currentStep.notFound ||
        currentStep.found ||
        currentStep.description?.includes("not found in array")
      )
        return code[index].includes("//end procedure");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("def linear_search");
    }
    if (id === "binary") {
      if (currentStep.description?.startsWith("Starting Binary Search"))
        return code[index].includes("def binary_search");
      if (currentStep.description?.startsWith("Setting search range"))
        return code[index].includes("while left <= right:");
      if (currentStep.description?.startsWith("Comparing"))
        return code[index].includes("if arr[mid] == target:");
      if (
        currentStep.description?.includes("Found") ||
        currentStep.comparison === "Match found!"
      )
        return code[index].includes("return mid");
      if (
        currentStep.description?.includes("search right half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate left half"))
      )
        return code[index].includes("left = mid + 1");
      if (
        currentStep.description?.includes("search left half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate right half"))
      )
        return code[index].includes("right = mid - 1");
      if (
        currentStep.comparison ===
        "Element not found - search space exhausted" ||
        currentStep.description?.includes("not found in array") ||
        currentStep.description?.startsWith("Binary Search Complete!") ||
        currentStep.notFound ||
        currentStep.found
      )
        return code[index].includes("//end procedure");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("def binary_search");
    }
    if (id === "bubble") {
      if (currentStep.description?.startsWith("Starting i loop iteration"))
        return code[index].includes("for i in range");
      if (currentStep.description?.startsWith("Comparing elements"))
        return code[index].includes("if arr[j] > arr[j + 1]");
      if (currentStep.swapped)
        return code[index].includes("arr[j], arr[j + 1] = arr[j + 1], arr[j]");
      if (currentStep.description?.startsWith("Starting Bubble Sort"))
        return code[index].includes("def bubble_sort");
      if (
        currentStep.description?.startsWith("Bubble Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("def bubble_sort");
    }
    if (id === "selection") {
      if (currentStep.description?.startsWith("Finding minimum element"))
        return code[index].includes("min_index = i");
      if (currentStep.description?.startsWith("Comparing element"))
        return code[index].includes("if arr[j] < arr[min_index]");
      if (currentStep.description?.startsWith("Found new minimum"))
        return code[index].includes("min_index = j");
      if (currentStep.swapped)
        return code[index].includes(
          "arr[i], arr[min_index] = arr[min_index], arr[i]",
        );
      if (currentStep.description?.startsWith("Starting Selection Sort"))
        return code[index].includes("def selection_sort");
      if (
        currentStep.description?.startsWith("Selection Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("def selection_sort");
    }
    if (id === "insertion") {
      if (currentStep.description?.startsWith("Extracting element"))
        return (
          code[index].includes("key = arr[i]") ||
          code[index].includes("j = i - 1")
        );
      if (currentStep.description?.startsWith("Comparing"))
        return code[index].includes("while j >= 0 and arr[j] > key:");
      if (currentStep.shiftingAndInserting)
        return code[index].includes("arr[j + 1] = arr[j]");
      if (currentStep.insertionComplete)
        return code[index].includes("arr[j + 1] = key");
      if (currentStep.description?.startsWith("Starting Insertion Sort"))
        return code[index].includes("def insertion_sort");
      if (
        currentStep.description?.startsWith("Insertion Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("def insertion_sort");
    }
    if (id === "quick") {
      if (currentStep.description?.startsWith("Starting Quick Sort"))
        return code[index].includes("def quick_sort");
      if (currentStep.description?.startsWith("Partitioning"))
        return code[index].includes("def partition");
      if (currentStep.description?.includes("base case"))
        return code[index].includes("if left < right:");
      if (currentStep.description?.includes("recursive call left"))
        return code[index].includes("quick_sort(arr, left, pivot_index - 1)");
      if (currentStep.description?.includes("recursive call right"))
        return code[index].includes("quick_sort(arr, pivot_index + 1, right)");
      if (currentStep.comparing)
        return code[index].includes("if arr[j] < pivot:");
      if (currentStep.swapped)
        return code[index].includes("arr[i], arr[j] = arr[j], arr[i]");
      if (
        currentStep.pivotPlaced ||
        (currentStep.description &&
          /Element at index \d+ is in correct position/.test(
            currentStep.description,
          ))
      )
        return code[index].includes(
          "arr[i + 1], arr[right] = arr[right], arr[i + 1]",
        );
      if (
        currentStep.description?.startsWith("Quick Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (currentStep.sorted) return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("def quick_sort");
    }
    if (id === "merge") {
      if (currentStep.description?.startsWith("Starting Merge Sort"))
        return code[index].includes("def merge_sort");
      if (currentStep.description?.includes("Splitting subarray"))
        return (
          code[index].includes("mid = (left + right) // 2") ||
          code[index].includes("merge_sort(arr, left, mid)") ||
          code[index].includes("merge_sort(arr, mid + 1, right)")
        );
      if (currentStep.description?.includes("Merging subarrays"))
        return (
          code[index].includes("merge(arr, left, mid, right)") ||
          code[index].includes("def merge(")
        );

      if (
        currentStep.description?.includes("Comparing") &&
        currentStep.description
          .match(/\d+/g)
          .map(Number)
          .reduce((a, b) => a < b)
      )
        return (
          code[index].includes("if L[i] <= R[j]:") ||
          code[index].includes("arr[k] = L[i] # place from L")
        );
      if (
        currentStep.description?.includes("Comparing") &&
        currentStep.description
          .match(/\d+/g)
          .map(Number)
          .reduce((a, b) => a > b)
      )
        return (
          code[index].includes("else:") ||
          code[index].includes("arr[k] = R[j] # place from R")
        );
      if (currentStep.description?.includes("(left while")) {
        return index >= 15 && index < 19;
      }

      if (currentStep.description?.includes("(right while")) {
        return index >= 19 && index < 23;
      }
      if (
        currentStep.description?.startsWith("Merge Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("def merge_sort");
    }
    if (id === "queue") {
      if (currentStep.description?.startsWith("Enqueue"))
        return index >= 0 && index <= 5;
      if (currentStep.description?.startsWith("Dequeue"))
        return index >= 7 && index <= 14;
      if (currentStep.description?.startsWith("Queue Overflow"))
        return code[index].includes("Queue Overflow");
      if (currentStep.description?.startsWith("Queue Underflow"))
        return code[index].includes("Queue Underflow");
    }
    if (id === "linkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 6 && index <= 9;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 11 && index <= 19;
      if (currentStep.description?.startsWith("Insert at index"))
        return index >= 21 && index <= 30;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 32 && index <= 35;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 37 && index <= 46;
      if (currentStep.description?.startsWith("Delete at index"))
        return index >= 48 && index <= 55;
    }
    if (id === "doublylinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 7 && index <= 12;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 14 && index <= 23;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 25 && index <= 30;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 32 && index <= 39;
    }
    if (id === "circularlinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 6 && index <= 16;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 18 && index <= 28;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 30 && index <= 38;
    }
    if (id === "tortoisehare") {
      return index >= 0 && index < code.length;
    }
  }
  // C++
  if (language === "C++") {
    if (id === "linear") {
      if (currentStep.description?.startsWith("Iterating index"))
        return code[index].includes("for (int i = 0;");
      if (currentStep.description?.startsWith("Checking element"))
        return code[index].includes("if (arr[i] == target)");
      if (currentStep.found && currentStep.description?.includes("Found"))
        return code[index].includes("return i;");
      if (currentStep.comparison === "Element not found")
        return code[index].includes("return -1;");
      if (currentStep.description?.startsWith("Starting Linear Search"))
        return code[index].includes("int linearSearch");
      if (
        currentStep.description?.startsWith("Linear Search Complete!") ||
        currentStep.notFound ||
        currentStep.found ||
        currentStep.description?.includes("not found in array")
      )
        return code[index].includes("//end procedure");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("int linearSearch");
    }
    if (id === "binary") {
      if (currentStep.description?.startsWith("Starting Binary Search"))
        return code[index].includes("int binarySearch");
      if (currentStep.description?.startsWith("Setting search range"))
        return code[index].includes("while (left <= right)");
      if (currentStep.description?.startsWith("Comparing"))
        return code[index].includes("if (arr[mid] == target)");
      if (
        currentStep.description?.includes("Found") ||
        currentStep.comparison === "Match found!"
      )
        return code[index].includes("return mid;");
      if (
        currentStep.description?.includes("search right half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate left half"))
      )
        return code[index].includes("left = mid + 1;");
      if (
        currentStep.description?.includes("search left half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate right half"))
      )
        return code[index].includes("right = mid - 1;");
      if (
        currentStep.comparison ===
        "Element not found - search space exhausted" ||
        currentStep.description?.includes("not found in array") ||
        currentStep.description?.startsWith("Binary Search Complete!") ||
        currentStep.notFound ||
        currentStep.found
      )
        return code[index].includes("//end procedure");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("int binarySearch");
    }
    if (id === "bubble") {
      if (currentStep.description?.startsWith("Starting i loop iteration"))
        return code[index].includes("for (int i = 0;");
      if (currentStep.description?.startsWith("Comparing elements"))
        return code[index].includes("if (arr[j] > arr[j + 1])");
      if (currentStep.swapped)
        return code[index].includes("swap(arr[j], arr[j + 1]);");
      if (currentStep.description?.startsWith("Starting Bubble Sort"))
        return code[index].includes("void bubbleSort");
      if (
        currentStep.description?.startsWith("Bubble Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr;");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void bubbleSort");
    }
    if (id === "selection") {
      if (currentStep.description?.startsWith("Finding minimum element"))
        return code[index].includes("minIndex = i;");
      if (currentStep.description?.startsWith("Comparing element"))
        return code[index].includes("if (arr[j] < arr[minIndex])");
      if (currentStep.description?.startsWith("Found new minimum"))
        return code[index].includes("minIndex = j;");
      if (currentStep.swapped)
        return code[index].includes("swap(arr[i], arr[minIndex]);");
      if (currentStep.description?.startsWith("Starting Selection Sort"))
        return code[index].includes("void selectionSort");
      if (
        currentStep.description?.startsWith("Selection Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr;");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void selectionSort");
    }
    if (id === "insertion") {
      if (currentStep.description?.startsWith("Extracting element"))
        return (
          code[index].includes("key = arr[i];") ||
          code[index].includes("j = i - 1;")
        );
      if (currentStep.description?.startsWith("Comparing"))
        return code[index].includes("while (j >= 0 && arr[j] > key)");
      if (currentStep.shiftingAndInserting)
        return code[index].includes("arr[j + 1] = arr[j];");
      if (currentStep.insertionComplete)
        return code[index].includes("arr[j + 1] = key;");
      if (currentStep.description?.startsWith("Starting Insertion Sort"))
        return code[index].includes("void insertionSort");
      if (
        currentStep.description?.startsWith("Insertion Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr;");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void insertionSort");
    }
    if (id === "quick") {
      if (currentStep.description?.startsWith("Starting Quick Sort"))
        return code[index].includes("void quickSort");
      if (currentStep.description?.startsWith("Partitioning"))
        return code[index].includes("int partition");
      if (currentStep.description?.includes("base case"))
        return code[index].includes("if (left < right)");
      if (currentStep.description?.includes("recursive call left"))
        return code[index].includes("quickSort(arr, left, pivotIndex - 1);");
      if (currentStep.description?.includes("recursive call right"))
        return code[index].includes("quickSort(arr, pivotIndex + 1, right);");
      if (currentStep.comparing)
        return code[index].includes("if (arr[j] < pivot)");
      if (currentStep.swapped)
        return code[index].includes("swap(arr[i], arr[j]);");
      if (
        currentStep.pivotPlaced ||
        (currentStep.description &&
          /Element at index \d+ is in correct position/.test(
            currentStep.description,
          ))
      )
        return code[index].includes("swap(arr[i + 1], arr[right]);");
      if (
        currentStep.description?.startsWith("Quick Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (currentStep.sorted) return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void quickSort");
    }
    if (id === "merge") {
      if (currentStep.description?.startsWith("Starting Merge Sort"))
        return code[index].includes("void mergeSort");
      if (currentStep.description?.includes("Splitting subarray"))
        return (
          code[index].includes("mid = left + (right - left) / 2;") ||
          code[index].includes("mergeSort(arr, left, mid);") ||
          code[index].includes("mergeSort(arr, mid + 1, right)")
        );
      if (currentStep.description?.includes("Merging subarrays"))
        return (
          code[index].includes("merge(arr, left, mid, right)") ||
          code[index].includes("void merge(")
        );

      if (
        currentStep.description?.includes("Comparing") &&
        currentStep.description
          .match(/\d+/g)
          .map(Number)
          .reduce((a, b) => a < b)
      )
        return (
          code[index].includes("if (L[i] <= R[j])") ||
          code[index].includes("arr[k++] = L[i++]; // place from L")
        );
      if (
        currentStep.description?.includes("Comparing") &&
        currentStep.description
          .match(/\d+/g)
          .map(Number)
          .reduce((a, b) => a > b)
      )
        return (
          code[index].includes("else") ||
          code[index].includes("arr[k++] = R[j++]; // place from R")
        );
      if (currentStep.description?.includes("(left while")) {
        return index >= 15 && index < 19;
      }
      if (currentStep.description?.includes("(right while")) {
        return index >= 19 && index < 23;
      }
      if (
        currentStep.description?.startsWith("Merge Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void mergeSort");
    }
    if (id === "queue") {
      if (currentStep.description?.startsWith("Enqueue"))
        return index >= 0 && index <= 7;
      if (currentStep.description?.startsWith("Dequeue"))
        return index >= 9 && index <= 17;
      if (currentStep.description?.startsWith("Queue Overflow"))
        return code[index].includes("Queue Overflow");
      if (currentStep.description?.startsWith("Queue Underflow"))
        return code[index].includes("Queue Underflow");
    }
    if (id === "linkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 6 && index <= 11;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 13 && index <= 22;
      if (currentStep.description?.startsWith("Insert at index"))
        return index >= 24 && index <= 33;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 35 && index <= 38;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 40 && index <= 47;
      if (currentStep.description?.startsWith("Delete at index"))
        return index >= 49 && index <= 55;
    }
    if (id === "doublylinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 7 && index <= 13;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 15 && index <= 23;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 24 && index <= 29;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 31 && index <= 36;
    }
    if (id === "circularlinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 6 && index <= 18;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 21 && index <= 32;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 34 && index <= 40;
    }
    if (id === "tortoisehare") {
      return index >= 0 && index < code.length;
    }
  }
  // Java
  if (language === "Java") {
    if (id === "linear") {
      if (currentStep.description?.startsWith("Iterating index"))
        return code[index].includes("for (int i = 0;");
      if (currentStep.description?.startsWith("Checking element"))
        return code[index].includes("if (arr[i] == target)");
      if (currentStep.found && currentStep.description?.includes("Found"))
        return code[index].includes("return i;");
      if (currentStep.comparison === "Element not found")
        return code[index].includes("return -1;");
      if (currentStep.description?.startsWith("Starting Linear Search"))
        return code[index].includes("int linearSearch");
      if (
        currentStep.description?.startsWith("Linear Search Complete!") ||
        currentStep.notFound ||
        currentStep.found ||
        currentStep.description?.includes("not found in array")
      )
        return code[index].includes("//end procedure");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("int linearSearch");
    }
    if (id === "binary") {
      if (currentStep.description?.startsWith("Starting Binary Search"))
        return code[index].includes("int binarySearch");
      if (currentStep.description?.startsWith("Setting search range"))
        return code[index].includes("while (left <= right)");
      if (currentStep.description?.startsWith("Comparing"))
        return code[index].includes("if (arr[mid] == target)");
      if (
        currentStep.description?.includes("Found") ||
        currentStep.comparison === "Match found!"
      )
        return code[index].includes("return mid;");
      if (
        currentStep.description?.includes("search right half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate left half"))
      )
        return code[index].includes("left = mid + 1;");
      if (
        currentStep.description?.includes("search left half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate right half"))
      )
        return code[index].includes("right = mid - 1;");
      if (
        currentStep.comparison ===
        "Element not found - search space exhausted" ||
        currentStep.description?.includes("not found in array") ||
        currentStep.description?.startsWith("Binary Search Complete!") ||
        currentStep.notFound ||
        currentStep.found
      )
        return code[index].includes("//end procedure");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("int binarySearch");
    }
    if (id === "bubble") {
      if (currentStep.description?.startsWith("Starting i loop iteration"))
        return code[index].includes("for (int i = 0;");
      if (currentStep.description?.startsWith("Comparing elements"))
        return code[index].includes("if (arr[j] > arr[j + 1])");
      // Highlight all lines in the swap block
      if (currentStep.swapped)
        return (
          code[index].includes("int temp = arr[j];") ||
          code[index].includes("arr[j] = arr[j + 1];") ||
          code[index].includes("arr[j + 1] = temp;")
        );
      if (currentStep.description?.startsWith("Starting Bubble Sort"))
        return code[index].includes("void bubbleSort");
      if (
        currentStep.description?.startsWith("Bubble Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void bubbleSort");
    }
    if (id === "selection") {
      if (currentStep.description?.startsWith("Finding minimum element"))
        return code[index].includes("minIndex = i;");
      if (currentStep.description?.startsWith("Comparing element"))
        return code[index].includes("if (arr[j] < arr[minIndex])");
      if (currentStep.description?.startsWith("Found new minimum"))
        return code[index].includes("minIndex = j;");
      // Highlight all lines in the swap block
      if (currentStep.swapped)
        return (
          code[index].includes("int temp = arr[i];") ||
          code[index].includes("arr[i] = arr[minIndex];") ||
          code[index].includes("arr[minIndex] = temp;")
        );
      if (currentStep.description?.startsWith("Starting Selection Sort"))
        return code[index].includes("void selectionSort");
      if (
        currentStep.description?.startsWith("Selection Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void selectionSort");
    }
    if (id === "insertion") {
      if (currentStep.description?.startsWith("Extracting element"))
        return (
          code[index].includes("key = arr[i];") ||
          code[index].includes("j = i - 1;")
        );
      if (currentStep.description?.startsWith("Comparing"))
        return code[index].includes("while (j >= 0 && arr[j] > key)");
      if (currentStep.shiftingAndInserting)
        return code[index].includes("arr[j + 1] = arr[j];");
      if (currentStep.insertionComplete)
        return code[index].includes("arr[j + 1] = key;");
      if (currentStep.description?.startsWith("Starting Insertion Sort"))
        return code[index].includes("void insertionSort");
      if (
        currentStep.description?.startsWith("Insertion Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void insertionSort");
    }
    if (id === "quick") {
      if (currentStep.description?.startsWith("Starting Quick Sort"))
        return code[index].includes("void quickSort");
      if (currentStep.description?.startsWith("Partitioning"))
        return code[index].includes("int partition");
      if (currentStep.description?.includes("base case"))
        return code[index].includes("if (left < right)");
      if (currentStep.description?.includes("recursive call left"))
        return code[index].includes("quickSort(arr, left, pivotIndex - 1);");
      if (currentStep.description?.includes("recursive call right"))
        return code[index].includes("quickSort(arr, pivotIndex + 1, right);");
      if (currentStep.comparing)
        return code[index].includes("if (arr[j] < pivot)");
      if (currentStep.swapped)
        return code[index].includes("swap(arr[i], arr[j]);");
      if (
        currentStep.pivotPlaced ||
        (currentStep.description &&
          /Element at index \d+ is in correct position/.test(
            currentStep.description,
          ))
      )
        return code[index].includes("swap(arr[i + 1], arr[right]);");
      if (
        currentStep.description?.startsWith("Quick Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (currentStep.sorted) return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void quickSort");
    }
    if (id === "merge") {
      if (currentStep.description?.startsWith("Starting Merge Sort"))
        return code[index].includes("void mergeSort");
      if (currentStep.description?.includes("Splitting subarray"))
        return (
          code[index].includes("mid = left + (right - left) / 2;") ||
          code[index].includes("mergeSort(arr, left, mid);") ||
          code[index].includes("mergeSort(arr, mid + 1, right)")
        );
      if (currentStep.description?.includes("Merging subarrays"))
        return (
          code[index].includes("merge(arr, left, mid, right)") ||
          code[index].includes("void merge(")
        );

      if (
        currentStep.description?.includes("Comparing") &&
        currentStep.description
          .match(/\d+/g)
          .map(Number)
          .reduce((a, b) => a < b)
      )
        return (
          code[index].includes("if (L[i] <= R[j])") ||
          code[index].includes("arr[k++] = L[i++]; // place from L")
        );
      if (
        currentStep.description?.includes("Comparing") &&
        currentStep.description
          .match(/\d+/g)
          .map(Number)
          .reduce((a, b) => a > b)
      )
        return (
          code[index].includes("else") ||
          code[index].includes("arr[k++] = R[j++]; // place from R")
        );
      if (currentStep.description?.includes("(left while")) {
        return index >= 16 && index < 18;
      }
      if (currentStep.description?.includes("(right while")) {
        return index >= 18 && index < 20;
      }
      if (
        currentStep.description?.startsWith("Merge Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void mergeSort");
    }
    if (id === "queue") {
      if (currentStep.description?.startsWith("Enqueue"))
        return index >= 0 && index <= 7;
      if (currentStep.description?.startsWith("Dequeue"))
        return index >= 9 && index <= 17;
      if (currentStep.description?.startsWith("Queue Overflow"))
        return code[index].includes("Queue Overflow");
      if (currentStep.description?.startsWith("Queue Underflow"))
        return code[index].includes("Queue Underflow");
    }
    if (id === "linkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 7 && index <= 11;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 13 && index <= 20;
      if (currentStep.description?.startsWith("Insert at index"))
        return index >= 22 && index <= 30;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 32 && index <= 35;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 37 && index <= 44;
      if (currentStep.description?.startsWith("Delete at index"))
        return index >= 46 && index <= 52;
    }
    if (id === "doublylinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 6 && index <= 11;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 13 && index <= 20;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 23 && index <= 28;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 30 && index <= 35;
    }
    if (id === "circularlinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 6 && index <= 18;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 20 && index <= 31;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 33 && index <= 39;
    }
    if (id === "tortoisehare") {
      return index >= 0 && index < code.length;
    }
  }
  if (language === "C") {
    if (id === "linear") {
      if (currentStep.description?.startsWith("Iterating index"))
        return code[index].includes("for (int i = 0;");
      if (currentStep.description?.startsWith("Checking element"))
        return code[index].includes("if (arr[i] == target)");
      if (currentStep.found && currentStep.description?.includes("Found"))
        return code[index].includes("return i;");
      if (currentStep.comparison === "Element not found")
        return code[index].includes("return -1;");
      if (currentStep.description?.startsWith("Starting Linear Search"))
        return code[index].includes("int linearSearch");
      if (
        currentStep.description?.startsWith("Linear Search Complete!") ||
        currentStep.notFound ||
        currentStep.found ||
        currentStep.description?.includes("not found in array")
      )
        return code[index].includes("//end procedure");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("int linearSearch");
    }
    if (id === "binary") {
      if (currentStep.description?.startsWith("Starting Binary Search"))
        return code[index].includes("int binarySearch");
      if (currentStep.description?.startsWith("Setting search range"))
        return code[index].includes("while (left <= right)");
      if (currentStep.description?.startsWith("Comparing"))
        return code[index].includes("if (arr[mid] == target)");
      if (
        currentStep.description?.includes("Found") ||
        currentStep.comparison === "Match found!"
      )
        return code[index].includes("return mid;");
      if (
        currentStep.description?.includes("search right half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate left half"))
      )
        return code[index].includes("left = mid + 1;");
      if (
        currentStep.description?.includes("search left half") ||
        (currentStep.comparison &&
          currentStep.comparison.includes("eliminate right half"))
      )
        return code[index].includes("right = mid - 1;");
      if (
        currentStep.comparison ===
        "Element not found - search space exhausted" ||
        currentStep.description?.includes("not found in array") ||
        currentStep.description?.startsWith("Binary Search Complete!") ||
        currentStep.notFound ||
        currentStep.found
      )
        return code[index].includes("//end procedure");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("int binarySearch");
    }
    if (id === "bubble") {
      if (currentStep.description?.startsWith("Starting i loop iteration"))
        return code[index].includes("for (int i = 0;");
      if (currentStep.description?.startsWith("Comparing elements"))
        return (
          code[index].includes("if (arr[j] > arr[j + 1])") ||
          code[index].includes("for (int j = 0; j < n - i - 1; j++) {")
        );
      if (currentStep.swapped)
        return (
          code[index].includes("int temp = arr[j];") ||
          code[index].includes("arr[j] = arr[j + 1];") ||
          code[index].includes("arr[j + 1] = temp;")
        );
      if (currentStep.description?.startsWith("Starting Bubble Sort"))
        return code[index].includes("void bubbleSort");
      if (
        currentStep.description?.startsWith("Bubble Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr;");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void bubbleSort");
    }
    if (id === "selection") {
      if (currentStep.description?.startsWith("Finding minimum element"))
        return code[index].includes("minIndex = i;");
      if (currentStep.description?.startsWith("Comparing element"))
        return code[index].includes("if (arr[j] < arr[minIndex])");
      if (currentStep.description?.startsWith("Found new minimum"))
        return code[index].includes("minIndex = j;");
      if (currentStep.swapped)
        return (
          code[index].includes("int temp = arr[i];") ||
          code[index].includes("arr[i] = arr[minIndex];") ||
          code[index].includes("arr[minIndex] = temp;")
        );
      if (currentStep.description?.startsWith("Starting Selection Sort"))
        return code[index].includes("void selectionSort");
      if (
        currentStep.description?.startsWith("Selection Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void selectionSort");
    }
    if (id === "insertion") {
      if (currentStep.description?.startsWith("Extracting element"))
        return (
          code[index].includes("key = arr[i];") ||
          code[index].includes("j = i - 1;")
        );
      if (currentStep.description?.startsWith("Comparing"))
        return code[index].includes("while (j >= 0 && arr[j] > key)");
      if (currentStep.shiftingAndInserting)
        return code[index].includes("arr[j + 1] = arr[j];");
      if (currentStep.insertionComplete)
        return code[index].includes("arr[j + 1] = key;");
      if (currentStep.description?.startsWith("Starting Insertion Sort"))
        return code[index].includes("void insertionSort");
      if (
        currentStep.description?.startsWith("Insertion Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void insertionSort");
    }
    if (id === "quick") {
      if (currentStep.description?.startsWith("Starting Quick Sort"))
        return code[index].includes("void quickSort");
      if (currentStep.description?.startsWith("Partitioning"))
        return (
          code[index].includes("int partition") ||
          code[index].includes("int pivotIndex = partition(arr, left, right);")
        );
      if (currentStep.description?.includes("base case"))
        return code[index].includes("if (left < right)");
      if (currentStep.description?.includes("recursive call left"))
        return code[index].includes("quickSort(arr, left, pivotIndex - 1);");
      if (currentStep.description?.includes("recursive call right"))
        return code[index].includes("quickSort(arr, pivotIndex + 1, right);");
      if (currentStep.comparing)
        return code[index].includes("if (arr[j] < pivot)");
      if (currentStep.swapped)
        return (
          code[index].includes("int temp = arr[i]") ||
          code[index].includes("arr[i] = arr[j];") ||
          code[index].includes("arr[j] = temp;")
        );
      if (
        currentStep.pivotPlaced ||
        (currentStep.description &&
          /Element at index \d+ is in correct position/.test(
            currentStep.description,
          ))
      )
        return (
          code[index].includes("int temp = arr[i + 1];") ||
          code[index].includes("arr[i + 1] = arr[right];") ||
          code[index].includes("arr[right] = temp;")
        );
      if (
        currentStep.description?.startsWith("Quick Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (currentStep.sorted) return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void quickSort");
    }
    if (id === "merge") {
      if (currentStep.description?.startsWith("Starting Merge Sort"))
        return code[index].includes("void mergeSort");
      if (currentStep.description?.includes("Splitting subarray"))
        return (
          code[index].includes("mid = left + (right - left) / 2;") ||
          code[index].includes("mergeSort(arr, left, mid);") ||
          code[index].includes("mergeSort(arr, mid + 1, right)")
        );
      if (currentStep.description?.includes("Merging subarrays"))
        return (
          code[index].includes("merge(arr, left, mid, right)") ||
          code[index].includes("void merge(")
        );

      if (
        currentStep.description?.includes("Comparing") &&
        currentStep.description
          .match(/\d+/g)
          .map(Number)
          .reduce((a, b) => a < b)
      )
        return (
          code[index].includes("if (L[i] <= R[j])") ||
          code[index].includes("arr[k++] = L[i++]; // place from L")
        );
      if (
        currentStep.description?.includes("Comparing") &&
        currentStep.description
          .match(/\d+/g)
          .map(Number)
          .reduce((a, b) => a > b)
      )
        return (
          code[index].includes("else") ||
          code[index].includes("arr[k++] = R[j++]; // place from R")
        );
      if (currentStep.description?.includes("(left while")) {
        return index >= 16 && index < 18;
      }
      if (currentStep.description?.includes("(right while")) {
        return index >= 18 && index < 20;
      }
      if (
        currentStep.description?.startsWith("Merge Sort Complete!") ||
        currentStep.completed ||
        currentStep.sorted ||
        currentStep.isFinalGreenStep
      )
        return code[index].includes("return arr");
      if (!currentStep || Object.keys(currentStep).length === 0)
        return code[index].includes("void mergeSort");
    }
    if (id === "queue") {
      if (currentStep.description?.startsWith("Enqueue"))
        return index >= 0 && index <= 7;
      if (currentStep.description?.startsWith("Dequeue"))
        return index >= 9 && index <= 18;
      if (currentStep.description?.startsWith("Queue Overflow"))
        return code[index].includes("Queue Overflow");
      if (currentStep.description?.startsWith("Queue Underflow"))
        return code[index].includes("Queue Underflow");
    }
    if (id === "linkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 6 && index <= 11;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 13 && index <= 22;
      if (currentStep.description?.startsWith("Insert at index"))
        return index >= 24 && index <= 33;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 35 && index <= 38;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 40 && index <= 47;
      if (currentStep.description?.startsWith("Delete at index"))
        return index >= 49 && index <= 55;
    }
    if (id === "doublylinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 7 && index <= 13;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 15 && index <= 24;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 24 && index <= 29;
      if (currentStep.description?.startsWith("Delete from end"))
        return index >= 31 && index <= 36;
    }
    if (id === "circularlinkedlist") {
      if (currentStep.description?.startsWith("Insert at beginning"))
        return index >= 6 && index <= 18;
      if (currentStep.description?.startsWith("Insert at end"))
        return index >= 21 && index <= 32;
      if (currentStep.description?.startsWith("Delete from beginning"))
        return index >= 34 && index <= 40;
    }
    if (id === "tortoisehare") {
      return index >= 0 && index < code.length;
    }
  }
  return false;
}

export default function PseudoCodePanel({ algorithm, currentStep }) {
  const [isMinimized, setIsMinimized] = useState(false);
  const [language, setLanguage] = useState("Pseudo Code"); // New state for language
  const cardRef = useRef(null);
  let code = null;
  if (algorithm) {
    if (language === "Pseudo Code") code = pseudoCode[algorithm.id];
    else if (language === "Python") code = pythonCode[algorithm.id];
    else if (language === "C++") code = cppCode[algorithm.id];
    else if (language === "Java") code = javaCode[algorithm.id];
    else if (language === "C") code = cCode[algorithm.id];
  }

  useEffect(() => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    let angle = 135;
    let tween;

    const mouseEnter = () => {
      tween = gsap.to(
        {},
        {
          duration: 0.03,
          repeat: -1,
          onRepeat: () => {
            angle += 2;
            card.style.setProperty("--angle", `${angle % 360}deg`);
          },
        },
      );
    };

    const mouseLeave = () => {
      if (tween) tween.kill();
      gsap.to(
        {},
        {
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => {
            angle = gsap.utils.interpolate(angle, 135, 0.1);
            card.style.setProperty("--angle", `${angle % 360}deg`);
          },
        },
      );
    };

    card.addEventListener("mouseenter", mouseEnter);
    card.addEventListener("mouseleave", mouseLeave);

    return () => {
      if (tween) tween.kill();
      card.removeEventListener("mouseenter", mouseEnter);
      card.removeEventListener("mouseleave", mouseLeave);
    };
  }, []);

  if (!code) {
    return (
      <div
        ref={cardRef}
        className="cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
        style={{ minHeight: isMinimized ? "70px" : "340px" }}
      >
        <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>

        <div className="relative z-10 h-full flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
            <h2 className="text-white text-lg font-bold">Pseudo Code</h2>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-700/50 bg-gray-500/80 backdrop-blur-sm"
                title={isMinimized ? "Maximize" : "Minimize"}
              >
                {isMinimized ? (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                  </svg>
                ) : (
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {!isMinimized && (
            <div className="flex-1 p-4 flex items-center justify-center">
              <div className="text-center space-y-4">
                <svg
                  className="w-12 h-12 mx-auto text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
                <p className="text-gray-400 text-sm">
                  Select an algorithm to see pseudo code
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      className="h-[340px] cards border-mask relative group w-full rounded-2xl p-[2px] overflow-hidden transition-all duration-300"
      style={{ height: isMinimized ? "70px" : "340px" }}
    >
      <div className="absolute inset-[2px] bg-gradient-to-br from-slate-800/10 to-gray-700/10 backdrop-blur-[2px] rounded-2xl z-0"></div>

      <div className="relative z-10 h-full flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-gray-700/50">
          <h2 className="text-white text-lg font-bold">{language}</h2>
          <div className="flex items-center gap-4">
            {/* Language dropdown */}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="text-[0.9rem] ml-2 text-gray-300 bg-gray-500/70 hover:bg-grey-700/50 backdrop-blur-sm py-1.5 px-1 rounded-lg transition-colors"
              style={{ minWidth: 120 }}
              title="Select Language"
            >
              <option value="Pseudo Code" className="text-black">
                Pseudo Code
              </option>
              <option value="C++" className="text-black">
                C++
              </option>
              <option value="Java" className="text-black">
                Java
              </option>
              <option value="Python" className="text-black">
                Python
              </option>
              <option value="C" className="text-black">
                C
              </option>
            </select>
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-gray-400 hover:text-white transition-colors p-2 ml-[-3%] rounded-lg hover:bg-gray-700/50 bg-gray-500/80 backdrop-blur-sm"
              title={isMinimized ? "Maximize" : "Minimize"}
            >
              {isMinimized ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              ) : (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                </svg>
              )}
            </button>
            <div className="flex gap-1">
              {[0, 1, 2].map((dot) => (
                <div
                  key={dot}
                  className={`w-2 h-2 rounded-full ${dot === 2 ? "bg-gray-400" : "bg-gray-600"}`}
                />
              ))}
            </div>
          </div>
        </div>

        {!isMinimized && (
          <div className="flex-1 p-4 scrollbar-hide overflow-y-auto">
            <pre className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-3 font-mono text-[0.85rem] h-full whitespace-pre-wrap break-words scrollbar-hide overflow-x-auto">
              {code.map((line, index) => {
                const highlight = shouldHighlight({
                  language,
                  algorithm,
                  currentStep,
                  index,
                  code,
                });
                return (
                  <div
                    key={index}
                    className={`py-0.5 px-1 transition-colors flex items-center ${highlight ? "bg-purple-300/15" : ""}`}
                  >
                    <span
                      className="text-gray-500 mr-2 select-none"
                      style={{ minWidth: 24, textAlign: "right" }}
                    >
                      {(index + 1).toString().padStart(2, " ")}.
                    </span>
                    <span
                      className={
                        index === 0 || index === code.length - 1
                          ? "text-purple-400"
                          : "text-gray-300"
                      }
                    >
                      {line}
                    </span>
                  </div>
                );
              })}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}