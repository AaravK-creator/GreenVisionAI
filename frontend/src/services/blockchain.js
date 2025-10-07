import Web3 from "web3";
import TreeNFT from "../contracts/TreeNFT.json";

const CONTRACT_ADDRESS = "your_deployed_contract_address";

export const mintNFT = async (account, tokenURI) => {
  const web3 = new Web3(window.ethereum);
  const contract = new web3.eth.Contract(TreeNFT.abi, CONTRACT_ADDRESS);
  const tx = await contract.methods.mintTreeNFT(account, tokenURI).send({ from: account });
  return tx;
};
