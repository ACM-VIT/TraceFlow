import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

const pseudoCode = {
  linear: [
    'procedure linearSearch(arr, target)',
    '    for i = 0 to length(arr) - 1 do',
    '        if (arr[i] = target) then',
    '            return i // target found at index i',
    '        end if',
    '    end for',
    '    return -1 // target not found',
    'end procedure'
  ],
  binary: [
    'procedure binarySearch(arr, target)',
    '    left = 0',
    '    right = length(arr) - 1',
    '    while (left <= right) do',
    '        mid = (left + right) / 2',
    '        if (arr[mid] = target) then',
    '            return mid',
    '        else if (arr[mid] < target) then',
    '            left = mid + 1',
    '        else',
    '            right = mid - 1',
    '        end if',
    '    end while',
    '    return -1',
    'end procedure'
  ],
  bubble: [
    'procedure bubbleSort(arr)',
    '    n = length(arr)',
    '    for i = 0 to n - 2 do',
    '        for j = 0 to n - i - 2 do',
    '            if (arr[j] > arr[j + 1]) then',
    '                swap arr[j] and arr[j + 1]',
    '            end if',
    '        end for',
    '    end for',
    'end procedure'
  ],
  selection: [
    'procedure selectionSort(arr)',
    '    n = length(arr)',
    '    for i = 0 to n - 2 do',
    '        minIndex = i',
    '        for j = i + 1 to n - 1 do',
    '            if (arr[j] < arr[minIndex]) then',
    '                minIndex = j',
    '            end if',
    '        end for',
    '        swap arr[i] and arr[minIndex]',
    '    end for',
    'end procedure'
  ],
  insertion: [
    'procedure insertionSort(arr)',
    '    n = length(arr)',
    '    for i = 1 to n - 1 do',
    '        key = arr[i]',
    '        j = i - 1',
    '        while (j >= 0 and arr[j] > key) do',
    '            arr[j + 1] = arr[j]',
    '            j = j - 1',
    '        end while',
    '        arr[j + 1] = key',
    '    end for',
    'end procedure'
  ],
  quick: [
    'procedure quickSort(arr, left, right)',
    '  if left < right then',
    '    pivotIndex = partition(arr, left, right)',
    '    quickSort(arr, left, pivotIndex - 1)',
    '    quickSort(arr, pivotIndex + 1, right)',
    '  end if',
    'end procedure',
    'procedure partition(arr, left, right)',
    '  pivot = arr[right]',
    '  i = left - 1',
    '  for j = left to right - 1 do',
    '    if arr[j] < pivot then',
    '      i = i + 1',
    '      swap arr[i] and arr[j]',
    '    end if',
    '  end for',
    '  swap arr[i+1] and arr[right]',
    '  return i + 1',
    'end procedure'
  ],
  merge: [
    'procedure mergeSort(arr, left, right)',
    '  if left < right then',
    '    mid = (left + right) / 2',
    '    mergeSort(arr, left, mid)',
    '    mergeSort(arr, mid + 1, right)',
    '    merge(arr, left, mid, right)',
    '  end if',
    'end procedure',
    'procedure merge(arr, left, mid, right)',
    '  n1 = mid - left + 1',
    '  n2 = right - mid',
    '  create temp arrays L[0..n1-1] and R[0..n2-1]',
    '  copy data to temp arrays',
    '  merge the temp arrays back into arr[left..right]',
    '  copy any remaining elements of L and R',
    'end procedure'
  ],
  queue: [
  'procedure enqueue(queue, value)',
  '  rear = rear + 1',
  '  queue[rear] = value',
  'end procedure',
  '',
  'procedure dequeue(queue)',
  '  if queue is empty then',
  '    return "Queue Underflow"',
  '  value = queue[front]',
  '  front = front + 1',
  '  return value',
  'end procedure'
],
 stack: [
  'procedure push(stack, value)',
  '  top = top + 1',
  '  stack[top] = value',
  'end procedure',
  '',
  'procedure pop(stack)',
  '  if stack is empty then',
  '    return "Stack Underflow"',
  '  value = stack[top]',
  '  top = top - 1',
  '  return value',
  'end procedure'
]

};


