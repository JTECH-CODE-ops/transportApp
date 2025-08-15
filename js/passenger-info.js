const trip = JSON.parse(localStorage.getItem("tripInfo"));
const selectedSeats = JSON.parse(localStorage.getItem("selectedSeats"));
const passengerFormContainer = document.getElementById("passengerFormContainer");
const submitButton = document.getElementById("submitPassengerInfo");


if (!trip || !selectedSeats) {
    passengerFormContainer.innerHTML = "<p> Trip or seat information not found. Please go back.</p>"

} else {
    const totalPassengers = trip.totalPassengers;

    for (let i = 0; i < totalPassengers; i++) {
        const passengerDiv = document.createElement("div");
        passengerDiv.classList.add("passenger-block");

        passengerDiv.innerHTML = `
        <h4>Passenger ${i + 1} </h4>
        <label>Full Name:</label>
        <input typr="text" placeholder="Full Name" id="name-${i}" required />
        <label>Age:</label>
        <input type="number" placeholder="Age" id="age-${i}" required/>
        
        `;

        passengerFormContainer.appendChild(passengerDiv);
    }

    submitButton.addEventListener("click", () => {
        const passengers = [];

        for(let i = 0; i < totalPassengers; i++){
            const name = document.getElementById(`name-${i}`).value.trim();
            const age   = parseInt(document.getElementById(`age-${i}`).value);

            if(!name || isNaN(age)){
                alert(`Please fill out the information for Passenger ${i + 1}`);
                return;
            }

            passengers.push({
                name,
                age,
                seat: selectedSeats[i]
            });
        }

        localStorage.setItem("passengerDetails", JSON.stringify(passengers));
        window.location.href = "ticket.html";
    })
}