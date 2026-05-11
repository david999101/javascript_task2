// 1

function getAbbr(str) {
    const splitArr = str.split(' ');
    let abbr = '';
    for (let i = 0; i < splitArr.length; i++) {
        abbr += splitArr[i][0];
    }
    return abbr;

}


// 2

function getSumOfDigit(nums) {
    const strNums = nums + '';
    let sum = 0
    for (let i = 0; i < strNums.length; i++) {
        sum += parseInt(strNums[i]);
    }
    return sum
}


//3

function removeDuplicates(str) {
    let newStr = '';
    for (let i = 0; i < str.length; i++) {
        if (!newStr.includes(str[i])){
            newStr += str[i];
        }
    }
    return newStr;
}


//4

function removeSpaces(str) {
    const splitStr = str.split(' ');
    return splitStr.join('');
}


// 5

function reverseEachWord(str) {
    const splitStr = str.split(' ');
    let newStr = '';
    for (let i = 0; i < splitStr.length; i++) {
        newStr += splitStr[i].split('').reverse().join('') + ' ';
    }

    return newStr;
}