const pythonCode = {
  linear: [
    'def linear_search(arr, target):',
    '    for i in range(len(arr)):',
    '        if arr[i] == target:',
    '            return i',
    '    return -1'
  ],
  binary: [
    'def binary_search(arr, target):',
    '    left, right = 0, len(arr) - 1',
    '    while left <= right:',
    '        mid = (left + right) // 2',
    '        if arr[mid] == target:',
    '            return mid',
    '        elif arr[mid] < target:',
    '            left = mid + 1',
    '        else:',
    '            right = mid - 1',
    '    return -1'
  ],
  bubble: [
    'def bubble_sort(arr):',
    '    n = len(arr)',
    '    for i in range(n - 1):',
    '        for j in range(n - i - 1):',
    '            if arr[j] > arr[j + 1]:',
    '                arr[j], arr[j + 1] = arr[j + 1], arr[j]',
    '    return arr'
  ],
  selection: [
    'def selection_sort(arr):',
    '    n = len(arr)',
    '    for i in range(n - 1):',
    '        min_index = i',
    '        for j in range(i + 1, n):',
    '            if arr[j] < arr[min_index]:',
    '                min_index = j',
    '        arr[i], arr[min_index] = arr[min_index], arr[i]',
    '    return arr'
  ],
  insertion: [
    'def insertion_sort(arr):',
    '    n = len(arr)',
    '    for i in range(1, n):',
    '        key = arr[i]',
    '        j = i - 1',
    '        while j >= 0 and arr[j] > key:',
    '            arr[j + 1] = arr[j]',
    '            j -= 1',
    '        arr[j + 1] = key',
    '    return arr'
  ],
  quick: [
    'def quick_sort(arr, left, right):',
    '    if left < right:',
    '        pivot_index = partition(arr, left, right)',
    '        quick_sort(arr, left, pivot_index - 1)',
    '        quick_sort(arr, pivot_index + 1, right)',
    '    return arr',
    '',
    'def partition(arr, left, right):',
    '    pivot = arr[right]',
    '    i = left - 1',
    '    for j in range(left, right):',
    '        if arr[j] < pivot:',
    '            i += 1',
    '            arr[i], arr[j] = arr[j], arr[i]',
    '    arr[i + 1], arr[right] = arr[right], arr[i + 1]',
    '    return i + 1'
  ],
  merge: [
    'def merge_sort(arr, left, right):',
    '    if left < right:',
    '        mid = (left + right) // 2',
    '        merge_sort(arr, left, mid)',
    '        merge_sort(arr, mid + 1, right)',
    '        merge(arr, left, mid, right)',
    '    return arr',
    '',
    'def merge(arr, left, mid, right):',
    '    n1 = mid - left + 1',
    '    n2 = right - mid',
    '    L = arr[left:left + n1]',
    '    R = arr[mid + 1:mid + 1 + n2]',
    '    i = j = 0',
    '    k = left',
    '    while i < n1 and j < n2:',
    '        if L[i] <= R[j]:',
    '            arr[k] = L[i]',
    '            i += 1',
    '        else:',
    '            arr[k] = R[j]',
    '            j += 1',
    '        k += 1',
    '    while i < n1:',
    '        arr[k] = L[i]',
    '        i += 1',
    '        k += 1',
    '    while j < n2:',
    '        arr[k] = R[j]',
    '        j += 1',
    '        k += 1'
  ]
};

