function capitalize (string) {

    let first = string[0].toUpperCase();
    return first += string.slice(1);
}

module.exports = capitalize