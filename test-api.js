const API_KEY = process.env.WINNIPEG_TRANSIT_API_KEY;

async function testAPI() {
    const url = `https://api.winnipegtransit.com/v4/stops/10611/schedule.json?api-key=${API_KEY}`;

    try {
        const response = await fetch(url);

        console.log("Status:", response.status);

        const data = await response.text();

        console.log(data);
    } catch (error) {
        console.error(error);
    }
}

testAPI();