const cCode = {
  linear: [
    'int linearSearch(int arr[], int n, int target) {',
    '    for (int i = 0; i < n; i++) {',
    '        if (arr[i] == target)',
    '            return i;',
    '    }',
    '    return -1;',
    '}'
  ],
  binary: [
    'int binarySearch(int arr[], int n, int target) {',
    '    int left = 0, right = n - 1;',
    '    while (left <= right) {',
    '        int mid = left + (right - left) / 2;',
    '        if (arr[mid] == target)',
    '            return mid;',
    '        else if (arr[mid] < target)',
    '            left = mid + 1;',
    '        else',
    '            right = mid - 1;',
    '    }',
    '    return -1;',
    '}'
  ],
  bubble: [
    'void bubbleSort(int arr[], int n) {',
    '    for (int i = 0; i < n - 1; i++) {',
    '        for (int j = 0; j < n - i - 1; j++) {',
    '            if (arr[j] > arr[j + 1]) {',
    '                int temp = arr[j];',
    '                arr[j] = arr[j + 1];',
    '                arr[j + 1] = temp;',
    '            }',
    '        }',
    '    }',
    '    return arr;',
    '}'
  ],
  selection: [
    'void selectionSort(int arr[], int n) {',
    '    for (int i = 0; i < n - 1; i++) {',
    '        int minIndex = i;',
    '        for (int j = i + 1; j < n; j++) {',
    '            if (arr[j] < arr[minIndex])',
    '                minIndex = j;',
    '        }',
    '        int temp = arr[i];',
    '        arr[i] = arr[minIndex];',
    '        arr[minIndex] = temp;',
    '    }',
    '    return arr;',
    '}'
  ],
  insertion: [
    'void insertionSort(int arr[], int n) {',
    '    for (int i = 1; i < n; i++) {',
    '        int key = arr[i];',
    '        int j = i - 1;',
    '        while (j >= 0 && arr[j] > key) {',
    '            arr[j + 1] = arr[j];',
    '            j--;',
    '        }',
    '        arr[j + 1] = key;',
    '    }',
    '    return arr;',
    '}'
  ],
  quick: [
    'int partition(int arr[], int left, int right) {',
    '    int pivot = arr[right];',
    '    int i = left - 1;',
    '    for (int j = left; j < right; j++) {',
    '        if (arr[j] < pivot) {',
    '            i++;',
    '            int temp = arr[i];',
    '            arr[i] = arr[j];',
    '            arr[j] = temp;',
    '        }',
    '    }',
    '    int temp = arr[i + 1];',
    '    arr[i + 1] = arr[right];',
    '    arr[right] = temp;',
    '    return i + 1;',
    '}',
    'void quickSort(int arr[], int left, int right) {',
    '    if (left < right) {',
    '        int pivotIndex = partition(arr, left, right);',
    '        quickSort(arr, left, pivotIndex - 1);',
    '        quickSort(arr, pivotIndex + 1, right);',
    '    }',
    '    return arr;',
    '}'
  ],
  merge: [
    'void merge(int arr[], int left, int mid, int right) {',
    '    int n1 = mid - left + 1;',
    '    int n2 = right - mid;',
    '    int L[n1], R[n2];',
    '    for (int i = 0; i < n1; i++)',
    '        L[i] = arr[left + i];',
    '    for (int j = 0; j < n2; j++)',
    '        R[j] = arr[mid + 1 + j];',
    '    int i = 0, j = 0, k = left;',
    '    while (i < n1 && j < n2) {',
    '        if (L[i] <= R[j])',
    '            arr[k++] = L[i++];',
    '        else',
    '            arr[k++] = R[j++];',
    '    }',
    '    while (i < n1)',
    '        arr[k++] = L[i++];',
    '    while (j < n2)',
    '        arr[k++] = R[j++];',
    '}',
    'void mergeSort(int arr[], int left, int right) {',
    '    if (left < right) {',
    '        int mid = left + (right - left) / 2;',
    '        mergeSort(arr, left, mid);',
    '        mergeSort(arr, mid + 1, right);',
    '        merge(arr, left, mid, right);',
    '    }',
    '    return arr;',
    '}'
  ]
};

