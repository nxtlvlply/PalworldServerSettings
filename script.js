// ═══════════════════════════════════════════════════════════════════════
// Palworld Server Settings Tool — script.js
// All 119 settings in EXACT original order from PalWorldSettings.ini
// ═══════════════════════════════════════════════════════════════════════

const SETTINGS = [
  // ── 1 ──
  {
    key: 'Difficulty',
    type: 'enum',
    defaultValue: 'None',
    options: ['None', 'Casual', 'Normal', 'Hard'],
    description: 'Difficulty preset. Range: None, Casual, Normal, Hard. Overrides most other rate multipliers unless set to None.',
    tag: 'Difficulty preset'
  },
  // ── 2 ──
  {
    key: 'RandomizerType',
    type: 'enum',
    defaultValue: 'None',
    options: ['None', 'Region', 'All'],
    description: 'Pal spawn randomization mode. Range: None (No Randomization), Region (Randomize per region), All (Completely Random).',
    tag: 'Randomizer mode'
  },
  // ── 3 ──
  {
    key: 'RandomizerSeed',
    type: 'string',
    defaultValue: '',
    description: 'Seed value used when Pal spawn randomization mode is enabled. Leave blank for a random seed.',
    tag: 'Randomizer seed'
  },
  // ── 4 ──
  {
    key: 'bIsRandomizerPalLevelRandom',
    type: 'bool',
    defaultValue: false,
    description: 'If True, wild Pal levels are fully random. If False, levels are randomized within each area\'s range.',
    tag: 'Random Pal levels'
  },
  // ── 5 ──
  {
    key: 'DayTimeSpeedRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Daytime progression speed multiplier. Lower = longer days. Range: 0.1 to 5.0.',
    tag: 'Day speed'
  },
  // ── 6 ──
  {
    key: 'NightTimeSpeedRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Nighttime progression speed multiplier. Lower = longer nights. Range: 0.1 to 5.0.',
    tag: 'Night speed'
  },
  // ── 7 ──
  {
    key: 'ExpRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'EXP gain rate multiplier. Higher = more experience gained. Range: 0.1 to 20.0.',
    tag: 'EXP rate'
  },
  // ── 8 ──
  {
    key: 'PalCaptureRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Pal capture chance multiplier. Higher = easier to catch. Range: 0.5 to 2.0.',
    tag: 'Capture rate'
  },
  // ── 9 ──
  {
    key: 'PalSpawnNumRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Pal appearance rate multiplier. Higher = more Pals spawn. Range: 0.5 to 3.0. Note: High values affect performance.',
    tag: 'Spawn rate'
  },
  // ── 10 ──
  {
    key: 'PalDamageRateAttack',
    type: 'float',
    defaultValue: 1.0,
    description: 'Damage dealt by Pals multiplier. Range: 0.1 to 5.0.',
    tag: 'Pal attack damage'
  },
  // ── 11 ──
  {
    key: 'PalDamageRateDefense',
    type: 'float',
    defaultValue: 1.0,
    description: 'Damage received by Pals multiplier. Lower = Pals take less damage. Range: 0.1 to 5.0.',
    tag: 'Pal defense'
  },
  // ── 12 ──
  {
    key: 'PlayerDamageRateAttack',
    type: 'float',
    defaultValue: 1.0,
    description: 'Damage dealt by players multiplier. Range: 0.1 to 5.0.',
    tag: 'Player attack damage'
  },
  // ── 13 ──
  {
    key: 'PlayerDamageRateDefense',
    type: 'float',
    defaultValue: 1.0,
    description: 'Damage received by players multiplier. Lower = players take less damage. Range: 0.1 to 5.0.',
    tag: 'Player defense'
  },
  // ── 14 ──
  {
    key: 'PlayerStomachDecreaceRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Player hunger depletion rate. Lower = takes longer to get hungry. Range: 0.1 to 5.0.',
    tag: 'Player hunger drain'
  },
  // ── 15 ──
  {
    key: 'PlayerStaminaDecreaceRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Player stamina reduction rate. Lower = stamina lasts longer. Range: 0.1 to 5.0.',
    tag: 'Player stamina drain'
  },
  // ── 16 ──
  {
    key: 'PlayerAutoHPRegeneRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Passive HP recovery rate for players when active. Range: 0.1 to 5.0.',
    tag: 'Player HP regen'
  },
  // ── 17 ──
  {
    key: 'PlayerAutoHpRegeneRateInSleep',
    type: 'float',
    defaultValue: 1.0,
    description: 'HP recovery rate for players while sleeping in bed. Range: 0.1 to 5.0.',
    tag: 'Player HP regen (sleep)'
  },
  // ── 18 ──
  {
    key: 'PalStomachDecreaceRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Pal hunger depletion rate. Lower = takes longer to get hungry. Range: 0.1 to 5.0.',
    tag: 'Pal hunger drain'
  },
  // ── 19 ──
  {
    key: 'PalStaminaDecreaceRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Pal stamina reduction rate. Lower = stamina lasts longer. Range: 0.1 to 5.0.',
    tag: 'Pal stamina drain'
  },
  // ── 20 ──
  {
    key: 'PalAutoHPRegeneRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Pal passive HP recovery rate. Range: 0.1 to 5.0.',
    tag: 'Pal HP regen'
  },
  // ── 21 ──
  {
    key: 'PalAutoHpRegeneRateInSleep',
    type: 'float',
    defaultValue: 1.0,
    description: 'Pal HP recovery rate while sleeping in the Palbox. Range: 0.1 to 5.0.',
    tag: 'Pal HP regen (sleep)'
  },
  // ── 22 ──
  {
    key: 'BuildObjectHpRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Structure health multiplier. Higher = structures have more HP. Range: 0.1 to 3.0.',
    tag: 'Building HP'
  },
  // ── 23 ──
  {
    key: 'BuildObjectDamageRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Damage received by structures multiplier. Lower = structures take less damage. Range: 0.1 to 3.0.',
    tag: 'Building damage taken'
  },
  // ── 24 ──
  {
    key: 'BuildObjectDeteriorationDamageRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Structure deterioration rate. Lower = structures outside base decay slower. Range: 0.0 to 10.0.',
    tag: 'Building decay'
  },
  // ── 25 ──
  {
    key: 'CollectionDropRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Gatherable items drop rate multiplier. Higher = more resources received per harvest. Range: 0.5 to 3.0.',
    tag: 'Gathering drops'
  },
  // ── 26 ──
  {
    key: 'CollectionObjectHpRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Gatherable objects HP multiplier. Lower = resources break faster when mining/lumbering. Range: 0.5 to 3.0.',
    tag: 'Gatherable HP'
  },
  // ── 27 ──
  {
    key: 'CollectionObjectRespawnSpeedRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Gatherable objects respawn interval. Lower = resources respawn faster after mining. Range: 0.5 to 3.0.',
    tag: 'Gatherable respawn'
  },
  // ── 28 ──
  {
    key: 'EnemyDropItemRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Item drop multiplier from defeated enemies. Range: 0.5 to 3.0.',
    tag: 'Enemy drops'
  },
  // ── 29 ──
  {
    key: 'DeathPenalty',
    type: 'enum',
    defaultValue: 'Item',
    options: ['None', 'Item', 'ItemAndEquipment', 'All'],
    description: 'Death penalty type. Range: None (No drops), Item (Drop all items except equipment), ItemAndEquipment (Drop all items), All (Drop all items and team Pals).',
    tag: 'Death penalty'
  },
  // ── 30 ──
  {
    key: 'bEnablePlayerToPlayerDamage',
    type: 'bool',
    defaultValue: false,
    description: 'Enable player-to-player damage (PvP).',
    tag: 'PvP damage'
  },
  // ── 31 ──
  {
    key: 'bEnableFriendlyFire',
    type: 'bool',
    defaultValue: false,
    description: 'Enable friendly fire between guild/team members.',
    tag: 'Friendly fire'
  },
  // ── 32 ──
  {
    key: 'bEnableInvaderEnemy',
    type: 'bool',
    defaultValue: true,
    description: 'Enable base raid events (Syndicate or wild Pal attacks).',
    tag: 'Base invasions'
  },
  // ── 33 ──
  {
    key: 'bActiveUNKO',
    type: 'bool',
    defaultValue: false,
    description: 'Enable poop (UNKO) generation and accumulation mechanics.',
    tag: 'UNKO system'
  },
  // ── 34 ──
  {
    key: 'bEnableAimAssistPad',
    type: 'bool',
    defaultValue: true,
    description: 'Enable aim assist for gamepad/controller users.',
    tag: 'Aim assist (pad)'
  },
  // ── 35 ──
  {
    key: 'bEnableAimAssistKeyboard',
    type: 'bool',
    defaultValue: false,
    description: 'Enable aim assist for keyboard/mouse users.',
    tag: 'Aim assist (KB/M)'
  },
  // ── 36 ──
  {
    key: 'DropItemMaxNum',
    type: 'int',
    defaultValue: 3000,
    description: 'Maximum number of dropped items allowed on the ground at once server-wide. Range: 0 to 5000.',
    tag: 'Max dropped items'
  },
  // ── 37 ──
  {
    key: 'PhysicsActiveDropItemMaxNum',
    type: 'int',
    defaultValue: -1,
    description: 'Maximum number of dropped items that can use physics behavior. -1 = unlimited.',
    tag: 'Physics drop items'
  },
  // ── 38 ──
  {
    key: 'DropItemMaxNum_UNKO',
    type: 'int',
    defaultValue: 100,
    description: 'Maximum number of poop (UNKO) items allowed on the ground at once. Default: 100.',
    tag: 'Max UNKO drops'
  },
  // ── 39 ──
  {
    key: 'BaseCampMaxNum',
    type: 'int',
    defaultValue: 128,
    description: 'Maximum number of bases allowed across the entire server. Default: 128.',
    tag: 'Server base limit'
  },
  // ── 40 ──
  {
    key: 'BaseCampWorkerMaxNum',
    type: 'int',
    defaultValue: 15,
    description: 'Maximum number of Pals working at a single base. Range: 1 to 50.',
    tag: 'Base workers'
  },
  // ── 41 ──
  {
    key: 'DropItemAliveMaxHours',
    type: 'float',
    defaultValue: 1.0,
    description: 'Time in hours for dropped items to remain in the world before despawning.',
    tag: 'Drop item lifetime'
  },
  // ── 42 ──
  {
    key: 'bAutoResetGuildNoOnlinePlayers',
    type: 'bool',
    defaultValue: false,
    description: 'Automatically delete structures and base Pals if guild members remain offline.',
    tag: 'Auto-reset guild'
  },
  // ── 43 ──
  {
    key: 'AutoResetGuildTimeNoOnlinePlayers',
    type: 'float',
    defaultValue: 72.0,
    description: 'Offline duration in hours before automatic guild reset triggers.',
    tag: 'Guild reset time'
  },
  // ── 44 ──
  {
    key: 'GuildPlayerMaxNum',
    type: 'int',
    defaultValue: 20,
    description: 'Maximum number of members per guild. Range: 1 to 100.',
    tag: 'Max guild members'
  },
  // ── 45 ──
  {
    key: 'BaseCampMaxNumInGuild',
    type: 'int',
    defaultValue: 4,
    description: 'Maximum number of bases allowed per guild. Default: 4.',
    tag: 'Bases per guild'
  },
  // ── 46 ──
  {
    key: 'PalEggDefaultHatchingTime',
    type: 'float',
    defaultValue: 1.0,
    description: 'Time in hours to hatch a Massive Egg. Lower = faster incubation. Range: 0.0 to 240.0.',
    tag: 'Egg hatch time'
  },
  // ── 47 ──
  {
    key: 'WorkSpeedRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Work speed multiplier for Pals and players. Higher = faster crafting and building.',
    tag: 'Work speed'
  },
  // ── 48 ──
  {
    key: 'AutoSaveSpan',
    type: 'float',
    defaultValue: 30.0,
    description: 'Interval for auto-saving game progress. Range: 30 seconds to 30 minutes. Default: 30.0 (30 seconds).',
    tag: 'Auto-save interval'
  },
  // ── 49 ──
  {
    key: 'bIsMultiplay',
    type: 'bool',
    defaultValue: false,
    description: 'If enabled, allows other players to join your game. Non-hosting players will need the current Invite Code to join a multiplayer-enabled game.',
    tag: 'Multiplayer'
  },
  // ── 50 ──
  {
    key: 'bIsPvP',
    type: 'bool',
    defaultValue: false,
    description: 'Enable PvP mode, allowing players to engage in combat with each other.',
    tag: 'PvP mode'
  },
  // ── 51 ──
  {
    key: 'bHardcore',
    type: 'bool',
    defaultValue: false,
    description: 'Enable Hardcore mode. Players permanently lose their character and cannot respawn upon death.',
    tag: 'Hardcore mode'
  },
  // ── 52 ──
  {
    key: 'bPalLost',
    type: 'bool',
    defaultValue: false,
    description: 'If enabled, causes Pals to be permanently lost when their health reaches 0.',
    tag: 'Lose Pals on death'
  },
  // ── 53 ──
  {
    key: 'bCharacterRecreateInHardcore',
    type: 'bool',
    defaultValue: false,
    description: 'Allow player to recreate their character in the same world upon dying in Hardcore mode.',
    tag: 'Recreate in hardcore'
  },
  // ── 54 ──
  {
    key: 'bCanPickupOtherGuildDeathPenaltyDrop',
    type: 'bool',
    defaultValue: false,
    description: 'Allow picking up death penalty drops from other guild members.',
    tag: 'Pickup guild drops'
  },
  // ── 55 ──
  {
    key: 'bEnableNonLoginPenalty',
    type: 'bool',
    defaultValue: true,
    description: 'Enable offline inactivity penalties for players who have not logged in.',
    tag: 'Offline penalty'
  },
  // ── 56 ──
  {
    key: 'bEnableFastTravel',
    type: 'bool',
    defaultValue: true,
    description: 'Enable fast travel from Great Eagle Statues.',
    tag: 'Fast travel'
  },
  // ── 57 ──
  {
    key: 'bEnableFastTravelOnlyBaseCamp',
    type: 'bool',
    defaultValue: false,
    description: 'Restrict fast travel to only be possible between base camps.',
    tag: 'Base-only fast travel'
  },
  // ── 58 ──
  {
    key: 'bIsStartLocationSelectByMap',
    type: 'bool',
    defaultValue: false,
    description: 'Allow players to choose their starting spawn location from the map.',
    tag: 'Start location select'
  },
  // ── 59 ──
  {
    key: 'bExistPlayerAfterLogout',
    type: 'bool',
    defaultValue: false,
    description: 'Whether player bodies remain sleeping in the world after logging out.',
    tag: 'Sleep on logout'
  },
  // ── 60 ──
  {
    key: 'bEnableDefenseOtherGuildPlayer',
    type: 'bool',
    defaultValue: false,
    description: 'Allow defending players belonging to other guilds.',
    tag: 'Defend vs guilds'
  },
  // ── 61 ──
  {
    key: 'bInvisibleOtherGuildBaseCampAreaFX',
    type: 'bool',
    defaultValue: false,
    description: 'Hide other guilds\' base camp boundary visual effects.',
    tag: 'Hide guild base FX'
  },
  // ── 62 ──
  {
    key: 'bBuildAreaLimit',
    type: 'bool',
    defaultValue: false,
    description: 'Prevent building near points of interest like fast-travel statues or dungeons.',
    tag: 'Build area limit'
  },
  // ── 63 ──
  {
    key: 'ItemWeightRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Item weight multiplier. Lower = items weigh less. Range: 0.0 to 10.0.',
    tag: 'Item weight'
  },
  // ── 64 ──
  {
    key: 'CoopPlayerMaxNum',
    type: 'int',
    defaultValue: 4,
    description: 'Maximum number of players allowed in a cooperative lobby. Default: 4.',
    tag: 'Co-op player max'
  },
  // ── 65 ──
  {
    key: 'ServerPlayerMaxNum',
    type: 'int',
    defaultValue: 32,
    description: 'Maximum number of players allowed on the dedicated server.',
    tag: 'Server player max'
  },
  // ── 66 ──
  {
    key: 'ServerName',
    type: 'string',
    defaultValue: 'Default Palworld Server',
    description: 'Name of the server displayed in the server browser.',
    tag: 'Server name'
  },
  // ── 67 ──
  {
    key: 'ServerDescription',
    type: 'string',
    defaultValue: '',
    description: 'Description of the server shown in the server browser.',
    tag: 'Server description'
  },
  // ── 68 ──
  {
    key: 'AdminPassword',
    type: 'string',
    defaultValue: '',
    description: 'Password required to obtain administrative privileges via /AdminPassword command.',
    tag: 'Admin password'
  },
  // ── 69 ──
  {
    key: 'ServerPassword',
    type: 'string',
    defaultValue: '',
    description: 'Password required for players to join the server.',
    tag: 'Server password'
  },
  // ── 70 ──
  {
    key: 'bAllowClientMod',
    type: 'bool',
    defaultValue: true,
    description: 'Allow players with client-side mods to join the server.',
    tag: 'Allow client mods'
  },
  // ── 71 ──
  {
    key: 'PublicPort',
    type: 'int',
    defaultValue: 8211,
    description: 'External public port for the server. Default: 8211.',
    tag: 'Public port'
  },
  // ── 72 ──
  {
    key: 'PublicIP',
    type: 'string',
    defaultValue: '',
    description: 'Explicit external public IP address override for the server. Leave empty to auto-detect.',
    tag: 'Public IP'
  },
  // ── 73 ──
  {
    key: 'RCONEnabled',
    type: 'bool',
    defaultValue: false,
    description: 'Enable the RCON protocol for remote server administration.',
    tag: 'Enable RCON'
  },
  // ── 74 ──
  {
    key: 'RCONPort',
    type: 'int',
    defaultValue: 25575,
    description: 'Port used for RCON remote administration when enabled. Default: 25575.',
    tag: 'RCON port'
  },
  // ── 75 ──
  {
    key: 'Region',
    type: 'string',
    defaultValue: '',
    description: 'Region designation shown in the server browser.',
    tag: 'Region'
  },
  // ── 76 ──
  {
    key: 'bUseAuth',
    type: 'bool',
    defaultValue: true,
    description: 'Validate Steam authentication tickets on join. Disable only for LAN/offline tests.',
    tag: 'Require Steam auth'
  },
  // ── 77 ──
  {
    key: 'BanListURL',
    type: 'string',
    defaultValue: 'https://b.palworldgame.com/api/banlist.txt',
    description: 'URL from which the server retrieves the shared ban list file on startup.',
    tag: 'Ban list URL'
  },
  // ── 78 ──
  {
    key: 'RESTAPIEnabled',
    type: 'bool',
    defaultValue: false,
    description: 'Enable the HTTP REST API for web-based server administration.',
    tag: 'Enable REST API'
  },
  // ── 79 ──
  {
    key: 'RESTAPIPort',
    type: 'int',
    defaultValue: 8212,
    description: 'Listening port for the REST admin API. Default: 8212.',
    tag: 'REST API port'
  },
  // ── 80 ──
  {
    key: 'bShowPlayerList',
    type: 'bool',
    defaultValue: false,
    description: 'Enable or disable showing the player list in the ESC menu.',
    tag: 'Show player list'
  },
  // ── 81 ──
  {
    key: 'ChatPostLimitPerMinute',
    type: 'int',
    defaultValue: 30,
    description: 'Maximum number of chat messages allowed per player per minute.',
    tag: 'Chat rate limit'
  },
  // ── 82 ──
  {
    key: 'CrossplayPlatforms',
    type: 'special',
    subtype: 'tuple',
    defaultValue: 'Steam,Xbox,PS5,Mac',
    description: 'Tuple of platforms permitted to connect to the server. Default: (Steam,Xbox,PS5,Mac).',
    tag: 'Crossplay platforms'
  },
  // ── 83 ──
  {
    key: 'bIsUseBackupSaveData',
    type: 'bool',
    defaultValue: true,
    description: 'Enable automatic backing up of save data. Note: Increases disk load.',
    tag: 'Backup saves'
  },
  // ── 84 ──
  {
    key: 'LogFormatType',
    type: 'enum',
    defaultValue: 'Text',
    options: ['Text', 'Json'],
    description: 'Log message format style. Options: Text, Json.',
    tag: 'Log format'
  },
  // ── 85 ──
  {
    key: 'bIsShowJoinLeftMessage',
    type: 'bool',
    defaultValue: true,
    description: 'Display in-game chat messages when a player joins or leaves the server.',
    tag: 'Join/leave messages'
  },
  // ── 86 ──
  {
    key: 'SupplyDropSpan',
    type: 'int',
    defaultValue: 180,
    description: 'Meteorite / supply drop spawn interval in minutes.',
    tag: 'Supply drop interval'
  },
  // ── 87 ──
  {
    key: 'EnablePredatorBossPal',
    type: 'bool',
    defaultValue: true,
    description: 'Determine whether Predator Pals can spawn. Disabling this removes access to Predator Cores.',
    tag: 'Boss Pal spawns'
  },
  // ── 88 ──
  {
    key: 'MaxBuildingLimitNum',
    type: 'int',
    defaultValue: 0,
    description: 'Maximum structures allowed in the world per player. Range: 500 to No Limit (0).',
    tag: 'Building limit'
  },
  // ── 89 ──
  {
    key: 'ServerReplicatePawnCullDistance',
    type: 'float',
    defaultValue: 15000.0,
    description: 'Distance in centimeters for syncing Pals and NPCs to players. Range: 5000.0 to 15000.0.',
    tag: 'Pal sync distance'
  },
  // ── 90 ──
  {
    key: 'bAllowGlobalPalboxExport',
    type: 'bool',
    defaultValue: true,
    description: 'Allow players to save/export their Pals to the Global Palbox.',
    tag: 'Palbox export'
  },
  // ── 91 ──
  {
    key: 'bAllowGlobalPalboxImport',
    type: 'bool',
    defaultValue: false,
    description: 'Allow players to load/import their Pals from the Global Palbox.',
    tag: 'Palbox import'
  },
  // ── 92 ──
  {
    key: 'EquipmentDurabilityDamageRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Equipment durability loss speed multiplier. Range: 0.0 to 5.0.',
    tag: 'Durability loss'
  },
  // ── 93 ──
  {
    key: 'ItemContainerForceMarkDirtyInterval',
    type: 'float',
    defaultValue: 1.0,
    description: 'How often, in seconds, the server forces a re-sync while a container UI is open.',
    tag: 'Container sync'
  },
  // ── 94 ──
  {
    key: 'PlayerDataPalStorageUpdateCheckTickInterval',
    type: 'float',
    defaultValue: 1.0,
    description: 'Internal server tick interval for checking and updating player Pal storage data.',
    tag: 'Pal storage tick'
  },
  // ── 95 ──
  {
    key: 'ItemCorruptionMultiplier',
    type: 'float',
    defaultValue: 1.0,
    description: 'Item corruption/decay speed multiplier. Range: 0.0 to 10.0.',
    tag: 'Item corruption'
  },
  // ── 96 ──
  {
    key: 'MonsterFarmActionSpeedRate',
    type: 'float',
    defaultValue: 1.0,
    description: 'Item production speed multiplier from Pals grazing in the Ranch.',
    tag: 'Ranch speed'
  },
  // ── 97 ──
  {
    key: 'DenyTechnologyList',
    type: 'special',
    subtype: 'techlist',
    defaultValue: '',
    description: 'Disabled technologies. Enter technology IDs separated by commas, e.g. ("PALBOX","RepairBench").',
    tag: 'Denied tech'
  },
  // ── 98 ──
  {
    key: 'GuildRejoinCooldownMinutes',
    type: 'int',
    defaultValue: 0,
    description: 'Cooldown period in minutes before a player can rejoin a guild they left.',
    tag: 'Guild rejoin cooldown'
  },
  // ── 99 ──
  {
    key: 'AutoTransferMasterCheckIntervalSeconds',
    type: 'float',
    defaultValue: 3600.0,
    description: 'Interval in seconds to check for offline guild master inactivity.',
    tag: 'Master transfer check'
  },
  // ── 100 ──
  {
    key: 'AutoTransferMasterThresholdDays',
    type: 'int',
    defaultValue: 14,
    description: 'Number of days the guild master must be offline before ownership is transferred to an active member.',
    tag: 'Master transfer days'
  },
  // ── 101 ──
  {
    key: 'MaxGuildsPerFrame',
    type: 'int',
    defaultValue: 10,
    description: 'Max number of guilds processed per server frame tick for performance optimization.',
    tag: 'Guilds per frame'
  },
  // ── 102 ──
  {
    key: 'BlockRespawnTime',
    type: 'float',
    defaultValue: 5.0,
    description: 'Cooldown period in seconds before a player can respawn after death.',
    tag: 'Respawn cooldown'
  },
  // ── 103 ──
  {
    key: 'RespawnPenaltyDurationThreshold',
    type: 'float',
    defaultValue: 0.0,
    description: 'Duration threshold in seconds to track repeat deaths for applying scaling penalties.',
    tag: 'Respawn penalty threshold'
  },
  // ── 104 ──
  {
    key: 'RespawnPenaltyTimeScale',
    type: 'float',
    defaultValue: 2.0,
    description: 'Multiplier applied to respawn cooldown when repeatedly dying within the threshold.',
    tag: 'Respawn penalty scale'
  },
  // ── 105 ──
  {
    key: 'bDisplayPvPItemNumOnWorldMap_BaseCamp',
    type: 'bool',
    defaultValue: false,
    description: 'Whether to display the number of PvP items stored in base camps on the world map.',
    tag: 'Map PvP items (base)'
  },
  // ── 106 ──
  {
    key: 'bDisplayPvPItemNumOnWorldMap_Player',
    type: 'bool',
    defaultValue: false,
    description: 'Whether to show player locations and their carried PvP items on the world map.',
    tag: 'Map PvP items (player)'
  },
  // ── 107 ──
  {
    key: 'AdditionalDropItemWhenPlayerKillingInPvPMode',
    type: 'string',
    defaultValue: 'PlayerDropItem',
    description: 'Item ID of the additional item dropped when killing a player in PvP mode.',
    tag: 'PvP kill drop item'
  },
  // ── 108 ──
  {
    key: 'AdditionalDropItemNumWhenPlayerKillingInPvPMode',
    type: 'int',
    defaultValue: 1,
    description: 'Quantity of the additional PvP item dropped on kill.',
    tag: 'PvP kill drop count'
  },
  // ── 109 ──
  {
    key: 'bAdditionalDropItemWhenPlayerKillingInPvPMode',
    type: 'bool',
    defaultValue: false,
    description: 'Enable dropping an additional item when a player is killed in PvP mode.',
    tag: 'PvP kill drop enable'
  },
  // ── 110 ──
  {
    key: 'bEnableVoiceChat',
    type: 'bool',
    defaultValue: false,
    description: 'Enable proximity-based in-game voice chat.',
    tag: 'Voice chat'
  },
  // ── 111 ──
  {
    key: 'VoiceChatMaxVolumeDistance',
    type: 'float',
    defaultValue: 3000.0,
    description: 'Distance in centimeters at which proximity voice chat remains at maximum volume.',
    tag: 'Voice max distance'
  },
  // ── 112 ──
  {
    key: 'VoiceChatZeroVolumeDistance',
    type: 'float',
    defaultValue: 15000.0,
    description: 'Distance in centimeters at which proximity voice chat becomes completely silent.',
    tag: 'Voice zero distance'
  },
  // ── 113 ──
  {
    key: 'bAllowEnhanceStat_Health',
    type: 'bool',
    defaultValue: true,
    description: 'Enable players to allocate attribute points to HP.',
    tag: 'Stat: Health'
  },
  // ── 114 ──
  {
    key: 'bAllowEnhanceStat_Attack',
    type: 'bool',
    defaultValue: true,
    description: 'Enable players to allocate attribute points to Attack.',
    tag: 'Stat: Attack'
  },
  // ── 115 ──
  {
    key: 'bAllowEnhanceStat_Stamina',
    type: 'bool',
    defaultValue: true,
    description: 'Enable players to allocate attribute points to Stamina.',
    tag: 'Stat: Stamina'
  },
  // ── 116 ──
  {
    key: 'bAllowEnhanceStat_Weight',
    type: 'bool',
    defaultValue: true,
    description: 'Enable players to allocate attribute points to Carry Weight.',
    tag: 'Stat: Weight'
  },
  // ── 117 ──
  {
    key: 'bAllowEnhanceStat_WorkSpeed',
    type: 'bool',
    defaultValue: true,
    description: 'Enable players to allocate attribute points to Work Speed.',
    tag: 'Stat: Work Speed'
  },
  // ── 118 ──
  {
    key: 'bEnableBuildingPlayerUIdDisplay',
    type: 'bool',
    defaultValue: false,
    description: 'Show the creator\'s Player UID on built structures.',
    tag: 'Show builder ID'
  },
  // ── 119 ──
  {
    key: 'BuildingNameDisplayCacheTTLSeconds',
    type: 'int',
    defaultValue: 60,
    description: 'Cache duration in seconds for displaying building name information.',
    tag: 'Name cache TTL'
  }
];

