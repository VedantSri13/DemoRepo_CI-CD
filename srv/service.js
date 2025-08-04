const cds = require('@sap/cds');

module.exports = cds.service.impl(async function () {
    const { Bookings, Hotels } = this.entities;

    this.before('CREATE', Bookings, async (req) => {
        const { hotelID_hotelID, roomsBooked } = req.data;
        const hotel = await SELECT.one.from(Hotels).where({ hotelID: hotelID_hotelID });

        if (hotel.availableRooms < roomsBooked) {
            return req.error(400, `Only ${hotel.availableRooms} rooms are available`);
        }

        // const nights = (new Date(req.data.checkOutDate) - new Date(req.data.checkInDate)) / (1000 * 60 * 60 * 24);
        // req.data.totalAmount = nights * hotel.pricePerNight * roomsBooked;
    });

    this.after('CREATE', Bookings, async (data) => {
        await UPDATE(Hotels)
            .set({ availableRooms: { '-=': data.roomsBooked } })
            .where({ hotelID: data.hotelID_hotelID });
    });
});