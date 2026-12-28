# Modern Warfare: Drone Arsenal

Arcade military-style add-on prototype for Minecraft Bedrock 1.21.72.

## Current prototype

- **Weapons** creative inventory group: controller, launch kit, game-fuel canister, and tactical map.
- **Fictional UAV "Skat"**: enlarged fixed-wing aircraft-style model (not a replica of a real weapon).
- **Launch kit**: deploys the aircraft into the world.
- **Tactical map**: aim at a block and use the map to set a waypoint; coordinates are shown in chat.
- **Control remote**: starts the in-game autopilot toward the waypoint.
- **Game-fuel canister**: restores the add-on's abstract in-game energy reserve.
- Separate Behavior Pack and Resource Pack; GitHub Actions builds the .mcaddon.

The waypoint and aircraft state are currently session-only. This is an early prototype: it does not yet include a full-screen map UI, animated propeller, detailed sound design, damage model, or a complete weapon arsenal.

## Install

1. Open the latest successful workflow under **Actions**.
2. Download the `Modern-Warfare-Drone-Arsenal` artifact ZIP.
3. Extract it; inside is `Modern_Warfare_Drone_Arsenal.mcaddon`.
4. Open the `.mcaddon` file on Android and import it into Minecraft.
5. Activate both **Modern Warfare: Drone Arsenal** packs in world settings.

## Get equipment

With cheats enabled, use:

```mcfunction
/give @s mwd:drone_launch_kit
/give @s mwd:tactical_map
/give @s mwd:drone_controller
/give @s mwd:synthetic_fuel_canister
```

## Basic controls

1. Use the **Launch Kit** to deploy the fictional UAV.
2. Look at a block at the destination and use the **Tactical Map** to set a waypoint.
3. Use the **Control Remote** to start the in-game autopilot.
4. Use the **Game-Fuel Canister** to restore the abstract game energy reserve.

## Build

The workflow `.github/workflows/build-addon.yml` validates JSON and packages the Behavior Pack and Resource Pack into `.mcaddon`. It runs on pack changes and can also be started manually from **Actions → Build Modern Warfare Drone Arsenal → Run workflow**.

## Scope

All equipment and behavior are fictional game mechanics. The add-on does not model real-world aircraft construction, fuel systems, targeting, or weapon operation.