// ═══════════════════════════════════════════════════
// Preset definitions
// ═══════════════════════════════════════════════════

const PRESETS = {
  default: null, // uses SETTINGS defaultValues
  casual: {
    Difficulty: 'None',
    DayTimeSpeedRate: 1.0,
    NightTimeSpeedRate: 1.0,
    ExpRate: 2.0,
    PalCaptureRate: 2.0,
    PalSpawnNumRate: 1.0,
    PalDamageRateAttack: 1.0,
    PalDamageRateDefense: 0.5,
    PlayerDamageRateAttack: 2.0,
    PlayerDamageRateDefense: 0.5,
    PlayerStomachDecreaceRate: 0.5,
    PlayerStaminaDecreaceRate: 0.5,
    PlayerAutoHPRegeneRate: 2.0,
    PalStomachDecreaceRate: 0.5,
    PalStaminaDecreaceRate: 0.5,
    PalAutoHPRegeneRate: 2.0,
    DeathPenalty: 'None',
    PalEggDefaultHatchingTime: 0.5,
    WorkSpeedRate: 2.0,
    CollectionDropRate: 2.0,
    EnemyDropItemRate: 2.0,
    EquipmentDurabilityDamageRate: 0.5,
    ItemWeightRate: 0.5,
  },
  hardcore: {
    Difficulty: 'None',
    ExpRate: 0.5,
    PalCaptureRate: 0.5,
    PalDamageRateAttack: 1.5,
    PalDamageRateDefense: 1.0,
    PlayerDamageRateAttack: 0.7,
    PlayerDamageRateDefense: 2.0,
    PlayerStomachDecreaceRate: 1.5,
    PlayerStaminaDecreaceRate: 1.5,
    DeathPenalty: 'All',
    bHardcore: true,
    bPalLost: true,
    PalEggDefaultHatchingTime: 2.0,
    WorkSpeedRate: 0.8,
    EquipmentDurabilityDamageRate: 2.0,
    ItemWeightRate: 1.5,
  },
  pvp: {
    Difficulty: 'None',
    bIsPvP: true,
    bEnablePlayerToPlayerDamage: true,
    bEnableFriendlyFire: false,
    bExistPlayerAfterLogout: true,
    bAutoResetGuildNoOnlinePlayers: true,
    AutoResetGuildTimeNoOnlinePlayers: 48.0,
    DeathPenalty: 'ItemAndEquipment',
    bEnableFastTravelOnlyBaseCamp: true,
    bBuildAreaLimit: true,
    bDisplayPvPItemNumOnWorldMap_BaseCamp: true,
    bDisplayPvPItemNumOnWorldMap_Player: true,
    bAdditionalDropItemWhenPlayerKillingInPvPMode: true,
    bCanPickupOtherGuildDeathPenaltyDrop: true,
    BlockRespawnTime: 10.0,
    RespawnPenaltyDurationThreshold: 60.0,
    RespawnPenaltyTimeScale: 3.0,
  }
};

