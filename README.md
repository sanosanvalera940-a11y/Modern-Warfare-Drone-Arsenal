# Modern Warfare: Drone Arsenal

An arcade-style Minecraft Bedrock add-on project targeting Bedrock 1.21.72.

## Current prototype

- Adds a Recon Drone Controller item.
- Using the controller deploys a floating Recon Drone a short distance in front of the player.
- Includes separate Behavior Pack and Resource Pack.
- GitHub Actions packages both packs into a `.mcaddon` artifact.

This is an early playable foundation, not the complete arsenal yet. Advanced flight controls, additional fictional drone types, visual effects, and arcade combat features are planned for later iterations.

## Install

1. Download the latest `Modern-Warfare-Drone-Arsenal` artifact from the repository's **Actions** tab.
2. Extract the downloaded artifact ZIP. Inside it is `Modern_Warfare_Drone_Arsenal.mcaddon`.
3. Open the `.mcaddon` file on Android and choose Minecraft.
4. Activate both **Modern Warfare: Drone Arsenal** packs in a world. Enable the required Script/Beta APIs only if Minecraft prompts for them.

## Get the controller

Use this command in a world with cheats enabled:

```mcfunction
/give @s mwd:drone_controller
```

Then hold the controller and use it to deploy a reconnaissance drone.

## Build

The workflow `.github/workflows/build-addon.yml` runs on pushes to `main` that modify either pack, and can also be started manually from **Actions → Build Modern Warfare Drone Arsenal → Run workflow**.

The workflow validates all JSON files and creates:
- `Modern_Warfare_BP.mcpack`
- `Modern_Warfare_RP.mcpack`
- `Modern_Warfare_Drone_Arsenal.mcaddon`

## Safety and scope

All equipment is fictional and designed for game-style play. The project does not model real-world targeting or weapon-system operation.
