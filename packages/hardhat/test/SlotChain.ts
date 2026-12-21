import { expect } from "chai";
import { ethers } from "hardhat";

describe("SlotChain", function () {
  async function setup() {
    const [alice, bob] = await ethers.getSigners();
    const contract = await (await ethers.getContractFactory("SlotChain")).deploy();
    await contract.waitForDeployment();
    return { contract, alice, bob };
  }
  it("books a free slot", async () => {
    const { contract, alice } = await setup();
    expect(await contract.isAvailable(0)).to.equal(true);
    await contract.connect(alice).bookSlot(0);
    expect(await contract.getBooking(0)).to.equal(alice.address);
    expect(await contract.isAvailable(0)).to.equal(false);
  });
  it("emits SlotBooked", async () => {
    const { contract, alice } = await setup();
    await expect(contract.connect(alice).bookSlot(0)).to.emit(contract, "SlotBooked").withArgs(0, alice.address);
  });
  it("rejects duplicate booking from either wallet", async () => {
    const { contract, alice, bob } = await setup();
    await contract.connect(alice).bookSlot(0);
    await expect(contract.connect(alice).bookSlot(0)).to.be.revertedWith("Slot already booked");
    await expect(contract.connect(bob).bookSlot(0)).to.be.revertedWith("Slot already booked");
    expect(await contract.getBooking(0)).to.equal(alice.address);
  });
  it("cancels own booking and allows rebooking", async () => {
    const { contract, alice, bob } = await setup();
    await contract.connect(alice).bookSlot(4);
    await contract.connect(alice).cancelBooking(4);
    expect(await contract.getBooking(4)).to.equal(ethers.ZeroAddress);
    await contract.connect(bob).bookSlot(4);
    expect(await contract.getBooking(4)).to.equal(bob.address);
  });
  it("rejects cancellation by another wallet or on a free slot", async () => {
    const { contract, alice, bob } = await setup();
    await contract.connect(alice).bookSlot(1);
    await expect(contract.connect(bob).cancelBooking(1)).to.be.revertedWith("Not booking owner");
    await expect(contract.connect(alice).cancelBooking(2)).to.be.revertedWith("Not booking owner");
    expect(await contract.getBooking(1)).to.equal(alice.address);
  });
  it("rejects invalid slots in every function", async () => {
    const { contract } = await setup();
    await expect(contract.bookSlot(5)).to.be.revertedWith("Invalid slot");
    await expect(contract.cancelBooking(5)).to.be.revertedWith("Invalid slot");
    await expect(contract.getBooking(5)).to.be.revertedWith("Invalid slot");
    await expect(contract.isAvailable(5)).to.be.revertedWith("Invalid slot");
  });
});