// ═══════════════════════════════════════════════════
// State
// ═══════════════════════════════════════════════════

let currentValues = {};
let currentPreset = 'default';
let importedExtraSettings = [];

// ═══════════════════════════════════════════════════
// Initialization
// ═══════════════════════════════════════════════════

function init() {
  resetToDefaults();
  renderSettings();
  generateOutput();
  bindEvents();
  updatePresetButtons();
}

function resetToDefaults() {
  SETTINGS.forEach(s => {
    currentValues[s.key] = s.defaultValue;
  });
  importedExtraSettings = [];
}

// ═══════════════════════════════════════════════════
// Render settings list
// ═══════════════════════════════════════════════════

function renderSettings() {
  const container = document.getElementById('settings-list');
  container.innerHTML = '';

  SETTINGS.forEach((setting, index) => {
    const item = createSettingItem(setting, index);
    container.appendChild(item);
  });

  updateSettingsCount();
}

function createSettingItem(setting, index) {
  const div = document.createElement('div');
  div.className = 'setting-item';
  div.setAttribute('data-key', setting.key);
  div.setAttribute('data-index', index);

  const isModified = currentValues[setting.key] !== setting.defaultValue;
  if (isModified) div.classList.add('modified');

  const inputHtml = createInputHtml(setting);

  div.innerHTML = `
    <div class="setting-header">
      <span class="setting-name">${setting.key}</span>
      <span class="setting-tag">${setting.tag}</span>
    </div>
    <div class="setting-input-wrapper">
      ${inputHtml}
    </div>
    ${setting.description ? `<div class="setting-description">${setting.description}</div>` : ''}
  `;

  // Bind events after inserting into DOM
  setTimeout(() => bindSettingEvents(div, setting), 0);

  return div;
}

