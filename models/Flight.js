import {RegularTicket} from './RegularTicket.js'
import {VIPTicket} from './VIPTicket.js'


export class Flight {
  constructor(flightName, airline, flightNumber, maxPassengers, regularPrice, vipPrice) {
     this.flightName = flightName
     this.airline = airline
     this.flightNumber = flightNumber
     this.maxPassengers = maxPassengers
     this.regularPrice = regularPrice
     this.vipPrice = vipPrice
     this.ticketsList = []
     
     const amountCount = Math.floor(maxPassengers * 0.9)
     const amountVip = maxPassengers - amountCount
     
     for (let i = 1; i <= amountCount; i++) {
      this.ticketsList.push(new RegularTicket(i, regularPrice, null))
     }
     
     for (let i = amountVip + 1; i <= maxPassengers; i++) {
      this.ticketsList.push(new VIPTicket(i, vipPrice, null))
     }
  } 
}