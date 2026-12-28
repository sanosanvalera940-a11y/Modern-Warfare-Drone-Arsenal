import { world } from "@minecraft/server";

const CONTROLLER_ID = "mwd:drone_controller";
const DRONE_ID = "mwd:recon_drone";

// Using the controller deploys a harmless, floating reconnaissance drone.
world.afterEvents.itemUse.subscribe((event) => {
  const player = event.source;
  if (!player || player.typeId !== "minecraft:player") return;
  if (event.itemStack.typeId !== CONTROLLER_ID) return;

  const direction = player.getViewDirection();
  const origin = player.location;
  const spawnAt = {
    x: origin.x + direction.x * 2.5,
    y: origin.y + 1.2 + direction.y * 2.5,
    z: origin.z + direction.z * 2.5
  };

  try {
    const drone = player.dimension.spawnEntity(DRONE_ID, spawnAt);
    drone.nameTag = "Recon Drone";
    player.sendMessage("§b[MWD] §fRecon drone deployed.");
  } catch (error) {
    player.sendMessage("§c[MWD] Drone deployment failed. Check that the add-on is enabled.");
  }
});

world.afterEvents.playerSpawn.subscribe((event) => {
  if (event.initialSpawn) {
    event.player.sendMessage("§b[MWD] §fDrone Arsenal loaded. Use the Recon Drone Controller to deploy a drone.");
  }
});
