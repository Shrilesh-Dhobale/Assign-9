function calculatePerimeter() {
    const length = parseFloat(document.getElementById("length").value);
    const breadth = parseFloat(document.getElementById("breadth").value);
    const perimeter = 2 * (length + breadth);
    
    document.getElementById("result").innerText = `Perimeter: ${perimeter}`;
}
function clearInputs() {
    document.getElementById("length").value = '';
    document.getElementById("breadth").value = '';
    document.getElementById("result").innerText = 'Perimeter:';
}