function getNumericRange(setting) {
  const match = setting.description && setting.description.match(/Range:\s*(-?\d+(?:\.\d+)?)\s*(?:to|-)\s*(-?\d+(?:\.\d+)?)/i);
  if (match) {
    return {
      min: Number(match[1]),
      max: Number(match[2])
    };
  }

  const fallbackValue = Number(setting.defaultValue) || 0;
  return {
    min: Math.min(0, fallbackValue),
    max: Math.max(10, fallbackValue * 2 || 10)
  };
}

function clampToRange(value, range) {
  return Math.min(Math.max(value, range.min), range.max);
}

function formatNumberForInput(value, type) {
  const parsed = type === 'int' ? parseInt(value, 10) : parseFloat(value);
  if (Number.isNaN(parsed)) return '0';
  return String(parsed);
}

function formatSliderLimit(value) {
  return Number.isInteger(value) ? String(value) : String(value).replace(/\.0+$/, '');
}

function createInputHtml(setting) {
  const val = currentValues[setting.key];

  switch (setting.type) {
    case 'enum': {
      const optionsHtml = setting.options.map(opt =>
        `<option value="${opt}"${val === opt ? ' selected' : ''}>${opt}</option>`
      ).join('');
      return `<select data-key="${setting.key}" data-type="enum">${optionsHtml}</select>`;
    }

    case 'bool': {
      const isOn = Boolean(val);
      return `
        <div class="boolean-toggle" data-key="${setting.key}" data-type="bool" role="group" aria-label="${escapeHtml(setting.key)}">
          <button type="button" class="toggle-option ${!isOn ? 'is-active' : ''}" data-bool-value="false" aria-pressed="${!isOn}">OFF</button>
          <button type="button" class="toggle-option ${isOn ? 'is-active' : ''}" data-bool-value="true" aria-pressed="${isOn}">ON</button>
        </div>
      `;
    }

    case 'float': {
      const range = getNumericRange(setting);
      const displayVal = formatNumberForInput(val, setting.type);
      const sliderVal = clampToRange(parseFloat(displayVal) || 0, range);
      return `
        <div class="numeric-control" data-key="${setting.key}" data-type="float">
          <div class="slider-wrap">
            <span class="slider-limit">${formatSliderLimit(range.min)}</span>
            <input class="setting-slider" type="range" min="${range.min}" max="${range.max}" step="0.1" value="${sliderVal}" data-control="slider">
            <span class="slider-limit">${formatSliderLimit(range.max)}</span>
          </div>
          <input class="setting-value-input" type="number" step="0.1" data-control="value" value="${displayVal}">
        </div>
      `;
    }

    case 'int': {
      const range = getNumericRange(setting);
      const displayVal = formatNumberForInput(val, setting.type);
      const sliderVal = clampToRange(parseInt(displayVal, 10) || 0, range);
      return `
        <div class="numeric-control" data-key="${setting.key}" data-type="int">
          <div class="slider-wrap">
            <span class="slider-limit">${formatSliderLimit(range.min)}</span>
            <input class="setting-slider" type="range" min="${range.min}" max="${range.max}" step="1" value="${sliderVal}" data-control="slider">
            <span class="slider-limit">${formatSliderLimit(range.max)}</span>
          </div>
          <input class="setting-value-input" type="number" step="1" data-control="value" value="${displayVal}">
        </div>
      `;
    }

    case 'string': {
      return `<input type="text" data-key="${setting.key}" data-type="string" value="${escapeHtml(String(val))}">`;
    }

    case 'special': {
      return `<input type="text" data-key="${setting.key}" data-type="special" data-subtype="${setting.subtype || ''}" value="${escapeHtml(String(val))}">`;
    }

    default:
      return `<input type="text" data-key="${setting.key}" data-type="string" value="${escapeHtml(String(val))}">`;
  }
}

