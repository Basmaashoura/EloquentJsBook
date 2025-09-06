function range(start, end) {
    let arr = [];
    if (start < end) {
        for (let pos = start; pos <= end; pos++) {
            arr.push(pos);
        }
    } else if (start > end) {
        for (let pos = end; pos <= start; pos++) {
            arr.push(pos);
        }
    } else {
        arr.push(start)
    }
    return arr;
}

function sum(step = 1, ...numbers) {
    let sum = 0;
    const [start, end] = [numbers[0], numbers[numbers.length - 1]]
    if (start < end) {
        for (let i = 0; i < numbers.length; i += step) {
            sum += numbers[i]
        }
    } else if (start > end) {
        for (let i = numbers.length - 1; i >= 0; i -= step) {
            sum += numbers[i];
        }
    } else {
        sum = numbers[0]
    }
    return sum;
}

console.log(sum(undefined, ...range(1, 10)))
