/**
 * 快速排序算法实现
 * Quick Sort Algorithm Implementation
 */

/**
 * 快速排序主函数
 * @param {Array} arr - 待排序数组
 * @returns {Array} - 排序后的数组
 */
function quickSort(arr) {
    // 创建数组副本，避免修改原数组
    const array = arr.slice();
    
    if (array.length <= 1) {
        return array;
    }
    
    quickSortHelper(array, 0, array.length - 1);
    return array;
}

/**
 * 快速排序辅助函数（原地排序）
 * @param {Array} arr - 数组
 * @param {number} left - 左边界索引
 * @param {number} right - 右边界索引
 */
function quickSortHelper(arr, left, right) {
    if (left < right) {
        // 获取分区点
        const pivotIndex = partition(arr, left, right);
        
        // 递归排序左半部分
        quickSortHelper(arr, left, pivotIndex - 1);
        
        // 递归排序右半部分
        quickSortHelper(arr, pivotIndex + 1, right);
    }
}

/**
 * 分区函数
 * @param {Array} arr - 数组
 * @param {number} left - 左边界索引
 * @param {number} right - 右边界索引
 * @returns {number} - 基准元素的最终位置
 */
function partition(arr, left, right) {
    // 选择最右边的元素作为基准
    const pivot = arr[right];
    
    // i 指向小于基准的区域的最后一个元素
    let i = left - 1;
    
    for (let j = left; j < right; j++) {
        // 如果当前元素小于或等于基准
        if (arr[j] <= pivot) {
            i++;
            // 交换 arr[i] 和 arr[j]
            swap(arr, i, j);
        }
    }
    
    // 将基准元素放到正确的位置
    swap(arr, i + 1, right);
    
    return i + 1;
}

/**
 * 交换数组中两个元素
 * @param {Array} arr - 数组
 * @param {number} i - 第一个元素索引
 * @param {number} j - 第二个元素索引
 */
function swap(arr, i, j) {
    const temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}

/**
 * 快速排序（简洁版 - 使用额外空间）
 * @param {Array} arr - 待排序数组
 * @returns {Array} - 排序后的数组
 */
function quickSortSimple(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    
    // 选择中间元素作为基准
    const pivotIndex = Math.floor(arr.length / 2);
    const pivot = arr[pivotIndex];
    
    const left = [];   // 小于基准的元素
    const middle = []; // 等于基准的元素
    const right = [];  // 大于基准的元素
    
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < pivot) {
            left.push(arr[i]);
        } else if (arr[i] > pivot) {
            right.push(arr[i]);
        } else {
            middle.push(arr[i]);
        }
    }
    
    // 递归排序并合并结果
    return quickSortSimple(left).concat(middle, quickSortSimple(right));
}

// ==================== 测试代码 ====================

// 测试用例
const testCases = [
    [64, 34, 25, 12, 22, 11, 90],
    [5, 4, 3, 2, 1],
    [1, 2, 3, 4, 5],
    [3, 3, 3, 3, 3],
    [1],
    [],
    [-5, 10, -3, 8, 0, -1, 7]
];

console.log('=== 快速排序测试 ===\n');

testCases.forEach((testCase, index) => {
    const original = testCase.slice();
    const sorted = quickSort(testCase);
    const sortedSimple = quickSortSimple(testCase);
    
    console.log(`测试用例 ${index + 1}:`);
    console.log(`  原始数组: [${original.join(', ')}]`);
    console.log(`  原地排序: [${sorted.join(', ')}]`);
    console.log(`  简洁版本: [${sortedSimple.join(', ')}]`);
    console.log('');
});

// 导出函数（如果在 Node.js 环境中使用）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { quickSort, quickSortSimple };
}
