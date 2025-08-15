document.getElementById('searchForm').addEventListener('submit', function (e) {
    e.preventDefault(); //To orevent reload
   
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    const travelDate = document.getElementById('travelDate').value;
    const adults = parseInt(document.getElementById('adults').value);
    const children = parseInt(document.getElementById('children').value);

    const totalPassengers = adults + children

    // Store trip info temporarily (for next page)
    const tripInfo = {
        from,
        to,
        travelDate,
        adults,
        children,
        totalPassengers
    };

    localStorage.setItem('tripInfo', JSON.stringify(tripInfo));

    // Navigate to available buses page
    window.location.href = "available.html"
})









