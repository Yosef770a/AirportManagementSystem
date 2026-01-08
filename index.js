import { Airport } from "./models/Airport.js";
import { RegularPassenger } from "./models/RegularPassenger.js";
import { StudentPassenger } from "./models/StudentPassenger.js";
import { AirportSystem } from "./services/AirportSystem.js";


const airport= new Airport();
const airportSystem= new AirportSystem(airport);
const studentPassenger= new StudentPassenger("yossi", 123, 2770, "codekod");
const regularPassenger= new RegularPassenger("yosef", 770, 2000);

const buyStudentPassenger = airportSystem.BuyVipTicket(studentPassenger, airportSystem.airport.flights[0])

const buyRegularPassenger = airportSystem.BuyRegularTicket(regularPassenger, airportSystem.airport.flights[1])


export {airport, airportSystem, studentPassenger, regularPassenger}