function bindSettingEvents(container, setting) {
  if (setting.type === 'bool') {
    const toggle = container.querySelector('.boolean-toggle');
    if (!toggle) return;

    toggle.querySelectorAll('.toggle-option').forEach(button => {
      button.addEventListener('click', () => {
        const newVal = button.getAttribute('data-bool-value') === 'true';
        currentValues[setting.key] = newVal;

        toggle.querySelectorAll('.toggle-option').forEach(option => {
          const isActive = option.getAttribute('data-bool-value') === String(newVal);
          option.classList.toggle('is-active', isActive);
          option.setAttribute('aria-pressed', String(isActive));
        });

        updateModifiedState(container, setting);
        generateOutput();
        setPresetCustom();
      });
    });
  } else if (setting.type === 'enum') {
    const input = container.querySelector(`select[data-key="${setting.key}"]`);
    if (!input) return;

    input.addEventListener('change', (e) => {
      currentValues[setting.key] = e.target.value;
      updateModifiedState(container, setting);
      generateOutput();
      setPresetCustom();
    });
  } else if (setting.type === 'float' || setting.type === 'int') {
    const range = getNumericRange(setting);
    const numberInput = container.querySelector('.setting-value-input');
    const sliderInput = container.querySelector('.setting-slider');
    if (!numberInput || !sliderInput) return;

    const commitNumericValue = (rawValue, syncTextInput) => {
      const parsed = setting.type === 'int' ? parseInt(rawValue, 10) : parseFloat(rawValue);
      const newVal = Number.isNaN(parsed) ? 0 : parsed;
      currentValues[setting.key] = newVal;

      if (syncTextInput) {
        numberInput.value = formatNumberForInput(newVal, setting.type);
      }

      sliderInput.value = clampToRange(newVal, range);
      updateModifiedState(container, setting);
      generateOutput();
      setPresetCustom();
    };

    numberInput.addEventListener('input', (e) => {
      commitNumericValue(e.target.value, false);
    });

    sliderInput.addEventListener('input', (e) => {
      commitNumericValue(e.target.value, true);
    });
  } else {
    const input = container.querySelector(`[data-key="${setting.key}"]`);
    if (!input) return;

    input.addEventListener('input', (e) => {
      currentValues[setting.key] = e.target.value;
      updateModifiedState(container, setting);
      generateOutput();
      setPresetCustom();
    });
  }
}

