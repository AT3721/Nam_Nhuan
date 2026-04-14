let year = parseInt(prompt("Enter a year"));
if (year % 4 == 0) {
    if (year % 100 != 0) {
        alert("Đây là năm nhuận!");
    } else {
        if (year % 400 != 0) {
            alert("Không phải là năm nhuận!");
        }
        else {
            alert("Đây là năm nhuận!");
        }
    }
}
else { alert("Không phải là năm nhuận!"); }