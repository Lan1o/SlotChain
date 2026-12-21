import { HardhatRuntimeEnvironment } from "hardhat/types";
import { DeployFunction } from "hardhat-deploy/types";

const deploySlotChain: DeployFunction = async function (hre: HardhatRuntimeEnvironment) {
  const { deployer } = await hre.getNamedAccounts();
  await hre.deployments.deploy("SlotChain", { from: deployer, args: [], log: true });
};
export default deploySlotChain;
deploySlotChain.tags = ["SlotChain"];