const cppCode = {
  linear: [
    'int linearSearch(vector<int>& arr, int target) {',
    '    for (int i = 0; i < arr.size(); i++) {',
    '        if (arr[i] == target)',
    '            return i;',
    '    }',
    '    return -1;',
    '}'
  ],
  binary: [
    'int binarySearch(vector<int>& arr, int target) {',
    '    int left = 0, right = arr.size() - 1;',
    '    while (left <= right) {',
    '        int mid = left + (right - left) / 2;',
    '        if (arr[mid] == target)',
    '            return mid;',
    '        else if (arr[mid] < target)',
    '            left = mid + 1;',
    '        else',
    '            right = mid - 1;',
    '    }',
    '    return -1;',
    '}'
  ],
  bubble: [
    'void bubbleSort(vector<int>& arr) {',
    '    int n = arr.size();',
    '    for (int i = 0; i < n - 1; i++) {',
    '        for (int j = 0; j < n - i - 1; j++) {',
    '            if (arr[j] > arr[j + 1]) {',
    '                swap(arr[j], arr[j + 1]);',
    '            }',
    '        }',
    '    }',
    '    return arr;',
    '}'
  ],
  selection: [
    'void selectionSort(vector<int>& arr) {',
    '    int n = arr.size();',
    '    for (int i = 0; i < n - 1; i++) {',
    '        int minIndex = i;',
    '        for (int j = i + 1; j < n; j++) {',
    '            if (arr[j] < arr[minIndex])',
    '                minIndex = j;',
    '        }',
    '        swap(arr[i], arr[minIndex]);',
    '    }',
    '    return arr;',
    '}'
  ],
  insertion: [
    'void insertionSort(vector<int>& arr) {',
    '    int n = arr.size();',
    '    for (int i = 1; i < n; i++) {',
    '        int key = arr[i];',
    '        int j = i - 1;',
    '        while (j >= 0 && arr[j] > key) {',
    '            arr[j + 1] = arr[j];',
    '            j--;',
    '        }',
    '        arr[j + 1] = key;',
    '    }',
    '    return arr;',
    '}'
  ],
  quick: [
    'int partition(vector<int>& arr, int left, int right) {',
    '    int pivot = arr[right];',
    '    int i = left - 1;',
    '    for (int j = left; j < right; j++) {',
    '        if (arr[j] < pivot) {',
    '            i++;',
    '            swap(arr[i], arr[j]);',
    '        }',
    '    }',
    '    swap(arr[i + 1], arr[right]);',
    '    return i + 1;',
    '}',
    'void quickSort(vector<int>& arr, int left, int right) {',
    '    if (left < right) {',
    '        int pivotIndex = partition(arr, left, right);',
    '        quickSort(arr, left, pivotIndex - 1);',
    '        quickSort(arr, pivotIndex + 1, right);',
    '    }',
    '    return arr;',
    '}'
  ],
  merge: [
    'void merge(vector<int>& arr, int left, int mid, int right) {',
    '    int n1 = mid - left + 1;',
    '    int n2 = right - mid;',
    '    vector<int> L(n1), R(n2);',
    '    for (int i = 0; i < n1; i++)',
    '        L[i] = arr[left + i];',
    '    for (int j = 0; j < n2; j++)',
    '        R[j] = arr[mid + 1 + j];',
    '    int i = 0, j = 0, k = left;',
    '    while (i < n1 && j < n2) {',
    '        if (L[i] <= R[j])',
    '            arr[k++] = L[i++];',
    '        else',
    '            arr[k++] = R[j++];',
    '    }',
    '    while (i < n1)',
    '        arr[k++] = L[i++];',
    '    while (j < n2)',
    '        arr[k++] = R[j++];',
    '}',
    'void mergeSort(vector<int>& arr, int left, int right) {',
    '    if (left < right) {',
    '        int mid = left + (right - left) / 2;',
    '        mergeSort(arr, left, mid);',
    '        mergeSort(arr, mid + 1, right);',
    '        merge(arr, left, mid, right);',
    '    }',
    '    return arr;',
    '}'
  ]
};

