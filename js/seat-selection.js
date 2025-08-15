const selectedBus = JSON.parse(localStorage.getItem('selectedBus'));
const trip = JSON.parse(localStorage.getItem('tripInfo'));


const busDetails  =document.getElementById('busDetails');
const seatsGrid = document.getElementById('seatsGrid');
const nextButton = document.getElementById('nextButton');

if(!selectedBus || !trip) {
    seatsGrid.innerHTML = "<p>Bus or trip information not found. please go back tot the previous step.</p>"
}else {
    busDetails.innerHTML = `You are booking a seat on <strong>${selectedBus.name}</strong> departing at <strong>${selectedBus.departure}</strong> from <strong>${trip.from}</strong> to <strong>${trip.to}</strong>`;

// Generate seats (let's assume there are 20 seats on the bus)
const totalSeats = 20;
const totalPassengers = trip.totalPassengers;
const seatLayout = [];

// create s grid of seats
for(let i = 1; i <= totalSeats; i++) {
    seatLayout.push(i);
}

seatLayout.forEach(seat => {
    const seatDiv = document.createElement('div');
    seatDiv.className = 'seat';
    
    seatDiv.innerHTML = `<button onclick="selectSeat(${seat})" id="seat-${seat}">Seat ${seat}</button>`;
    seatsGrid.appendChild(seatDiv)
});

//Track selected seats
let selectedSeats = [];
function selectSeat(seatNumber) {
    const seatButton = document.getElementById(`seat-${seatNumber}`);
    if(seatButton.classList.contains('selected')) {
        seatButton.classList.remove('selected');
        selectedSeats = selectedSeats.filter(seat => seat !== seatNumber);
    }else {
        if(selectedSeats.length < totalPassengers) {
            seatButton.classList.add('selected');
            selectedSeats.push(seatNumber);
        }else {
            alert('You can only select the number of seats for the total passengers.');

        }
    }
}

// proceed to the next step
nextButton.addEventListener('click', function() {
    if(selectedSeats.length !== totalPassengers){
        alert(`Please select ${totalPassengers} seat(s).`);
        return;
    }

    // Save selected seats and proceed to passenger info page
    localStorage.setItem('selectedSeats', JSON.stringify(selectedSeats));
    window.location.href = "passenger-info.html"
})





}
