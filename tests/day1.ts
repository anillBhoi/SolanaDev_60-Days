import * as anchor from "@project-serum/anchor";
import { Program } from "@project-serum/anchor";
import { Day1 } from "../target/types/day1";

describe("day1", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.Day1 as Program<Day1>;

  it("Is initialized!", async () => {
    // Add your test here.
    const tx = await program.methods.initialize().rpc();
    console.log("Your transaction signature", tx);
  });
});