function updateModifiedState(container, setting) {
  const isModified = currentValues[setting.key] !== setting.defaultValue;
  container.classList.toggle('modified', isModified);
}

// ═══════════════════════════════════════════════════
// Import existing PalWorldSettings.ini
// ═══════════════════════════════════════════════════

function getOptionSettingsBody(text) {
  const optionIndex = text.indexOf('OptionSettings=');
  if (optionIndex === -1) {
    throw new Error('No OptionSettings=(...) line found.');
  }

  const openIndex = text.indexOf('(', optionIndex);
  if (openIndex === -1) {
    throw new Error('OptionSettings is missing the opening parenthesis.');
  }

  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = openIndex; i < text.length; i++) {
    const char = text[i];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === '\\') {
        escaped = true;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
    } else if (char === '(') {
      depth++;
    } else if (char === ')') {
      depth--;
      if (depth === 0) {
        return text.slice(openIndex + 1, i);
      }
    }
  }

  throw new Error('OptionSettings is missing the closing parenthesis.');
}

function splitSettingsParts(body) {
  const parts = [];
  let current = '';
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = 0; i < body.length; i++) {
    const char = body[i];

    if (inString) {
      current += char;
      if (escaped) {
        escaped = false;
      } else if (char === '\\') {
        escaped = true;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
      current += char;
    } else if (char === '(') {
      depth++;
      current += char;
    } else if (char === ')') {
      depth--;
      current += char;
    } else if (char === ',' && depth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }

  if (current.trim()) parts.push(current.trim());
  return parts;
}

function parseSettingPart(part) {
  const equalsIndex = part.indexOf('=');
  if (equalsIndex === -1) return null;

  return {
    key: part.slice(0, equalsIndex).trim(),
    rawValue: part.slice(equalsIndex + 1).trim(),
    rawPart: part.trim()
  };
}

function unquoteString(rawValue) {
  if (rawValue.length >= 2 && rawValue.startsWith('"') && rawValue.endsWith('"')) {
    return rawValue.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\');
  }
  return rawValue;
}

function coerceImportedValue(setting, rawValue) {
  switch (setting.type) {
    case 'bool':
      return rawValue.toLowerCase() === 'true';

    case 'float': {
      const value = parseFloat(rawValue);
      return Number.isNaN(value) ? setting.defaultValue : value;
    }

    case 'int': {
      const value = parseInt(rawValue, 10);
      return Number.isNaN(value) ? setting.defaultValue : value;
    }

    case 'string':
      return unquoteString(rawValue);

    case 'special':
      if (setting.subtype === 'tuple' && rawValue.startsWith('(') && rawValue.endsWith(')')) {
        return rawValue.slice(1, -1);
      }
      return rawValue;

    case 'enum':
      return rawValue;

    default:
      return rawValue;
  }
}

function setImportStatus(message, type) {
  const status = document.getElementById('import-status');
  if (!status) return;

  status.textContent = message;
  status.classList.toggle('is-success', type === 'success');
  status.classList.toggle('is-error', type === 'error');
}

function importSettingsText(text) {
  const body = getOptionSettingsBody(text);
  const parsedParts = splitSettingsParts(body).map(parseSettingPart).filter(Boolean);
  const settingsByKey = new Map(SETTINGS.map(setting => [setting.key, setting]));
  let importedCount = 0;
  const extras = [];

  resetToDefaults();

  parsedParts.forEach(part => {
    const setting = settingsByKey.get(part.key);
    if (setting) {
      currentValues[setting.key] = coerceImportedValue(setting, part.rawValue);
      importedCount++;
    } else {
      extras.push(part);
    }
  });

  importedExtraSettings = extras;
  currentPreset = 'custom';

  const customButton = document.querySelector('.preset-btn[data-preset="custom"]');
  if (customButton) {
    customButton.style.display = '';
  }

  renderSettings();
  generateOutput();
  updatePresetButtons();

  const extraText = extras.length ? ` Preserved ${extras.length} unknown setting${extras.length === 1 ? '' : 's'} at the end.` : '';
  setImportStatus(`Imported ${importedCount} setting${importedCount === 1 ? '' : 's'}.${extraText}`, 'success');
  showToast('Imported settings');
}

// ═══════════════════════════════════════════════════
// Generate output
// ═══════════════════════════════════════════════════

function generateOutput() {
  const parts = SETTINGS.map(s => {
    const val = currentValues[s.key];

    switch (s.type) {
      case 'string':
        return `${s.key}="${val}"`;

      case 'bool':
        return `${s.key}=${val ? 'True' : 'False'}`;

      case 'float': {
        const num = parseFloat(val);
        return `${s.key}=${(isNaN(num) ? 0 : num).toFixed(6)}`;
      }

      case 'int': {
        const num = parseInt(val);
        return `${s.key}=${isNaN(num) ? 0 : num}`;
      }

      case 'enum':
        return `${s.key}=${val}`;

      case 'special':
        if (s.subtype === 'tuple') {
          return `${s.key}=(${val})`;
        }
        return `${s.key}=${val}`;

      default:
        return `${s.key}=${val}`;
    }
  });

  const extraParts = importedExtraSettings.map(part => part.rawPart);
  const optionSettings = `OptionSettings=(${parts.concat(extraParts).join(',')})`;
  const fullOutput = `[/Script/Pal.PalGameWorldSettings]\n${optionSettings}`;

  // Update preview with syntax highlighting
  const previewEl = document.getElementById('preview-content');
  previewEl.innerHTML = highlightSyntax(fullOutput);

  // Store raw text for copy
  previewEl.setAttribute('data-raw', fullOutput);
}

function highlightSyntax(text) {
  const lines = text.split('\n');
  let result = '';

  // Line 1: section header
  result += `<span class="section-header">${escapeHtml(lines[0])}</span>\n`;

  // Line 2: OptionSettings
  if (lines[1]) {
    let optLine = lines[1];
    // Highlight the key=value pairs
    optLine = optLine.replace(/^(OptionSettings=\()/, '<span class="option-key">OptionSettings</span>=(');

    // Highlight individual settings
    optLine = optLine.replace(/([a-zA-Z_][a-zA-Z0-9_]*)=(\"[^\"]*\")/g,
      '<span class="option-key">$1</span>=<span class="option-string">$2</span>');
    optLine = optLine.replace(/([a-zA-Z_][a-zA-Z0-9_]*)=(True|False)/g,
      '<span class="option-key">$1</span>=<span class="option-bool">$2</span>');
    optLine = optLine.replace(/([a-zA-Z_][a-zA-Z0-9_]*)=(None|Casual|Normal|Hard|Item|ItemAndEquipment|All|Text|Json|Region)(?=[,\)])/g,
      '<span class="option-key">$1</span>=<span class="option-enum">$2</span>');

    result += optLine;
  }

  return result;
}

// ═══════════════════════════════════════════════════
// Presets
// ═══════════════════════════════════════════════════

function applyPreset(name) {
  currentPreset = name;
  resetToDefaults();

  if (name !== 'default' && PRESETS[name]) {
    const overrides = PRESETS[name];
    Object.keys(overrides).forEach(key => {
      if (currentValues.hasOwnProperty(key)) {
        currentValues[key] = overrides[key];
      }
    });
  }

  renderSettings();
  generateOutput();
  updatePresetButtons();
}

function setPresetCustom() {
  currentPreset = 'custom';
  const customButton = document.querySelector('.preset-btn[data-preset="custom"]');
  if (customButton) {
    customButton.style.display = '';
  }
  updatePresetButtons();
}

function updatePresetButtons() {
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-preset') === currentPreset);
  });
}

