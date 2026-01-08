This is a small airport management system project using JavaScript.
The system uses OOP principles (classes, inheritance, encapsulation and polymorphism) and includes unit tests.

The project structure from above:
models/     #This folder contains all the object models (entities). When the different classes create the objects according to the entities here.
    ./RegularTicket.js
    ./VIPTicket.js
    ./Airport.js
    ./StudentPassenger.js
    ./Flight.js
    ./RegularPassenger.js


services/
Contains the AirportSystem class which represents a "system". This class receives an instance of the Airport entity in the constructor. It creates 3 flights with random details in the constructor, and accesses methods for purchasing tickets from the flights that exist in the same instance of the Airport that was passed to it.


