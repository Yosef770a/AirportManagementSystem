
import { Airport } from '../models/Airport.js';
import { RegularPassenger } from '../models/RegularPassenger.js';
import { RegularTicket } from '../models/RegularTicket.js';
import { VIPTicket } from '../models/VIPTicket.js';
import { StudentPassenger } from '../models/StudentPassenger.js'
import { Flight } from '../models/Flight.js';

import { ifEnoughMoney } from '../util.js'

export class AirportSystem {
    constructor(airport) {
        this.airport = airport

        const flights = [
            new Flight("Flight to Panama", "El Al", 213, 300, 400, 500),
            new Flight("Flight to Brooklyn", "El Al", 770, 500, 600, 900),
            new Flight("Flight to Somaliland", "El Al", 4576, 100, 45, 60),
        ]
        flights.forEach(flight => {
            this.airport.flights.push(flight)
        });

    }



    BuyRegularTicket(objPassenger, objFlight) {
        const ticketAvailable = objFlight.ticketsList.find((ticket) => {
            return !ticket.ownerName && ticket instanceof RegularTicket;
        });

        if (!ticketAvailable) {
            throw new Error('No ticket available');
        }

        let cost = ticketAvailable.price;

        if (objPassenger instanceof StudentPassenger) {
            cost = objFlight.regularPrice * 0.9;
        } else if (objPassenger instanceof RegularPassenger) {
            if (objPassenger.knowAirportEmploy === true) {
                cost = objFlight.regularPrice * 0.8;
            }
        }

        if (!ifEnoughMoney(cost, objPassenger.amountMoney)) {
            throw new Error('There is not enough money');
        }

        ticketAvailable.ownerName = objPassenger.name;
        objPassenger.amountMoney -= cost;

        return ticketAvailable;
    }



    BuyVipTicket(objPassenger, objFlight) {
        const ticketAvailable = objFlight.ticketsList.find((ticket) => {
            return !ticket.ownerName && ticket instanceof VIPTicket;
        });

        if (!ticketAvailable) {
            throw new Error('No ticket available');
        }

        let cost = ticketAvailable.price;

        if (objPassenger instanceof RegularPassenger) {
            if (objPassenger.knowAirportEmploy === true) {
                cost = objFlight.vipPrice * 0.85;
            }
        }

        if (!ifEnoughMoney(cost, objPassenger.amountMoney)) {
            return false
        }

        ticketAvailable.ownerName = objPassenger.name;
        objPassenger.amountMoney -= cost;

        return ticketAvailable;
    }

}

