module.exports = {
    getCurrentDate() {
        const date = new Date();
        const year = date.getFullYear();
        const month = date.getMonth() + 1;
        const day = date.getDate() - 2;
        if(day <= 0)
        {
            day = 28;
            month--;
            if(month <= 0)
            {
                month = 12;
            }
        }
        return `${year}-${month}-${day}`;
    },
    getRandomInt(max) {
        return Math.floor(Math.random() * Math.floor(max));
    }
}