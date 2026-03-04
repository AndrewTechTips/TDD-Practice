function arrayAnalyze (arr) {
    let object = {};

    //Sort the arr first, so the min and max will be the first and the last element
    arr.sort();

    object.min = arr.at(0);
    object.max = arr.at(-1);
    object.lengthh = arr.length;   //double h so we don t interfere with Object.length property
    object.average = ( arr.reduce( (sum, cur) => sum + cur, 0) ) / (arr.length);

    return object;
}

module.exports = arrayAnalyze;