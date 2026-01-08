import { test, describe } from 'node:test';
import assert from 'node:assert';
import {airport, airportSystem, studentPassenger, regularPassenger} from './index.js'

describe('AirportSystem Tests when there is no money', () => {
    test('Check buy VIP ticket for studentr', () => {
        studentPassenger.amountMoney = 90
        airportSystem.airport.flights[0].vipPrice = 100

        const result = airportSystem.BuyVipTicket(studentPassenger, airportSystem.airport.flights[0]);
        assert.strictEqual(result, false);
    });
});


describe('AirportSystem Tests when there is no money', () => {

    test('Check The ticket owner name matches the passenger name', () => {
        studentPassenger.name = "yossi"
        studentPassenger.amountMoney = 900
        airportSystem.airport.flights[0].vipPrice = 700
        const result = airportSystem.BuyVipTicket(studentPassenger, airportSystem.airport.flights[0]);
        assert.strictEqual(result.ownerName, studentPassenger.name);
    });


    test('Check The passenger’s money is reduced by the correct ticket price', () => {
        studentPassenger.amountMoney = 900;
        airportSystem.airport.flights[0].vipPrice = 700;
        airportSystem.BuyVipTicket(studentPassenger, airportSystem.airport.flights[0]);
        assert.strictEqual(studentPassenger.amountMoney, 900 - 700);
    });
});

