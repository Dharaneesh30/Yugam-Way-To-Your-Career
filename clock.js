$(document).ready(function() {
    function getDateTime() {
        const now = new Date();

        const date = now.toLocaleDateString();
        const time = now.toLocaleTimeString();

        const dateTimeJson = {
            date: date,
            time: time
        };

        return dateTimeJson;
    }

    function displayDateTime() {
        const dateTime = getDateTime();
        const displayHtml = `
            <p>Date: ${dateTime.date}</p>
            <p>Time: ${dateTime.time}</p>
        `;

        $('#datetime').html(displayHtml);
    }
    
    displayDateTime();
    setInterval(displayDateTime, 1000);
});