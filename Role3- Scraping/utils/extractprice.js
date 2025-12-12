module.exports = function extractPrice(text) {
    return Number(text.replace(/[^0-9]/g, ""));
};
