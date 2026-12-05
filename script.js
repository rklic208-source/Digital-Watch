function updateClock() {

    const now = new Date();

    let hours = String(now.getHours()).padStart(2, '0');

    let minutes = String(now.getMinutes()).padStart(2, '0');

    let seconds = String(now.getSeconds()).padStart(2, '0');


    document.getElementById("clock").innerText =
        hours + ":" + minutes + ":" + seconds;


    const options = {

        weekday: 'short',

        month: 'short',

        day: '2-digit'

    };


    let date = now.toLocaleDateString('en-US', options);

    document.getElementById("date").innerText =
        date.toUpperCase();

}


// Update every second

setInterval(updateClock, 1000);


// Run immediately

updateClock();