/* GTA VI Guide — GTA 6 cheat list (story mode, PS5 / Xbox Series X|S)
 * Direction inputs from Gamersky's full 61-cheat guide (2026-11-23),
 * cross-checked 2026-12-04 against PowerPyx, Insider Gaming, Beebom
 * and The Nerd Stash (17 inputs match exactly).
 *
 * src: 'multi' = input confirmed by 2+ independent guides
 *      'gs'     = input published by Gamersky only
 *
 * dirs: U=Up D=Down L=Left R=Right on the D-Pad (not the stick, not a
 * phone number).
 */
const CHEAT_CATS = [
  { id: 'player',   label: 'Player',       color: 'pink',   note: 'Cash, armor, focus and wanted level.' },
  { id: 'combat',   label: 'Combat',       color: 'orange', note: 'Ammo, explosives and combat effects.' },
  { id: 'vehicle',  label: 'Vehicle Spawn',color: 'cyan',   note: 'Call a vehicle straight to your side.' },
  { id: 'weather',  label: 'Weather & Time',color: 'purple',note: 'Change the clock or the Leonida forecast.' },
  { id: 'filter',   label: 'Screen Filters',color: 'green', note: 'Filters that change how the world looks.' }
];

const CHEATS = [
  /* ---------------- PLAYER (10) ---------------- */
  { id:'money', cat:'player', name:'$250,000 Cash', effect:'Instantly adds $250,000 to your cash.', unlock:'Finish the main story.', dirs:'URDLULDR', status:'ok', src:'multi' },
  { id:'drunk', cat:'player', name:'Drunk', effect:'Makes Jason and Lucia drunk.', unlock:'Spend $2,500 on alcohol.', dirs:'ULRUULRULR', status:'ok', src:'gs' },
  { id:'heat', cat:'player', name:'Raise Heat Level', effect:'Raises the heat level across the map.', unlock:'Escape a 3-star wanted level 25 times.', dirs:'LDRDUDU', status:'ok', src:'multi' },
  { id:'wanted', cat:'player', name:'Raise Wanted Level', effect:'Increases your wanted level.', unlock:'Escape a 3-star wanted level 50 times.', dirs:'LDRDURU', status:'ok', src:'multi', note:'Input published by Gamersky; some Western guides still mark it unconfirmed.' },
  { id:'focus', cat:'player', name:'Unlimited Focus', effect:'Your focus meter never runs out.', unlock:'Land 100 headshots.', dirs:'DUUDUDUDUR', status:'ok', src:'multi', note:'Some guides instead list this as unlocked simply by finishing the story.' },
  { id:'nofall', cat:'player', name:'No Fall Damage', effect:'Immune to damage from falling.', unlock:'Survive a freefall from 40 ft (12 m), 20 times.', dirs:'DUUUUUUUD', status:'ok', src:'gs' },
  { id:'parachute', cat:'player', name:'Parachute', effect:'Adds a parachute to your loadout.', unlock:'Complete 50 skydives or BASE jumps from 300 ft (91 m) or higher.', dirs:'RULURULUR', status:'ok', src:'gs' },
  { id:'armor', cat:'player', name:'Body Armor', effect:'Adds body armor to your loadout.', unlock:'Complete 100 workouts.', dirs:'DULUUUUUDD', status:'ok', src:'multi' },
  { id:'repair', cat:'player', name:'Repair Vehicle', effect:'Fully repairs your current vehicle.', unlock:'Finish 1st in 10 races at Gellhorn Raceway, Thrillbilly Mud Club and Boone Speedway.', dirs:'RDDRDRRD', status:'ok', src:'gs' },
  { id:'nitrous', cat:'player', name:'Unlimited Nitrous', effect:'Nitrous and fuel never run out.', unlock:'Complete 50 stunt jumps.', dirs:'RDDRDRRL', status:'ok', src:'gs' },

  /* ---------------- COMBAT (11) ---------------- */
  { id:'maxammo', cat:'combat', name:'Max Ammo', effect:'Refills all your weapons to maximum ammo.', unlock:'Win 25 bronze medals or better at shooting ranges.', dirs:'DURDLLUUDL', status:'ok', src:'multi' },
  { id:'infammo', cat:'combat', name:'Infinite Ammo', effect:'Your ammunition never runs out.', unlock:'Win 25 silver medals or better at shooting ranges.', dirs:'DURDLLUDDD', status:'ok', src:'multi' },
  { id:'noreload', cat:'combat', name:'No Reload', effect:'Never need to reload.', unlock:'Win 25 gold medals at shooting ranges.', dirs:'DURDLLUDDU', status:'ok', src:'multi' },
  { id:'all explosive', cat:'combat', name:'All Explosive Weapons', effect:'Adds every explosive weapon with full ammo.', unlock:'Throw 100 grenades.', dirs:'RULURULUL', status:'ok', src:'gs' },
  { id:'incendiary', cat:'combat', name:'Incendiary Ammo', effect:'All ammunition sets targets on fire.', unlock:'Burn 100 enemies with fire damage.', dirs:'DURDLDURDD', status:'ok', src:'gs' },
  { id:'explbottles', cat:'combat', name:'Exploding Bottles', effect:'Bottles explode when damaged.', unlock:'Throw 100 Molotov cocktails.', dirs:'DULLRDDUL', status:'ok', src:'gs' },
  { id:'explshotgun', cat:'combat', name:'Explosive Shotgun', effect:'Adds a Mason & Keen Shortstraw firing explosive shells.', unlock:'Hit 100 enemies with explosive damage.', dirs:'DURDLDURDL', status:'ok', src:'gs' },
  { id:'hat', cat:'combat', name:'Hauners H-AT', effect:'Adds a rocket launcher to your loadout.', unlock:'Destroy 100 vehicles.', dirs:'RULURULUU', status:'ok', src:'gs' },
  { id:'attack', cat:'combat', name:'Attack Force', effect:'Bullets and melee hits send targets flying.', unlock:'Kill or knock out 100 enemies with melee attacks.', dirs:'DULLRDDUD', status:'ok', src:'multi', note:'Some guides instead list this as unlocked by finishing the story.' },
  { id:'explballs', cat:'combat', name:'Exploding Balls', effect:'Sports balls explode on impact.', unlock:'Hit 20 enemies with explosive damage.', dirs:'DULLRDDUR', status:'ok', src:'multi' },
  { id:'vehicleforce', cat:'combat', name:'Vehicle Force', effect:'Vehicle collisions launch people into the air.', unlock:'Kill 25 enemies with a vehicle (running over civilians counts).', dirs:'DULLRDLUD', status:'ok', src:'multi' },

  /* ---------------- VEHICLE SPAWN (21) ---------------- */
  { id:'ambulance', cat:'vehicle', name:'Interstate Ambulance', effect:'Spawns an Interstate Ambulance.', unlock:'Discover it in the Progress menu.', dirs:'LURDLRRR', status:'ok', src:'gs' },
  { id:'bulldozer', cat:'vehicle', name:'HVY Bulldozer', effect:'Spawns an HVY Bulldozer.', unlock:'Discover it in the Progress menu.', dirs:'LURDLRRD', status:'ok', src:'multi' },
  { id:'pumper', cat:'vehicle', name:'MTL Pumper', effect:'Spawns an MTL Pumper fire truck.', unlock:'Discover it in the Progress menu.', dirs:'LURDLRRU', status:'ok', src:'multi' },
  { id:'flamingo', cat:'vehicle', name:'Inflatable Flamingo', effect:'Spawns an inflatable flamingo pool float.', unlock:'Destroy 50 cocaine flamingos.', dirs:'LURDLDUD', status:'ok', src:'gs' },
  { id:'airboat', cat:'vehicle', name:'Airboat 09', effect:'Spawns an Airboat 09.', unlock:'Complete 5 Survival Challenges.', dirs:'LURDLDUR', status:'ok', src:'gs' },
  { id:'rhino', cat:'vehicle', name:'Hauners Rhino Tank', effect:'Spawns a Rhino tank.', unlock:'Complete all Survival Challenges.', dirs:'LURDLRLU', status:'ok', src:'gs' },
  { id:'speeder', cat:'vehicle', name:'Speeder 700 GT', effect:'Spawns a Speeder 700 GT boat.', unlock:'Complete 5 Combat Challenges.', dirs:'LURDLDUU', status:'ok', src:'gs' },
  { id:'banshee', cat:'vehicle', name:'Bravado Banshee', effect:'Spawns a Bravado Banshee.', unlock:'Complete all Combat Challenges.', dirs:'LURDLRUL', status:'ok', src:'gs' },
  { id:'taxi', cat:'vehicle', name:'Vapid Stanier G2 Taxi', effect:'Spawns a Stanier G2 taxi.', unlock:'Complete 5 Sports Challenges.', dirs:'LURDLRRL', status:'ok', src:'gs' },
  { id:'golfer', cat:'vehicle', name:'Brimstone Golfer', effect:'Spawns a Brimstone Golfer buggy.', unlock:'Complete all Sports Challenges.', dirs:'LURDLRUD', status:'ok', src:'gs' },
  { id:'bmx', cat:'vehicle', name:'Tuff BMX', effect:'Spawns a Tuff BMX bicycle.', unlock:'Complete 5 Fitness Challenges.', dirs:'LURDLLUR', status:'ok', src:'gs' },
  { id:'dominator', cat:'vehicle', name:"'65 Vapid Dominator", effect:"Spawns a '65 Vapid Dominator.", unlock:'Complete all Fitness Challenges.', dirs:'LURDLRLR', status:'ok', src:'gs' },
  { id:'boomazoom', cat:'vehicle', name:'Maibatsu Boomazoom', effect:'Spawns a Maibatsu Boomazoom.', unlock:'Complete 5 Shopping Challenges.', dirs:'LURDLLUL', status:'ok', src:'multi' },
  { id:'thrax', cat:'vehicle', name:'Truffade Thrax', effect:'Spawns a Truffade Thrax supercar.', unlock:'Complete all Shopping Challenges.', dirs:'LURDLRUU', status:'ok', src:'gs' },
  { id:'seasparrow', cat:'vehicle', name:'Nagasaki Sea Sparrow', effect:'Spawns a Sea Sparrow helicopter.', unlock:'Complete 5 Exploration Challenges.', dirs:'LURDLUUR', status:'ok', src:'gs' },
  { id:'carbonrs', cat:'vehicle', name:'Nagasaki Carbon RS', effect:'Spawns a Carbon RS sports bike.', unlock:'Complete all Exploration Challenges.', dirs:'LURDLLUU', status:'ok', src:'gs' },
  { id:'mallard', cat:'vehicle', name:'Lapwing Mallard', effect:'Spawns a Lapwing Mallard stunt plane.', unlock:'Complete 5 Vehicle Challenges.', dirs:'LURDLUUU', status:'ok', src:'gs' },
  { id:'emerus', cat:'vehicle', name:'Progen Emerus', effect:'Spawns a Progen Emerus supercar.', unlock:'Complete all Vehicle Challenges.', dirs:'LURDLRUR', status:'ok', src:'gs' },
  { id:'sanchez', cat:'vehicle', name:'Maibatsu Sanchez', effect:'Spawns a Maibatsu Sanchez dirt bike.', unlock:'Complete 5 Criminal Challenges.', dirs:'LURDLLRU', status:'ok', src:'gs' },
  { id:'bobber', cat:'vehicle', name:'Western Zombie Bobber', effect:'Spawns a Zombie Bobber motorcycle.', unlock:'Complete all Criminal Challenges.', dirs:'LURDLLUD', status:'ok', src:'gs' },
  { id:'lazer', cat:'vehicle', name:'Hauners P-996 LAZER', effect:'Spawns a P-996 LAZER jet fighter.', unlock:'Complete all Challenges.', dirs:'LURDLUUD', status:'ok', src:'gs' },

  /* ---------------- WEATHER & TIME (3) ---------------- */
  { id:'cycleweather', cat:'weather', name:'Cycle Weather', effect:'Cycles through Leonida weather types.', unlock:'Finish the main story.', dirs:'DRUDRUR', status:'ok', src:'multi' },
  { id:'timeforward', cat:'weather', name:'Move Time Forward', effect:'Advances the time of day.', unlock:'Find 10 collectible watches.', dirs:'DRUDRUU', status:'ok', src:'gs' },
  { id:'timepause', cat:'weather', name:'Pause Time of Day', effect:'Freezes the clock.', unlock:'Find 20 collectible watches.', dirs:'DRUDRUL', status:'ok', src:'gs' },

  /* ---------------- SCREEN FILTERS (16) ---------------- */
  { id:'goldenhour', cat:'filter', name:'Golden Hour', effect:'Golden tint and a widescreen aspect ratio.', unlock:'Spend 4 hours holding hands.', dirs:'DDURRULLUU', status:'ok', src:'gs' },
  { id:'dollhouse', cat:'filter', name:'Dollhouse', effect:'Vivid colors and a narrow aspect ratio.', unlock:'Spend 8 hours with your partner.', dirs:'DDURRULLDR', status:'ok', src:'multi' },
  { id:'pinhole', cat:'filter', name:'Pinhole', effect:'Pinhole camera effect.', unlock:'Clear 25 Gang Operations with your partner.', dirs:'DDURRULLUD', status:'ok', src:'gs' },
  { id:'fadedglory', cat:'filter', name:'Faded Glory', effect:'Color CRT TV look.', unlock:'Rob 50 stores with your partner.', dirs:'DDURRULLLR', status:'ok', src:'multi' },
  { id:'videotape', cat:'filter', name:'Videotape', effect:'VHS recording look.', unlock:'Complete 50 activities with your partner.', dirs:'DDURRULLRD', status:'ok', src:'gs' },
  { id:'powdered', cat:'filter', name:'Powdered Sugar', effect:'White world with sparkling highlights.', unlock:'Scan all space debris with WAiNK.', dirs:'DDURRULLUR', status:'ok', src:'gs' },
  { id:'neon', cat:'filter', name:'Neon Jungle', effect:'Adds neon highlights to the world.', unlock:'Discover all 16 Girlypop vehicles.', dirs:'DDURRULLUL', status:'ok', src:'gs' },
  { id:'yesterday', cat:'filter', name:'Yesteryear', effect:'Black-and-white CRT TV look.', unlock:'Discover the Ridgway.', dirs:'DDURRULLRU', status:'ok', src:'gs' },
  { id:'cataclysm', cat:'filter', name:'Cataclysm', effect:'Fills the world with murky smoke.', unlock:"Discover Martha's Vamos in the Progress menu.", dirs:'DDURRULLRR', status:'ok', src:'multi' },
  { id:'darkmirror', cat:'filter', name:'Dark Mirror', effect:'Turns the world black and flips it upside down.', unlock:'Earn $500,000 by selling vehicles.', dirs:'DDURRULLRL', status:'ok', src:'gs' },
  { id:'migraine', cat:'filter', name:'Migraine', effect:'Blurred, distorted picture.', unlock:'Survive 6 minutes at a 6-star wanted level.', dirs:'DDURRULLDU', status:'ok', src:'gs' },
  { id:'bubblegum', cat:'filter', name:'Bubblegum', effect:'Purple and yellow world with sparkling highlights.', unlock:'Find all 24 Vice City Flamingos collectible cards.', dirs:'DDURRULLDD', status:'ok', src:'gs' },
  { id:'fastforward', cat:'filter', name:'Fast Forward', effect:'Motion blur and faster-moving clouds.', unlock:'Complete 50 meditations.', dirs:'DDURRULLDL', status:'ok', src:'gs' },
  { id:'fisheye', cat:'filter', name:'Fisheye', effect:'Fisheye lens effect.', unlock:'Catch 100 fish.', dirs:'DDURRULLLU', status:'ok', src:'gs' },
  { id:'hellscape', cat:'filter', name:'Hellscape', effect:'Red and orange world with heat haze.', unlock:'Steal 100 police vehicles.', dirs:'DDURRULLLL', status:'ok', src:'gs' },
  { id:'pixel', cat:'filter', name:'Pixel Art', effect:'Pixelated screen.', unlock:'Earn $250,000 by selling collectibles.', dirs:'DDURRULLLD', status:'ok', src:'gs' },
];
