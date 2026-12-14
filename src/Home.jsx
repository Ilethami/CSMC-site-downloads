import DownloadButton from './components/dlButton';

const Modlist = (
  <div className="flex flex-wrap flex-row justify-between min-w-screen min-h-screen px-20 py-2 ">
    <div>
      <h3>
        <b>General Mods</b>
      </h3>
      <ul className="flex flex-row flex-wrap gap-x-6 gap-y-1 list-disc list-inside font">
        <li>Create Fabric</li>
        <li>Create: Steam 'n' Rails</li>
        <li>Create Crafts & Additions</li>
        <li>Create: Copycats+</li>
        <li>Create Big Cannons</li>
        <li>Create Deco</li>
        <li>Create Slice & Dice</li>
        <li>Create: Design n' Decor</li>
        <li>Create: New Age</li>
        <li>Create Goggles</li>
        <li>Create: Framed</li>
        <li>Create: Enchantment Industry</li>
        <li>Create: Dragons Plus</li>
        <li>Create Stuff 'N Additions</li>
        <li>Create Contraption Terminals</li>
        <li>Create: Dreams & Desires</li>
        <li>Tom's Simple Storage Mod</li>
        <li>Block Pack</li>
        <li>Carry On</li>
        <li>Saint's Dragons</li>
        <li>Farmer's Delight Refabricated</li>
        <li>Chipped</li>
        <li>Waystones</li>
        <li>Ribbits</li>
        <li>Icarus</li>
        <li>Archers (RPG Series)</li>
        <li>Arsenal (RPG Series)</li>
        <li>Wizards (RPG Series)</li>
        <li>Rogues & Warriors (RPG Series)</li>
        <li>Paladins & Priests (RPG Series)</li>
        <li>Skill Tree (RPG Series)</li>
        <li>Jewelry (RPG Series)</li>
        <li>Armory (RPG Series)</li>
        <li>Relics (RPG Series)</li>
        <li>Gazebos (RPG Series)</li>
        <li>More Relics (RPG Series Plus)</li>
        <li>Berserker (RPG Series Plus)</li>
        <li>Additional Jewelry (RPG Series Plus)</li>
        <li>Archers Expansion (RPG Series Plus)</li>
        <li>Elemental Wizards (RPG Series Plus)</li>
        <li>Forcemaster (RPG Series Plus)</li>
        <li>Loot & Explore</li>
        <li>Bard (RPG Series Plus)</li>
        <li>Witcher (RPG Series Plus)</li>
        <li>Marium's Soulslike Weaponry</li>
        <li>Zenith</li>
        <li>Comforts</li>
        <li>Traveler's Backpack</li>
        <li>Construction Wand (Fabric)</li>
      </ul>
    </div>
    <div>
      <h3>
        <b>Optimizations</b>
      </h3>
      <ul className="flex flex-row flex-wrap gap-x-6 gap-y-1 list-disc list-inside">
        <li>Create Fabric Sodium Fix</li>
        <li>FerriteCore</li>
        <li>Lithium </li>
        <li>ImmediatelyFast </li>
        <li>ModernFix</li>
        <li>Memory Leak Fix </li>
        <li>Clumps</li>
      </ul>
    </div>
    <div>
      <h3>
        <b>Utility</b>
      </h3>
      <ul className="flex flex-row flex-wrap gap-x-6 gap-y-1 list-disc list-inside">
        <li>Open Parties and Claims</li>
        <li>Lootr</li>
        <li>VeinMiner</li>
        <li>AppleSkin</li>
        <li>Simple Voice Chat</li>
        <li>Jade</li>
        <li>Zoomify (Zoom)</li>
        <li>Just Enough Items (JEI)</li>
        <li>Fzzy Config</li>
        <li>Debugify</li>
      </ul>
    </div>
    <div>
      <h3>
        <b>Libraries</b>
      </h3>
      <ul className="flex flex-row flex-wrap gap-x-6 gap-y-1 list-disc list-inside">
        <li>YetAnotherConfigLib (YACL)</li>
        <li>Architectury API</li>
        <li>Fabric Language Kotlin</li>
        <li>Ritchie's Projectile Library</li>
        <li>Silk</li>
        <li>Fabric API</li>
        <li>MezzConfig</li>
        <li>Cloth Config API</li>
        <li>GeckoLib</li>
        <li>Athena</li>
        <li>Resourceful Lib</li>
        <li>TerraBlender</li>
        <li>Balm</li>
        <li>YUNG’s API</li>
        <li>Bookshelf</li>
        <li>Resourceful Config</li>
        <li>Common Network</li>
        <li>Spell Engine</li>
        <li>Spell Power Attributes</li>
        <li>playerAnimator</li>
        <li>Trinkets</li>
        <li>Shield API</li>
        <li>Ranged Weapon API</li>
        <li>Structure Pool API</li>
        <li>Armor Model API</li>
        <li>Pufferfish’s Skills</li>
        <li>Curios API</li>
        <li>More RPG Library</li>
        <li>AttributeFix</li>
        <li>FakerLib</li>
        <li>Zenith Attributes</li>
        <li>Forge Config API Port</li>
        <li>Cardinal Components API</li>
      </ul>
    </div>
    <div>
      <h3>
        <b>Client Mods</b>
      </h3>
      <ul className="flex flex-row flex-wrap gap-x-6 gap-y-1 list-disc list-inside">
        <li>CreateBetterFps</li>
        <li>Sodium</li>
        <li>Sodium Extra</li>
        <li>Iris Shaders</li>
        <li>Mod Menu</li>
        <li>Reese's Sodium Options</li>
        <li>Chat Heads</li>
        <li>3D Skin Layers</li>
        <li>Entity Culling</li>
        <li>Xaero's World Map</li>
        <li>Xaero's Minimap</li>
        <li>Distant Horizons</li>
        <li>BetterF3</li>
        <li>Freecam</li>
        <li>ReplayMod</li>
        <li>Enchantment Descriptions</li>
        <li>Luxium: Let there be light</li>
      </ul>
    </div>
    <div>
      <h3>
        <b>Server Mods</b>
      </h3>
      <ul className="flex flex-row flex-wrap gap-x-6 gap-y-1 list-disc list-inside">
        <li>SkinRestorer</li>
        <li>YUNG's Better Nether Fortresses</li>
        <li>YUNG's Better Dungeons</li>
        <li>YUNG's Better Ocean Monuments</li>
        <li>YUNG's Better Mineshafts</li>
        <li>YUNG's Better Jungle Temples</li>
        <li>YUNG's Better End Island</li>
        <li>YUNG's Better Strongholds</li>
        <li>YUNG's Better Desert Temples</li>
        <li>YUNG's Better Witch Huts</li>
        <li>Streams Reflowing</li>
        <li>e4mc</li>
        <li>Ender Dragon Fight Remastered</li>
      </ul>
    </div>
  </div>
);

export default function Home() {
  return (
    <>
      <div className="flex flex-col items-center min-w-screen min-h-screen py-2">
        <h1 className="text-4xl font-bold text-center">
          <b>CSMC Mod List</b>
        </h1>
        {Modlist}
        <div className="flex flex-row gap-6">
          <DownloadButton
            path="https://github.com/Ilethami/CSMC-site-downloads/releases/download/v.0.0.1/client.zip"
            text="Download Client"
            variant="stone"
          />
          <DownloadButton
            path="https://github.com/Ilethami/CSMC-site-downloads/releases/download/v.0.0.1/mods.zip"
            text="Download Mods"
            variant="grass"
          />
          <DownloadButton
            path="https://github.com/Ilethami/CSMC-site-downloads/releases/download/v.0.0.1/server.zip"
            text="Download Server"
            variant="stone"
          />
          <DownloadButton
            path="https://github.com/Ilethami/CSMC-site-downloads/releases/download/v.0.0.1/CSMC1.zip"
            text="Download Modpack"
            variant="grass"
          />
        </div>
      </div>
    </>
  );
}
