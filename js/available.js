const trip = JSON.parse(localStorage.getItem('tripInfo'));
const busesList = document.getElementById('busesList')
const tripDetails = document.getElementById('tripDetails');

if (!trip) {
    busesList.innerHTML = "<p>No Trip data found. Please go back to homepage</p>";
} else {
    tripDetails.innerHTML = 
    `
    Trip:
    <strong> ${trip.from}</strong> to <strong>${trip.to}</strong>
     on
     <strong>${trip.travelDate}</strong>

     <br>
     Passengers: <strong>${trip.totalPassengers}</strong>
     (Adults: ${trip.adults}, Children: ${trip.children})

    `;


    //    Sample static bus data
    const availableBuses = [
        {
            id: 1,
            name: "1st CLASS",
            departure: "08:00 am",
            arrival: "01:00 pm",
            fare: 7000
        },
        {
            id: 2,
            name: "2nd CLASS",
            departure: "10:00 am",
            arrival: "03:30 pm",
            fare: 4000
        },
        {
            id: 3,
            name: "3rd CLASS",
            departure: "02:00 am",
            arrival: "07:00 pm",
            fare: 9000
        }
    ];


    availableBuses.forEach(bus => {
        const div = document.createElement('div');
        div.className = "bus-card";
        div.innerHTML = `
        <h3>${bus.name}</h3>
        <p>Departure:${bus.arrival}</p>
        <p>Fare per passenger: N ${bus.fare}</p>
        <button onclick="selectBus(${bus.id})">Book Now</button>
        `;

        busesList.appendChild(div);
    });

    // save selected bus and go to seat selection
    window.selectBus = function (id) {
        const selected = availableBuses.find(bus => bus.id === id);
        localStorage.setItem('selectedBus', JSON.stringify(selected));
        window.location.href = "seat-selection.html";
    };

    
}