const javaCode = {
  linear: [
    'int linearSearch(int[] arr, int target) {',
    '    for (int i = 0; i < arr.length; i++) {',
    '        if (arr[i] == target)',
    '            return i;',
    '    }',
    '    return -1;',
    '}'
  ],
  binary: [
    'int binarySearch(int[] arr, int target) {',
    '    int left = 0, right = arr.length - 1;',
    '    while (left <= right) {',
    '        int mid = left + (right - left) / 2;',
    '        if (arr[mid] == target)',
    '            return mid;',
    '        else if (arr[mid] < target)',
    '            left = mid + 1;',
    '        else',
    '            right = mid - 1;',
    '    }',
    '    return -1;',
    '}'
  ],
  bubble: [
    'void bubbleSort(int[] arr) {',
    '    int n = arr.length;',
    '    for (int i = 0; i < n - 1; i++) {',
    '        for (int j = 0; j < n - i - 1; j++) {',
    '            if (arr[j] > arr[j + 1]) {',
    '                int temp = arr[j];',
    '                arr[j] = arr[j + 1];',
    '                arr[j + 1] = temp;',
    '            }',
    '        }',
    '    }',
    '    return arr;',
    '}'
  ],
  selection: [
    'void selectionSort(int[] arr) {',
    '    int n = arr.length;',
    '    for (int i = 0; i < n - 1; i++) {',
    '        int minIndex = i;',
    '        for (int j = i + 1; j < n; j++) {',
    '            if (arr[j] < arr[minIndex])',
    '                minIndex = j;',
    '        }',
    '        int temp = arr[i];',
    '        arr[i] = arr[minIndex];',
    '        arr[minIndex] = temp;',
    '    }',
    '    return arr;',
    '}'
  ],
  insertion: [
    'void insertionSort(int[] arr) {',
    '    int n = arr.length;',
    '    for (int i = 1; i < n; i++) {',
    '        int key = arr[i];',
    '        int j = i - 1;',
    '        while (j >= 0 && arr[j] > key) {',
    '            arr[j + 1] = arr[j];',
    '            j--;',
    '        }',
    '        arr[j + 1] = key;',
    '    }',
    '    return arr;',
    '}'
  ],
  quick: [
    'int partition(int[] arr, int left, int right) {',
    '    int pivot = arr[right];',
    '    int i = left - 1;',
    '    for (int j = left; j < right; j++) {',
    '        if (arr[j] < pivot) {',
    '            i++;',
    '            int temp = arr[i];',
    '            arr[i] = arr[j];',
    '            arr[j] = temp;',
    '        }',
    '    }',
    '    int temp = arr[i + 1];',
    '    arr[i + 1] = arr[right];',
    '    arr[right] = temp;',
    '    return i + 1;',
    '}',
    'void quickSort(int[] arr, int left, int right) {',
    '    if (left < right) {',
    '        int pivotIndex = partition(arr, left, right);',
    '        quickSort(arr, left, pivotIndex - 1);',
    '        quickSort(arr, pivotIndex + 1, right);',
    '    }',
    '    return arr;',
    '}'
  ],
  merge: [
    'void merge(int[] arr, int left, int mid, int right) {',
    '    int n1 = mid - left + 1;',
    '    int n2 = right - mid;',
    '    int[] L = new int[n1];',
    '    int[] R = new int[n2];',
    '    for (int i = 0; i < n1; i++)',
    '        L[i] = arr[left + i];',
    '    for (int j = 0; j < n2; j++)',
    '        R[j] = arr[mid + 1 + j];',
    '    int i = 0, j = 0, k = left;',
    '    while (i < n1 && j < n2) {',
    '        if (L[i] <= R[j])',
    '            arr[k++] = L[i++];',
    '        else',
    '            arr[k++] = R[j++];',
    '    }',
    '    while (i < n1)',
    '        arr[k++] = L[i++];',
    '    while (j < n2)',
    '        arr[k++] = R[j++];',
    '}',
    'void mergeSort(int[] arr, int left, int right) {',
    '    if (left < right) {',
    '        int mid = left + (right - left) / 2;',
    '        mergeSort(arr, left, mid);',
    '        mergeSort(arr, mid + 1, right);',
    '        merge(arr, left, mid, right);',
    '    }',
    '    return arr;',
    '}'
  ]
};

