let arr = [2, 5, 8, 3, 9, 1, 6, 4];
const screen = document.getElementById('display');
screen.innerText = arr;

const merge = (arr, p, q, r) => {
    let nl = q - p + 1;
    let nr = r - q;
    const right = [];
    const left = [];

    for (let i = 0; i <= nl - 1; i++) {
        left[i] = arr[p + i];
    }


    for (let i = 0; i <= nr - 1; i++) {
        right[i] = arr[q + 1 + i];
    }
    let i = 0, j = 0, k = p;
    while (i < nl && j < nr) {
        if (left[i] <= right[j]) {
            arr[k] = left[i];
            i++;
            k++;
        } else {
            arr[k] = right[j];
            j++;
            k++;
        }
    }
    while (i < nl) {
        arr[k] = left[i];
        i++;
        k++;
    }
    while (j < nr) {
        arr[k] = right[j];
        j++;
        k++;
    }
}
const mergeSort = (arr, start, end) => {
    if (start < end) {
        let mid = Math.floor(start + (end - start) / 2);
        mergeSort(arr, start, mid);
        mergeSort(arr, mid + 1, end);
        merge(arr, start, mid, end);
    }
}
mergeSort(arr, 0, arr.length-1);
screen.innerText= arr;