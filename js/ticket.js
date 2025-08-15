const trip  =JSON.parse(localStorage.getItem('tripInfo'));
const bus = JSON.parse(localStorage.getItem('selectedBus'));
const passengers = JSON.parse(localStorage.getItem('passengerDetails'));





const ticketDetails = document.getElementById('ticketDetails');

if(!trip || !bus || !passengers) {
    ticketDetails.innerHTML = "<p>Missing booking information. Please go back and complete your booking.</p>";

}else{

    // Generate random ticket number
    const ticketNnumber = "TKT" + Date.now().toString().slice(-6) + Math.floor(Math.random() * 100);


    let html = `
    <p><strong>Ticket Number:</strong>${ticketNnumber}</p>
    <h3>Bus: ${bus.name}</h3>
    <p><strong>From:</strong>${trip.from} &nbsp;&nbsp; <strong>To:</strong>${trip.to}</p>
    <p><strong>Departure Time: </strong> ${bus.departure}</p>
    <p><strong>Total Passengers: </strong> ${passengers.length}</p>
    <hr>
    <h4>Passenger List:</h4>

    `;


    passengers.forEach((passenger, index) => {
        html += `
        <div class="passenger-summary">
        <p><strong>${index + 1}. ${passenger.name}</strong>(Age: ${passenger.age})- Seat: ${passenger.seat}</p>
        
        </div>

        `;
    });

    ticketDetails.innerHTML = html;
}

// PDF Export
document.getElementById('downloadPdf').addEventListener('click', () => {
    const element  = document.getElementById('ticketWrapper');
    const opt = {
        margin: 0.5,
        filename:'ticket.pdf',
        image: {type: 'jpeg', quality: 0.98},
        html2canvas: {scale: 2},
        jsPDF: {unit: 'in', format:'letter', orientation:'portriat'}
    };
    html2pdf().from(element).set(opt).save();
});