// ═══════════════════════════════════════════════════
// Search / filter
// ═══════════════════════════════════════════════════

function filterSettings(query) {
  const q = query.toLowerCase().trim();
  const items = document.querySelectorAll('.setting-item');
  let visibleCount = 0;

  items.forEach(item => {
    const key = item.getAttribute('data-key').toLowerCase();
    const index = parseInt(item.getAttribute('data-index'));
    const setting = SETTINGS[index];
    const tag = setting.tag.toLowerCase();
    const desc = setting.description.toLowerCase();

    const match = !q || key.includes(q) || tag.includes(q) || desc.includes(q);
    item.classList.toggle('hidden', !match);
    if (match) visibleCount++;
  });

  // Show/hide no results
  let noResults = document.getElementById('no-results');
  if (visibleCount === 0 && q) {
    if (!noResults) {
      noResults = document.createElement('div');
      noResults.id = 'no-results';
      noResults.className = 'no-results';
      noResults.innerHTML = `<div class="no-results-icon">🔍</div>No settings match "${escapeHtml(q)}"`;
      document.getElementById('settings-list').appendChild(noResults);
    } else {
      noResults.innerHTML = `<div class="no-results-icon">🔍</div>No settings match "${escapeHtml(q)}"`;
      noResults.style.display = '';
    }
  } else if (noResults) {
    noResults.style.display = 'none';
  }

  updateSettingsCount(visibleCount);
}