export default function PseudoCodePanel({ algorithm, currentStep }) {
  const [isMinimized, setIsMinimized] = useState(false);
  const cardRef = useRef(null);
  const code = algorithm ? pseudoCode[algorithm.id] : null;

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
        }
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
        }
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
        style={{ minHeight: isMinimized ? '70px' : '340px' }}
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
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                  </svg>
                )}
              </button>
              <div className="flex gap-1">
                {[0, 1, 2].map((dot) => (
                  <div
                    key={dot}
                    className={`w-2 h-2 rounded-full ${dot === 2 ? 'bg-gray-400' : 'bg-gray-600'
                      }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {!isMinimized && (
            <div className="flex-1 p-4 flex items-center justify-center">
              <div className="text-center space-y-4">
                <svg className="w-12 h-12 mx-auto text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                <p className="text-gray-400 text-sm">Select an algorithm to see pseudo code</p>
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
      style={{ height: isMinimized ? '70px' : '340px' }}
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
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
                </svg>
              )}
            </button>

            <div className="flex gap-1">
              {[0, 1, 2].map((dot) => (
                <div
                  key={dot}
                  className={`w-2 h-2 rounded-full ${dot === 2 ? 'bg-gray-400' : 'bg-gray-600'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>

        {!isMinimized && (
          <div className="flex-1 p-4 scrollbar-hide overflow-y-auto">
            <pre className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-3 font-mono text-xs h-full whitespace-pre-wrap break-words scrollbar-hide overflow-x-auto">
              {code.map((line, index) => {
                let highlight = false;
                if (algorithm && algorithm.id === 'linear' && currentStep) {
                  if (currentStep.description?.startsWith('Iterating index')) highlight = index === 1;
                  else if (currentStep.description?.startsWith('Checking element')) highlight = index === 2;
                  else if (currentStep.found && currentStep.description?.includes('Found')) highlight = index === 3;
                  else if (currentStep.comparison === 'Match found!') highlight = index === 3;
                  else if (currentStep.comparison === 'Element not found') highlight = index === 6;
                  else if (currentStep.description?.startsWith('Starting Linear Search')) highlight = index === 0;
                  else if (currentStep.description?.startsWith('Linear Search Complete!') || currentStep.notFound || currentStep.found || currentStep.description?.includes('not found in array')) highlight = index === code.length - 1;
                  else if (!currentStep || Object.keys(currentStep).length === 0) highlight = index === 0;
                }
                if (algorithm && algorithm.id === 'binary' && currentStep) {
                  if (currentStep.description?.startsWith('Starting Binary Search')) highlight = index === 0;
                  else if (currentStep.description?.startsWith('Setting search range')) highlight = index === 3;
                  else if (currentStep.description?.startsWith('Comparing')) highlight = index === 5;
                  else if (currentStep.description?.includes('Found') || currentStep.comparison === 'Match found!') highlight = index === 6;
                  else if (currentStep.description?.includes('search right half') || (currentStep.comparison && currentStep.comparison.includes('eliminate left half'))) highlight = index === 7 || index === 8;
                  else if (currentStep.description?.includes('search left half') || (currentStep.comparison && currentStep.comparison.includes('eliminate right half'))) highlight = index === 9 || index === 10;
                  else if (currentStep.comparison === 'Element not found - search space exhausted' || currentStep.description?.includes('not found in array') || currentStep.description?.startsWith('Binary Search Complete!') || currentStep.notFound || currentStep.found) highlight = index === code.length - 1;
                  else if (!currentStep || Object.keys(currentStep).length === 0) highlight = index === 0;
                }
                if (algorithm && algorithm.id === 'bubble' && currentStep) {
                  if (currentStep.description?.startsWith('Starting i loop iteration')) highlight = index === 2;
                  else if (currentStep.description?.startsWith('Comparing elements')) {
                    if (index === 3 || index === 4) highlight = true;
                  }
                  else if (currentStep.swapped) {
                    highlight = index === 5;
                  }
                  else if (currentStep.description?.startsWith('Starting Bubble Sort')) highlight = index === 0;
                  else if (currentStep.description?.startsWith('Bubble Sort Complete!')) highlight = index === code.length - 1;
                  else if (!currentStep || Object.keys(currentStep).length === 0) highlight = index === 0;
                }
                if (algorithm && algorithm.id === 'selection' && currentStep) {
                  if (currentStep.description?.startsWith('Finding minimum element')) highlight = index === 2;
                  else if (currentStep.description?.startsWith('Comparing element')) {
                    if (index === 4 || index === 5) highlight = true;
                  }
                  else if (currentStep.description?.startsWith('Found new minimum')) highlight = index === 6;
                  else if (currentStep.swapped) highlight = index === 9;
                  else if (currentStep.description?.startsWith('Starting Selection Sort')) highlight = index === 0;
                  else if (currentStep.description?.startsWith('Selection Sort Complete!') || currentStep.isFinalGreenStep) highlight = index === code.length - 1;
                  else if (!currentStep || Object.keys(currentStep).length === 0) highlight = index === 0;
                }
                if (algorithm && algorithm.id === 'insertion' && currentStep) {
                  if (currentStep.description?.startsWith('Extracting element')) {
                    if (index === 2 || index === 3 || index === 4) highlight = true;
                  }
                  else if (currentStep.description?.startsWith('Comparing')) {
                    if (index === 5 || index === 6) highlight = true;
                  }
                  else if (currentStep.shiftingAndInserting) highlight = index === 7;
                  else if (currentStep.insertionComplete) highlight = index === 8;
                  else if (currentStep.description?.startsWith('Starting Insertion Sort')) highlight = index === 0;
                  else if (currentStep.description?.startsWith('Insertion Sort Complete!') || currentStep.completed) highlight = index === code.length - 1;
                  else if (!currentStep || Object.keys(currentStep).length === 0) highlight = index === 0;
                }
                if (algorithm && algorithm.id === 'quick' && currentStep) {
                  if (currentStep.description?.startsWith('Starting Quick Sort')) {
                    highlight = index === 0;
                  } else if (currentStep.description?.startsWith('Partitioning')) {
                    if (index === 7 || index === 8) highlight = true; // partition procedure start
                  } else if (currentStep.description?.includes('base case')) {
                    if (index === 1) highlight = true; // if left < right then
                  } else if (currentStep.description?.includes('recursive call left')) {
                    if (index === 3) highlight = true; // quickSort(arr, left, pivotIndex - 1)
                  } else if (currentStep.description?.includes('recursive call right')) {
                    if (index === 4) highlight = true; // quickSort(arr, pivotIndex + 1, right)
                  } else if (currentStep.comparing) {
                    if (index === 10 || index === 11) highlight = true; // for loop and if arr[j] < pivot
                  } else if (currentStep.swapped) {
                    if (index === 13) highlight = true; // swap arr[i] and arr[j]
                  } else if (
                    currentStep.pivotPlaced ||
                    (currentStep.description && /Element at index \d+ is in correct position/.test(currentStep.description))
                  ) {
                    if (index === 16) highlight = true; // swap arr[i+1] and arr[right]
                  } else if (currentStep.description?.startsWith('Quick Sort Complete!')) {
                    highlight = index === code.length - 1;
                  } else if (currentStep.sorted) {
                    highlight = index === code.length - 1;
                  } else if (!currentStep || Object.keys(currentStep).length === 0) {
                    highlight = index === 0;
                  }
                }
                if (algorithm && algorithm.id === 'merge' && currentStep) {
                  if (currentStep.description?.startsWith('Starting Merge Sort')) {
                    highlight = index === 0;
                  } else if (currentStep.description?.includes('Splitting subarray')) {
                    if ([1, 2, 3, 4].includes(index)) highlight = true;
                  } else if (currentStep.description?.includes('Merging subarrays')) {
                    if (index === 5 || index === 6) highlight = true;
                  } else if (currentStep.description?.includes('Comparing')) {
                    if (index === 13) highlight = true;
                  } else if (currentStep.description?.includes('Placed')) {
                    if (index === 14) highlight = true;
                  } else if (currentStep.description?.startsWith('Merge Sort Complete!') || currentStep.completed) {
                    highlight = index === code.length - 1;
                  } else if (!currentStep || Object.keys(currentStep).length === 0) {
                    highlight = index === 0;
                  }
                }
                return (
                  <div
                    key={index}
                    className={`py-0.5 px-1 transition-colors flex items-center ${highlight ? 'bg-purple-300/15' : ''}`}
                  >
                    <span className="text-gray-500 mr-2 select-none" style={{minWidth: 24, textAlign: 'right'}}>
                      {(index + 1).toString().padStart(2, ' ')}.
                    </span>
                    <span className={
                      index === 0 || index === code.length - 1
                        ? 'text-purple-400'
                        : 'text-gray-300'
                    }>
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
