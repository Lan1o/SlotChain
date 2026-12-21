// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SlotChain {
    mapping(uint256 => address) private bookings;
    event SlotBooked(uint256 indexed slot, address indexed owner);

    modifier validSlot(uint256 slot) {
        require(slot < 5, "Invalid slot");
        _;
    }

    function getBooking(uint256 slot) external view validSlot(slot) returns (address) {
        return bookings[slot];
    }

    function isAvailable(uint256 slot) external view validSlot(slot) returns (bool) {
        return bookings[slot] == address(0);
    }

    function bookSlot(uint256 slot) external validSlot(slot) {
        require(bookings[slot] == address(0), "Slot already booked");
        bookings[slot] = msg.sender;
        emit SlotBooked(slot, msg.sender);
    }

    function cancelBooking(uint256 slot) external validSlot(slot) {
        require(bookings[slot] == msg.sender, "Not booking owner");
        delete bookings[slot];
    }
}
