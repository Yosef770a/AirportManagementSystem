export class VIPTicket { 
    constructor(ticketNumber, price, ownerName) {
        this.ticketNumber = ticketNumber
        this.price = price
        this.ownerName = ownerName
        this.benefitsList = [
            'Free alcohol',
            'Free food',
            'Hot towels' 
        ]
    } 
}
