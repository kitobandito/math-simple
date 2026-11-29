function findMode(numbers) {
    const frequency = {};
    let maxFreq = 0;
    let modes = [];

    numbers.forEach((num) => {
        frequency[num] = (frequency[num] || 0) + 1;
        if (frequency[num] > maxFreq) {
            maxFreq = frequency[num];
        }
    });

    for (const num in frequency) {
        if (frequency[num] === maxFreq) {
            modes.push(Number(num));
        }
    }

    return modes;
}

function findMedian(numbers) {
    numbers.sort((a, b) => a - b); // Sort the numbers
    const mid = Math.floor(numbers.length / 2);

    if (numbers.length % 2 === 0) {
        // if even return the average of the two middle numbers
        return (numbers[mid - 1] + numbers[mid]) / 2;
    } else {
        // If odd, return the middle number
        return numbers[mid];
    }
}