function updateSettingsCount(visible) {
  const countEl = document.getElementById('settings-count');
  if (countEl) {
    if (visible !== undefined && visible !== SETTINGS.length) {
      countEl.textContent = `${visible} / ${SETTINGS.length} settings`;
    } else {
      countEl.textContent = `${SETTINGS.length} settings`;
    }
  }
}

// ═══════════════════════════════════════════════════
// Copy & Download
// ═══════════════════════════════════════════════════

function copyToClipboard() {
  const raw = document.getElementById('preview-content').getAttribute('data-raw');
  navigator.clipboard.writeText(raw).then(() => {
    showToast('Copied to clipboard!');
  }).catch(() => {
    // Fallback
    const textarea = document.createElement('textarea');
    textarea.value = raw;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast('Copied to clipboard!');
  });
}

function downloadFile() {
  const raw = document.getElementById('preview-content').getAttribute('data-raw');
  const blob = new Blob([raw], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'PalWorldSettings.ini';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Downloaded PalWorldSettings.ini');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2000);
}

// ═══════════════════════════════════════════════════
// Event binding
// ═══════════════════════════════════════════════════

function bindEvents() {
  // Preset buttons
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      applyPreset(btn.getAttribute('data-preset'));
    });
  });

  // Search
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      filterSettings(e.target.value);
    });
  }

  // Copy button
  const copyBtn = document.getElementById('btn-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', copyToClipboard);
  }

  // Download button
  const downloadBtn = document.getElementById('btn-download');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', downloadFile);
  }

  // Reset button
  const resetBtn = document.getElementById('btn-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      applyPreset('default');
      const searchInput = document.getElementById('search-input');
      if (searchInput) {
        searchInput.value = '';
        filterSettings('');
      }
    });
  }

  // Import pasted settings
  const importBtn = document.getElementById('btn-import');
  const importText = document.getElementById('import-text');
  if (importBtn && importText) {
    importBtn.addEventListener('click', () => {
      const text = importText.value.trim();
      if (!text) {
        setImportStatus('Paste your PalWorldSettings.ini text first, or upload a file.', 'error');
        return;
      }

      try {
        importSettingsText(text);
      } catch (error) {
        setImportStatus(error.message || 'Could not import settings.', 'error');
      }
    });
  }

  // Upload settings file
  const fileInput = document.getElementById('settings-file');
  if (fileInput && importText) {
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '');
        importText.value = text;
        try {
          importSettingsText(text);
          setImportStatus(`Imported ${file.name}.`, 'success');
        } catch (error) {
          setImportStatus(error.message || `Could not import ${file.name}.`, 'error');
        }
      };
      reader.onerror = () => {
        setImportStatus(`Could not read ${file.name}.`, 'error');
      };
      reader.readAsText(file);
      fileInput.value = '';
    });
  }

  // Clear import text/status
  const clearImportBtn = document.getElementById('btn-clear-import');
  if (clearImportBtn && importText) {
    clearImportBtn.addEventListener('click', () => {
      importText.value = '';
      setImportStatus('', '');
    });
  }
}

// ═══════════════════════════════════════════════════
// Utility
// ═══════════════════════════════════════════════════

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ═══════════════════════════════════════════════════
// Boot
// ═══════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', init);
