/* GAME DATA STRUCTURE */
/* 
Syntax to add games:

Adventure: [
   {name:"Game Name", image:"Image Link"},
]

Replace with real game names and image links.
*/
// Movie Style Intro Animation

// One-by-one letter intro animation

window.addEventListener("load", () => {

    const logoContainer = document.getElementById("logoText");
    logoContainer.innerHTML = '<span id="word1" class="gta-main"></span><span id="word2" class="gta-vice"></span>';
    
    const word1Text = "GAMES"; // GTA block letters
    const word2Text = "Hub";   // Vice City neon script
    
    let w1Index = 0;
    let w2Index = 0;

    function typeWord1() {
        if (w1Index < word1Text.length) {
            document.getElementById("word1").textContent += word1Text[w1Index];
            w1Index++;
            setTimeout(typeWord1, 150);
        } else {
            setTimeout(typeWord2, 300); // slight pause before Vice City appears
        }
    }
    
    function typeWord2() {
        if (w2Index < word2Text.length) {
            document.getElementById("word2").textContent += word2Text[w2Index];
            w2Index++;
            setTimeout(typeWord2, 120);
        }
    }

    typeWord1();

});
// Show notice when page loads
window.addEventListener("load", function() {
    document.getElementById("infoNotice").style.display = "block";
});

// Close notice smoothly
function closeNotice() {
    const notice = document.getElementById("infoNotice");
    notice.style.opacity = "0";
    notice.style.transform = "translateY(-20px)";
    setTimeout(() => {
        notice.style.display = "none";
    }, 300);
}



const gamesData = {

    Adventure: [
        {name:"Elden Ring series", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK13yb_WSTPGiLlB00NFmaa7lpWpoU4Pup_Q&s"},
        {name:"Uncharted Series", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP4rU9ORHaALWDbK0umylv_2kNMLFZN6-J4A&s"},
        {name:"God of war series", image:"https://wallpapers.com/images/hd/godof-war-snowy-portrait-tl5vpgc6se50j670.jpg"},
        {name:"Sekiro", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFoVpoOrnjmNLujbDMmOnFoSiiAjAnuIQZqg&s"},
        {name:"Dark Souls series", image:"https://images.steamusercontent.com/ugc/1624067862864258448/8EC60D3FE06A487B46979FC08F10D6AC4A13A3AE/?imw=637&imh=358&ima=fit&impolicy=Letterbox&imcolor=%23000000&letterbox=true"},
        {name:"Resident Evil series", image:"https://wallpapercave.com/wp/wp12116710.jpg"},
        {name:"Hollow Knight", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXIC5xWxFsFJaR7GQ1Ceu3vJ-nIm54-jOx-A&s"},
        {name:"Assassin's creed", image:"https://i.pinimg.com/736x/64/fe/e1/64fee169404b8c86addb0d7fe011b3dd.jpg"},
        {name:"ghost of tsushima", image:"https://c4.wallpaperflare.com/wallpaper/117/754/380/ghost-of-tsushima-katana-weapon-monochrome-hd-wallpaper-preview.jpg"},
        {name:"Hogward's Legacy", image:"https://contentful.harrypotter.com/usf1vwtuqyxm/6QaFhrwqv2RhO8xfXaB09/4cc283bbb708db887a21141b2bce50d1/hog-leg-DELUXE_Key_Art_WIDE.jpg?w=1200&fit=fill&f=top"}
    ],

    Horror: [
        {name:"Outlast Series", image:"https://images7.alphacoders.com/703/thumb-1920-703817.jpg"},
        {name:"Resident Evil Village", image:"https://wallpapercave.com/wp/wp12116710.jpg"},
        {name:"Amnesia: The Bunker", image:"https://cdn.akamai.steamstatic.com/steam/apps/1944430/capsule_616x353.jpg"},
        {name:"Home Sweet Home", image:"https://wallpapers.com/images/hd/scary-red-painted-home-sweet-home-2o9ksu8yba5lmj85.jpg"},
        {name:"Silent Hill 2", image:"https://cdn.akamai.steamstatic.com/steam/apps/2124490/capsule_616x353.jpg"},
        {name:"Phasmophobia", image:"https://cdn.akamai.steamstatic.com/steam/apps/739630/capsule_616x353.jpg"},
        {name:"Dead Space", image:"https://cdn.akamai.steamstatic.com/steam/apps/1693980/capsule_616x353.jpg"},
        {name:"Alien Isolation", image:"https://cdn.akamai.steamstatic.com/steam/apps/214490/capsule_616x353.jpg"},
        {name:"Five Nights at Freddy's", image:"https://cdn.akamai.steamstatic.com/steam/apps/319510/capsule_616x353.jpg"},
        {name:"Visage", image:"https://cdn.akamai.steamstatic.com/steam/apps/594330/capsule_616x353.jpg"}
    ],

    Multiplayer: [
        {name:"GTA V Online", image:"https://cdn.akamai.steamstatic.com/steam/apps/271590/capsule_616x353.jpg"},
        {name:"Valorant", image:"https://4kwallpapers.com/images/wallpapers/omen-valorant-pc-games-2021-3840x2160-5544.jpg"},
        {name:"Minecraft", image:"https://cdn.akamai.steamstatic.com/steam/apps/1672970/capsule_616x353.jpg"},
        {name:"Among Us", image:"https://cdn.akamai.steamstatic.com/steam/apps/945360/capsule_616x353.jpg"},
        {name:"Apex Legends", image:"https://cdn.akamai.steamstatic.com/steam/apps/1172470/capsule_616x353.jpg"},
        {name:"Call of Duty Warzone", image:"https://cdn.akamai.steamstatic.com/steam/apps/1962663/capsule_616x353.jpg"},
        {name:"Fortnite", image:"https://4kwallpapers.com/images/walls/thumbs_2t/2642.jpg"},
        {name:"Rocket League", image:"https://cdn.akamai.steamstatic.com/steam/apps/252950/capsule_616x353.jpg"},
        {name:"Sea of Thieves", image:"https://cdn.akamai.steamstatic.com/steam/apps/1172620/capsule_616x353.jpg"},
        {name:"It Takes Two", image:"https://cdn.akamai.steamstatic.com/steam/apps/1426210/capsule_616x353.jpg"}
    ],

    Simulation: [
        {name:"The Sims 4", image:"https://cdn.akamai.steamstatic.com/steam/apps/1222670/capsule_616x353.jpg"},
        {name:"Cities Skylines", image:"https://cdn.akamai.steamstatic.com/steam/apps/255710/capsule_616x353.jpg"},
        {name:"Microsoft Flight Simulator", image:"https://cdn.akamai.steamstatic.com/steam/apps/1250410/capsule_616x353.jpg"},
        {name:"Stardew Valley", image:"https://cdn.akamai.steamstatic.com/steam/apps/413150/capsule_616x353.jpg"},
        {name:"Planet Zoo", image:"https://cdn.akamai.steamstatic.com/steam/apps/703080/capsule_616x353.jpg"},
        {name:"Euro Truck Simulator 2", image:"https://cdn.akamai.steamstatic.com/steam/apps/227300/capsule_616x353.jpg"},
        {name:"Two Point Hospital", image:"https://cdn.akamai.steamstatic.com/steam/apps/535930/capsule_616x353.jpg"},
        {name:"Farming Simulator 22", image:"https://cdn.akamai.steamstatic.com/steam/apps/1248130/capsule_616x353.jpg"},
        {name:"House Flipper", image:"https://cdn.akamai.steamstatic.com/steam/apps/613100/capsule_616x353.jpg"},
        {name:"Kerbal Space Program", image:"https://cdn.akamai.steamstatic.com/steam/apps/220200/capsule_616x353.jpg"}
    ],

    OpenWorld: [
        {name:"Red Dead Redemption 2", image:"https://cdn.akamai.steamstatic.com/steam/apps/1174180/capsule_616x353.jpg"},
        {name:"The Witcher 3", image:"https://cdn.akamai.steamstatic.com/steam/apps/292030/capsule_616x353.jpg"},
        {name:"Cyberpunk 2077", image:"https://cdn.akamai.steamstatic.com/steam/apps/1091500/capsule_616x353.jpg"},
        {name:"GTA V", image:"https://cdn.akamai.steamstatic.com/steam/apps/271590/capsule_616x353.jpg"},
        {name:"Ghost of Tsushima", image:"https://c4.wallpaperflare.com/wallpaper/117/754/380/ghost-of-tsushima-katana-weapon-monochrome-hd-wallpaper-preview.jpg"},
        {name:"Breath of the Wild", image:"https://cdn.akamai.steamstatic.com/steam/apps/2131630/capsule_616x353.jpg"},
        {name:"Far Cry 6", image:"https://cdn.akamai.steamstatic.com/steam/apps/1448420/capsule_616x353.jpg"},
        {name:"Horizon Zero Dawn", image:"https://cdn.akamai.steamstatic.com/steam/apps/1151640/capsule_616x353.jpg"},
        {name:"Assassin's Creed Odyssey", image:"https://cdn.akamai.steamstatic.com/steam/apps/812140/capsule_616x353.jpg"}
    ],

    Shooting: [
        {name:"Counter-Strike 2", image:"https://cdn.akamai.steamstatic.com/steam/apps/730/capsule_616x353.jpg"},
        {name:"Valorant", image:"https://4kwallpapers.com/images/wallpapers/omen-valorant-pc-games-2021-3840x2160-5544.jpg"},
        {name:"Call of Duty MW3", image:"https://cdn.akamai.steamstatic.com/steam/apps/2519060/capsule_616x353.jpg"},
        {name:"Battlefield 2042", image:"https://cdn.akamai.steamstatic.com/steam/apps/1517290/capsule_616x353.jpg"},
        {name:"Doom Eternal", image:"https://cdn.akamai.steamstatic.com/steam/apps/782330/capsule_616x353.jpg"},
        {name:"Halo Infinite", image:"https://cdn.akamai.steamstatic.com/steam/apps/1240440/capsule_616x353.jpg"},
        {name:"Borderlands 3", image:"https://cdn.akamai.steamstatic.com/steam/apps/397540/capsule_616x353.jpg"},
        {name:"Apex Legends", image:"https://cdn.akamai.steamstatic.com/steam/apps/1172470/capsule_616x353.jpg"},
        {name:"Rainbow Six Siege", image:"https://cdn.akamai.steamstatic.com/steam/apps/359550/capsule_616x353.jpg"},
        {name:"Titanfall 2", image:"https://cdn.akamai.steamstatic.com/steam/apps/1237970/capsule_616x353.jpg"}
    ]
};
// Show modal when page loads
window.onload = function() {
    document.getElementById("infoModal").style.display = "flex";
};

// Close modal function
function closeModal() {
    document.getElementById("infoModal").style.display = "none";
}


/* GAME ATMOSPHERE DATA */
const gameAtmosphere = {

    // ADVENTURE
    "Elden Ring series":     { bg: "linear-gradient(135deg,#1a0a00,#3d1f00,#0d0d0d)", glow: "rgba(255,120,0,0.6)",   border: "rgba(255,120,0,0.5)" },
    "Uncharted Series":       { bg: "linear-gradient(135deg,#001a0d,#003322,#001a33)", glow: "rgba(0,200,100,0.5)",   border: "rgba(0,200,100,0.4)" },
    "God of war series":      { bg: "linear-gradient(135deg,#1a0000,#3d0000,#0d0000)", glow: "rgba(220,30,30,0.7)",   border: "rgba(220,30,30,0.5)" },
    "Sekiro":                 { bg: "linear-gradient(135deg,#0d0d0d,#1a0000,#2d1a00)", glow: "rgba(180,0,0,0.6)",    border: "rgba(180,0,0,0.5)" },
    "Dark Souls series":      { bg: "linear-gradient(135deg,#050505,#0d0d0d,#1a1000)", glow: "rgba(100,60,0,0.6)",   border: "rgba(100,60,0,0.5)" },
    "Resident Evil series":   { bg: "linear-gradient(135deg,#000d00,#001a00,#0d0d0d)", glow: "rgba(0,180,0,0.5)",    border: "rgba(0,180,0,0.4)" },
    "Hollow Knight":          { bg: "linear-gradient(135deg,#05000d,#0d0020,#000d1a)", glow: "rgba(100,0,200,0.6)",  border: "rgba(100,0,200,0.5)" },
    "Assassin's creed":       { bg: "linear-gradient(135deg,#000d1a,#001a33,#0d0d0d)", glow: "rgba(0,100,220,0.5)",  border: "rgba(0,100,220,0.4)" },
    "ghost of tsushima":      { bg: "linear-gradient(135deg,#0d0005,#1a0010,#00050d)", glow: "rgba(220,0,100,0.5)",  border: "rgba(220,0,100,0.4)" },
    "Hogward's Legacy":       { bg: "linear-gradient(135deg,#0d0500,#1a0d00,#050010)", glow: "rgba(180,120,0,0.6)",  border: "rgba(180,120,0,0.5)" },

    // HORROR
    "Outlast Series":         { bg: "linear-gradient(135deg,#050000,#1a0000,#0d0500)", glow: "rgba(200,0,0,0.7)",    border: "rgba(200,0,0,0.5)" },
    "Resident Evil Village":  { bg: "linear-gradient(135deg,#000d00,#001a00,#0d0d0d)", glow: "rgba(0,180,0,0.5)",    border: "rgba(0,180,0,0.4)" },
    "Amnesia: The Bunker":    { bg: "linear-gradient(135deg,#050500,#0d0d00,#050000)", glow: "rgba(150,150,0,0.5)",  border: "rgba(150,150,0,0.4)" },
    "Home Sweet Home":        { bg: "linear-gradient(135deg,#0d0000,#1a0000,#050000)", glow: "rgba(255,0,0,0.7)",    border: "rgba(255,0,0,0.5)" },
    "Silent Hill 2":          { bg: "linear-gradient(135deg,#050505,#0d0d0d,#1a1a1a)", glow: "rgba(150,150,150,0.4)",border: "rgba(150,150,150,0.3)" },
    "Phasmophobia":           { bg: "linear-gradient(135deg,#000005,#00000d,#050010)", glow: "rgba(50,50,200,0.6)",  border: "rgba(50,50,200,0.5)" },
    "Dead Space":             { bg: "linear-gradient(135deg,#000005,#00000d,#050000)", glow: "rgba(0,150,255,0.5)",  border: "rgba(0,150,255,0.4)" },
    "Alien Isolation":        { bg: "linear-gradient(135deg,#000500,#000d00,#050000)", glow: "rgba(0,200,50,0.5)",   border: "rgba(0,200,50,0.4)" },
    "Five Nights at Freddy's":{ bg: "linear-gradient(135deg,#050000,#0d0000,#1a0500)", glow: "rgba(200,100,0,0.6)",  border: "rgba(200,100,0,0.5)" },
    "Visage":                 { bg: "linear-gradient(135deg,#050505,#0d0000,#050005)", glow: "rgba(150,0,150,0.5)",  border: "rgba(150,0,150,0.4)" },

    // MULTIPLAYER
    "GTA V Online":           { bg: "linear-gradient(135deg,#000d1a,#001a33,#0d0000)", glow: "rgba(0,150,255,0.6)",  border: "rgba(0,150,255,0.5)" },
    "Valorant":               { bg: "linear-gradient(135deg,#1a0000,#0d0005,#000d1a)", glow: "rgba(255,50,50,0.6)",  border: "rgba(255,50,50,0.5)" },
    "Minecraft":              { bg: "linear-gradient(135deg,#001a00,#003300,#001a0d)", glow: "rgba(0,200,0,0.5)",    border: "rgba(0,200,0,0.4)" },
    "Among Us":               { bg: "linear-gradient(135deg,#00000d,#000020,#0d0005)", glow: "rgba(100,0,255,0.6)",  border: "rgba(100,0,255,0.5)" },
    "Apex Legends":           { bg: "linear-gradient(135deg,#0d0500,#1a0a00,#000d0d)", glow: "rgba(255,100,0,0.6)",  border: "rgba(255,100,0,0.5)" },
    "Call of Duty Warzone":   { bg: "linear-gradient(135deg,#050500,#0d0d00,#050000)", glow: "rgba(180,180,0,0.5)",  border: "rgba(180,180,0,0.4)" },
    "Fortnite":               { bg: "linear-gradient(135deg,#000d1a,#001a2d,#0d001a)", glow: "rgba(0,200,255,0.6)",  border: "rgba(0,200,255,0.5)" },
    "Rocket League":          { bg: "linear-gradient(135deg,#00000d,#000020,#0d0005)", glow: "rgba(0,100,255,0.6)",  border: "rgba(0,100,255,0.5)" },
    "Sea of Thieves":         { bg: "linear-gradient(135deg,#000d1a,#001a33,#00050d)", glow: "rgba(0,150,220,0.6)",  border: "rgba(0,150,220,0.5)" },
    "It Takes Two":           { bg: "linear-gradient(135deg,#0d0005,#1a000d,#000d1a)", glow: "rgba(255,0,150,0.5)",  border: "rgba(255,0,150,0.4)" },

    // SIMULATION
    "The Sims 4":             { bg: "linear-gradient(135deg,#000d1a,#001a2d,#0d001a)", glow: "rgba(0,200,255,0.5)",  border: "rgba(0,200,255,0.4)" },
    "Cities Skylines":        { bg: "linear-gradient(135deg,#000d1a,#001a33,#00050d)", glow: "rgba(0,150,255,0.5)",  border: "rgba(0,150,255,0.4)" },
    "Microsoft Flight Simulator":{ bg:"linear-gradient(135deg,#00050d,#000d1a,#001a33)",glow:"rgba(100,180,255,0.5)",border:"rgba(100,180,255,0.4)" },
    "Stardew Valley":         { bg: "linear-gradient(135deg,#001a00,#002d00,#0d1a00)", glow: "rgba(100,200,0,0.5)",  border: "rgba(100,200,0,0.4)" },
    "Planet Zoo":             { bg: "linear-gradient(135deg,#001a00,#003300,#001a0d)", glow: "rgba(0,200,100,0.5)",  border: "rgba(0,200,100,0.4)" },
    "Euro Truck Simulator 2": { bg: "linear-gradient(135deg,#050500,#0d0d00,#000d00)", glow: "rgba(200,200,0,0.4)",  border: "rgba(200,200,0,0.3)" },
    "Two Point Hospital":     { bg: "linear-gradient(135deg,#000d1a,#001a2d,#0d0005)", glow: "rgba(0,150,255,0.5)",  border: "rgba(0,150,255,0.4)" },
    "Farming Simulator 22":   { bg: "linear-gradient(135deg,#0d1a00,#1a2d00,#0d0d00)", glow: "rgba(150,200,0,0.5)",  border: "rgba(150,200,0,0.4)" },
    "House Flipper":          { bg: "linear-gradient(135deg,#0d0500,#1a0d00,#050000)", glow: "rgba(200,150,0,0.5)",  border: "rgba(200,150,0,0.4)" },
    "Kerbal Space Program":   { bg: "linear-gradient(135deg,#00000d,#000020,#00050d)", glow: "rgba(0,100,255,0.6)",  border: "rgba(0,100,255,0.5)" },

    // OPEN WORLD
    "Red Dead Redemption 2":  { bg: "linear-gradient(135deg,#1a0500,#2d0d00,#0d0500)", glow: "rgba(200,100,0,0.6)",  border: "rgba(200,100,0,0.5)" },
    "The Witcher 3":          { bg: "linear-gradient(135deg,#050d00,#0d1a00,#050005)", glow: "rgba(100,180,0,0.5)",  border: "rgba(100,180,0,0.4)" },
    "Cyberpunk 2077":         { bg: "linear-gradient(135deg,#000d1a,#00001a,#0d0005)", glow: "rgba(0,220,255,0.7)",  border: "rgba(0,220,255,0.5)" },
    "GTA V":                  { bg: "linear-gradient(135deg,#000d1a,#001a33,#0d0000)", glow: "rgba(0,150,255,0.6)",  border: "rgba(0,150,255,0.5)" },
    "Elden Ring":             { bg: "linear-gradient(135deg,#1a0a00,#3d1f00,#0d0d0d)", glow: "rgba(255,120,0,0.6)",  border: "rgba(255,120,0,0.5)" },
    "Ghost of Tsushima":      { bg: "linear-gradient(135deg,#0d0005,#1a0010,#00050d)", glow: "rgba(220,0,100,0.5)",  border: "rgba(220,0,100,0.4)" },
    "Breath of the Wild":     { bg: "linear-gradient(135deg,#001a0d,#002d1a,#000d1a)", glow: "rgba(0,200,150,0.5)",  border: "rgba(0,200,150,0.4)" },
    "Far Cry 6":              { bg: "linear-gradient(135deg,#0d1a00,#1a2d00,#1a0500)", glow: "rgba(150,200,0,0.5)",  border: "rgba(150,200,0,0.4)" },
    "Horizon Zero Dawn":      { bg: "linear-gradient(135deg,#0d0500,#1a0a00,#001a0d)", glow: "rgba(255,150,0,0.6)",  border: "rgba(255,150,0,0.5)" },
    "Assassin's Creed Odyssey":{ bg:"linear-gradient(135deg,#000d1a,#001a33,#0d0d0d)", glow:"rgba(0,100,220,0.5)",  border:"rgba(0,100,220,0.4)" },

    // SHOOTING
    "Counter-Strike 2":       { bg: "linear-gradient(135deg,#050500,#0d0d00,#050000)", glow: "rgba(200,180,0,0.6)",  border: "rgba(200,180,0,0.5)" },
    "Call of Duty MW3":       { bg: "linear-gradient(135deg,#050500,#0d0d00,#050000)", glow: "rgba(180,180,0,0.5)",  border: "rgba(180,180,0,0.4)" },
    "Battlefield 2042":       { bg: "linear-gradient(135deg,#000d1a,#001a33,#050500)", glow: "rgba(0,150,255,0.6)",  border: "rgba(0,150,255,0.5)" },
    "Doom Eternal":           { bg: "linear-gradient(135deg,#1a0000,#2d0000,#0d0500)", glow: "rgba(255,50,0,0.7)",   border: "rgba(255,50,0,0.5)" },
    "Halo Infinite":          { bg: "linear-gradient(135deg,#000d1a,#001a33,#0d0005)", glow: "rgba(0,150,255,0.6)",  border: "rgba(0,150,255,0.5)" },
    "Borderlands 3":          { bg: "linear-gradient(135deg,#0d0500,#1a0a00,#050d00)", glow: "rgba(255,200,0,0.6)",  border: "rgba(255,200,0,0.5)" },
    "Rainbow Six Siege":      { bg: "linear-gradient(135deg,#050500,#0d0d00,#000d00)", glow: "rgba(150,200,0,0.5)",  border: "rgba(150,200,0,0.4)" },
    "Titanfall 2":            { bg: "linear-gradient(135deg,#000d1a,#001a2d,#050500)", glow: "rgba(0,200,255,0.6)",  border: "rgba(0,200,255,0.5)" }
};


function applyAtmosphere(gameName){

    const theme = gameAtmosphere[gameName.trim()];
    if(!theme) return;

    const atm = document.getElementById("gameAtmosphere");
    atm.style.background = theme.bg;
    atm.classList.add("active");

    document.body.style.background = theme.bg;

    document.querySelectorAll(".glass:not(.game-card)").forEach(el=>{
        el.style.border = "";
        el.style.boxShadow = "";
    });
}


function resetAtmosphere(){
    const atm = document.getElementById("gameAtmosphere");
    atm.classList.remove("active");
    document.body.style.background = "linear-gradient(135deg,#000000,#1a0000)";
}


function showGames(category) {

    document.getElementById("categorySection").style.display = "none";
    document.getElementById("gameListSection").style.display = "block";
    document.getElementById("categoryTitle").innerText = category + " Games";

    const container = document.getElementById("gamesContainer");
    container.innerHTML = "";

    gamesData[category].forEach(game => {
        const safeName = game.name.replace(/\\/g,"\\\\").replace(/'/g,"\\'");
        container.innerHTML += `
            <div class="game-card glass"
                onclick="openGameModal('${safeName}', '${game.image}')">
                <img src="${game.image}" alt="${game.name}">
                <h4>${game.name}</h4>
            </div>
        `;
    });

    // RGB border glow on mouse move only
    document.querySelectorAll(".game-card").forEach(card => {
        card.addEventListener("mouseleave", () => {
            card.style.boxShadow = "";
            card.style.border = "";
        });
    });
}

/* BACK FUNCTION */
function goBack() {
    document.getElementById("gameListSection").style.display = "none";
    document.getElementById("categorySection").style.display = "grid";
    resetAtmosphere();
}

/* GAME INFO DATA */
const gameInfo = {
    "Elden Ring series":      { genre:"Adventure / RPG", released:"Feb 25, 2022", developer:"FromSoftware", desc:"A dark fantasy action RPG set in the Lands Between, featuring brutal combat and deep lore co-created with George R.R. Martin.", synopsis:"You are a Tarnished, exiled from the Lands Between, who must collect the shards of the Elden Ring and become the Elden Lord. The world is vast, interconnected, and filled with demigods, ancient dragons, and secrets buried deep in its lore. Every boss fight is a test of patience, skill, and adaptation.", screenshots:["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_e80a907c2c43337e53316c71555c3b3c913a4a4a.jpg","https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_8f15919c9d278ae343b3c704d1f4888f5935e2f0.jpg","https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_77d6e7e6c3888b1e8ac7c5c8e7c8e7c8e7c8e7c8.jpg"], sysreq:{ min:["OS: Windows 10/11","CPU: Intel Core i5-8400","RAM: 12 GB","GPU: Nvidia GTX 1060 3GB","Storage: 60 GB"], rec:["OS: Windows 10/11","CPU: Intel Core i7-8700K","RAM: 16 GB","GPU: Nvidia GTX 1070 8GB","Storage: 60 GB"] }, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], links:[{name:"Steam",url:"https://store.steampowered.com/app/1245620"},{name:"PlayStation Store",url:"https://store.playstation.com"},{name:"Xbox Store",url:"https://www.xbox.com"}] },
    "Uncharted Series":        { genre:"Adventure / Action",    desc:"A young treasure hunter, Nathan Drake, teams up with Victor Sullivan to track down a lost fortune linked to Ferdinand Magellan.Along the way, they face dangerous rivals, solve clues, and uncover secrets about Drake’s missing brother. ",                               screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1659420/ss_417913fbee123c5e35718ebef63bc8a6ce435adf.1920x1080.jpg?t=1751913411", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1659420/ss_a1816dd536122dd740043c2b9440136503904215.1920x1080.jpg?t=1751913411", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1659420/ss_e570e5f369ff6cd0471f80d99f5a86c3b03a2285.1920x1080.jpg?t=1751913411"], platforms:["PS4","PS5","PC"],                             links:[{name:"PlayStation Store",url:"https://store.playstation.com"},{name:"Steam",url:"https://store.steampowered.com/app/1659420"}] },
    "God of war series":       { genre:"Adventure / Action",    desc:"Kratos, the Ghost of Sparta, battles gods and monsters across mythologies in this epic action-adventure series.",                                      screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/ss_6eccc970b5de2943546d93d319be1b5c0618f21b.1920x1080.jpg?t=1763059412", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/ss_f1bff24d3967a21d303d95e11ed892e3d9113057.1920x1080.jpg?t=1763059412", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/ss_3670ba72c7e3e9c3c3225547ef2c1053504e62b8.1920x1080.jpg?t=1763059412"], platforms:["PS4","PS5","PC"],                             links:[{name:"Steam",url:"https://store.steampowered.com/app/1593500"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Sekiro":                  { genre:"Adventure / Action",    desc:"A shinobi resurrection story set in late 1500s Sengoku Japan. Master precise sword combat and stealth to defeat powerful enemies.",                   screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_0f7b0f8ed9ffc49aba26f9328caa9a1d59ad60f0.1920x1080.jpg?t=1762888662", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_2685dd844a2a523b6c7ec207d46a538db6a908cd.1920x1080.jpg?t=1762888662", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/ss_15f0e9982621aed44900215ad283811af0779b1d.1920x1080.jpg?t=1762888662"], platforms:["PC","PS4","Xbox One"],                       links:[{name:"Steam",url:"https://store.steampowered.com/app/814380"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Dark Souls series":       { genre:"Adventure / RPG",       desc:"Legendary challenging action RPG series set in a dying world. Explore interconnected dark environments and face punishing bosses.",                    screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/374320/ss_5efd318b85a3917d1c6e717f4cb813b47547cd6f.1920x1080.jpg?t=1748630784", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/374320/ss_1c0fa39091901496d77cf4cecfea4ffb056d6452.1920x1080.jpg?t=1748630784", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/374320/ss_1318a04ef11d87f38aebe6d47a96124f8f888ca8.1920x1080.jpg?t=1748630784"], platforms:["PC","PS4","Xbox One"],                       links:[{name:"Steam",url:"https://store.steampowered.com/app/374320"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Resident Evil series":    { genre:"Adventure / Survival",  desc:"Iconic survival horror franchise blending action and horror. Fight bioweapons and uncover the secrets of the Umbrella Corporation.",               screenshots: ["https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Steam",url:"https://store.steampowered.com/franchise/residentevil"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Hollow Knight":           { genre:"Adventure / Metroidvania",desc:"A beautifully hand-drawn action-adventure set in a vast underground kingdom of insects. Deep exploration and challenging combat.",                  screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_5384f9f8b96a0b9934b2bc35a4058376211636d2.1920x1080.jpg?t=1770338567", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_d5b6edd94e77ba6db31c44d8a3c09d807ab27751.1920x1080.jpg?t=1770338567", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/ss_a81e4231cc8d55f58b51a4a938898af46503cae5.1920x1080.jpg?t=1770338567"], platforms:["PC","Nintendo Switch","PS4","Xbox One"],     links:[{name:"Steam",url:"https://store.steampowered.com/app/367520"},{name:"Nintendo eShop",url:"https://www.nintendo.com"}] },
    "Assassin's creed":        { genre:"Adventure / Action",    desc:"Stealth-action series spanning historical eras — from Ancient Egypt to the Viking Age. Parkour, assassination, and open worlds.",                    screenshots: ["https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Ubisoft Store",url:"https://store.ubisoft.com"},{name:"Steam",url:"https://store.steampowered.com"}] },
    "ghost of tsushima":       { genre:"Adventure / Action",    desc:"Play as samurai Jin Sakai defending Tsushima Island from Mongol invasion in this stunning open-world action game.",                                    screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/ss_51eb1a47a41271abb0aa781de576f704d95b601b.1920x1080.jpg?t=1763409398", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/ss_d60e16422fc1605181e0fedee3e2cfc1e02c750e.1920x1080.jpg?t=1763409398", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/ss_11409331d57966ef193d66ffcded569d02a4e034.1920x1080.jpg?t=1763409398"], platforms:["PS4","PS5","PC"],                             links:[{name:"PlayStation Store",url:"https://store.playstation.com"},{name:"Steam",url:"https://store.steampowered.com/app/2215430"}] },
    "Hogward's Legacy":        { genre:"Adventure / RPG",       desc:"Explore Hogwarts in the 1800s, master spells, and uncover a hidden secret that threatens the wizarding world.",                                         screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/990080/ss_725bf58485beb4aa37a3a69c1e2baa69bf3e4653.1920x1080.jpg?t=1773932856", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/990080/ss_df93b5e8a183f7232d68be94ae78920a90de1443.1920x1080.jpg?t=1773932856", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/990080/ss_94058497bf0f8fabdde17ee8d59bece609a60663.1920x1080.jpg?t=1773932856"], platforms:["PC","PS4","PS5","Xbox","Nintendo Switch"],   links:[{name:"Steam",url:"https://store.steampowered.com/app/990080"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Outlast Series":          { genre:"Horror / Survival",     desc:"First-person survival horror where you have no weapons — only a camera. Escape terrifying enemies in a psychiatric hospital.",                       screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/238320/ss_de19e8b1f41d9594bf64d02424a0ec5046c733f5.1920x1080.jpg?t=1666817106", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/238320/ss_1b4cc24b78f404c69fa18d42e5d5b00873c8852f.1920x1080.jpg?t=1666817106", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/238320/ss_c629aed2b6d7751222acb9bef1022338f9bc6b03.1920x1080.jpg?t=1666817106"], platforms:["PC","PS4","Xbox One","Nintendo Switch"],     links:[{name:"Steam",url:"https://store.steampowered.com/app/238320"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Resident Evil Village":   { genre:"Horror / Survival",     desc:"Ethan Winters searches for his kidnapped daughter in a mysterious village ruled by terrifying lords. First-person horror action.",                   screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1196590/ss_d25704b01be292d1337df4fea0fba2aab322b58a.1920x1080.jpg?t=1770093483", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1196590/ss_8113ec993ec474055c4cdce5ee86f91f7cf6663f.1920x1080.jpg?t=1770093483", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1196590/ss_50283e6df9d2f3f24ff4a1a36a94ae307e21cee8.1920x1080.jpg?t=1770093483"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Steam",url:"https://store.steampowered.com/app/1196590"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Amnesia: The Bunker":     { genre:"Horror / Survival",     desc:"Trapped in a WWI bunker with a terrifying creature. Manage limited resources and solve puzzles to survive in this immersive horror game.",           screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1944430/ss_aefa02b00622834d9dc4dc63e63c34f60fcb8521.1920x1080.jpg?t=1773329066", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1944430/ss_9b76a5884a33d51e67a4b46ff1037dab6e49b354.1920x1080.jpg?t=1773329066", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1944430/ss_ca819d1e17bdff120bfe48994e5b2f42e95530ee.1920x1080.jpg?t=1773329066"], platforms:["PC","PS4","Xbox"],                           links:[{name:"Steam",url:"https://store.steampowered.com/app/1944430"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Home Sweet Home":         { genre:"Horror / Survival",     desc:"Thai horror game inspired by local folklore. Escape a vengeful spirit through dark environments filled with puzzles and terror.",                    screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/651090/ss_6f4c2d9dfb1d5f3e8be9e519edb3913b7eb74637.1920x1080.jpg?t=1544740113", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/651090/ss_7d08fea03af8830fbf015be5a79e56d1d79a3b98.1920x1080.jpg?t=1544740113", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/651090/ss_6ab3094c140e3d086a08ee57f2de195c4c86da8f.1920x1080.jpg?t=1544740113"], platforms:["PC","PS4"],                                  links:[{name:"Steam",url:"https://store.steampowered.com/app/651090"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Silent Hill 2":           { genre:"Horror / Psychological",desc:"James Sunderland travels to Silent Hill after receiving a letter from his dead wife. A masterpiece of psychological horror.",                        screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/ss_1fdda21610fa23d0ce20b5c44fab8aebd509c5cb.1920x1080.jpg?t=1744248682", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/ss_b20363454a190d737e5ff8e6410d66f0034bd807.1920x1080.jpg?t=1744248682", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2124490/ss_7ba4f2993853179e3049a7f56d7b690b892f33bf.1920x1080.jpg?t=1744248682"], platforms:["PC","PS5"],                                  links:[{name:"Steam",url:"https://store.steampowered.com/app/2124490"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Phasmophobia":            { genre:"Horror / Co-op",        desc:"Co-op ghost hunting game. Investigate haunted locations, gather evidence, and identify the ghost type before it hunts you.",                           screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/739630/ec30a770064ea10c2bcfb1b3002a3dbd086be516/ss_ec30a770064ea10c2bcfb1b3002a3dbd086be516.1920x1080.jpg?t=1773761698", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/739630/e9b67c7a3744a36cd5cc29adc13c6caaa4172e26/ss_e9b67c7a3744a36cd5cc29adc13c6caaa4172e26.1920x1080.jpg?t=1773761698", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/739630/1ec54d1d45005e5ddd8360b05e5bbdea3a9090f2/ss_1ec54d1d45005e5ddd8360b05e5bbdea3a9090f2.1920x1080.jpg?t=1773761698"], platforms:["PC"],                                        links:[{name:"Steam",url:"https://store.steampowered.com/app/739630"}] },
    "Dead Space":              { genre:"Horror / Sci-Fi",       desc:"Engineer Isaac Clarke battles grotesque Necromorphs aboard a mining spaceship. Dismemberment-based combat in deep space horror.",                   screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1693980/ss_b4b02766216117747640523bb6e258d44053e355.1920x1080.jpg?t=1769464545", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1693980/ss_179cb4f80343d464ea2d7712b5982555271ad707.1920x1080.jpg?t=1769464545", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1693980/ss_06f8cc8ad27e53078b09df03c5c3fb1c75459960.1920x1080.jpg?t=1769464545"], platforms:["PC","PS5","Xbox Series X"],                  links:[{name:"Steam",url:"https://store.steampowered.com/app/1693980"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Alien Isolation":         { genre:"Horror / Stealth",      desc:"Survive aboard Sevastopol Station hunted by a single, relentless Xenomorph. A faithful and terrifying Alien experience.",                           screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/214490/ss_5ff8ca35914eca8f51f3303cf5d94a9f85279e2a.1920x1080.jpg?t=1763647113", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/214490/ss_e514869415e3bd913be3f6c0e419cea9f0be17a3.1920x1080.jpg?t=1763647113", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/214490/ss_af3b9b789a57497e300e0a4c962badf513387a69.1920x1080.jpg?t=1763647113"], platforms:["PC","PS4","Xbox One","Nintendo Switch"],     links:[{name:"Steam",url:"https://store.steampowered.com/app/214490"},{name:"Nintendo eShop",url:"https://www.nintendo.com"}] },
    "Five Nights at Freddy's": { genre:"Horror / Strategy",     desc:"Survive five nights as a security guard at Freddy Fazbear's Pizza while animatronic characters try to kill you.",                                  screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/319510/ss_b5bf2127754d4e9bf6ab1c94e599d47f93a6708a.1920x1080.jpg?t=1666889251", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/319510/ss_ca2489145d3a8bdfd159c8b79c7fc74d82c5fe6a.1920x1080.jpg?t=1666889251", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/319510/ss_e2f3c17a4ef8d1ecde2eb5dbb93da89d0600f554.1920x1080.jpg?t=1666889251"], platforms:["PC","Mobile","PS4","Xbox","Nintendo Switch"],links:[{name:"Steam",url:"https://store.steampowered.com/app/319510"},{name:"Nintendo eShop",url:"https://www.nintendo.com"}] },
    "Visage":                  { genre:"Horror / Psychological",desc:"Explore a house with a dark history, reliving the traumatic memories of its former inhabitants in this slow-burn psychological horror.",            screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/594330/ss_9ca222a9ba7a1834d5477781edf821cf0813684f.1920x1080.jpg?t=1607559678", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/594330/ss_ec25bd4d627e5a62171e0ca2481a7b1ca098a9de.1920x1080.jpg?t=1607559678", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/594330/ss_e610f56c23af279b66d02e14032c34d30be80ca2.1920x1080.jpg?t=1607559678"], platforms:["PC","PS4","Xbox One"],                       links:[{name:"Steam",url:"https://store.steampowered.com/app/594330"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "GTA V Online":            { genre:"Multiplayer / Open World",desc:"The online multiplayer world of Los Santos. Run heists, buy properties, race, and build criminal empires with friends.",                            screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_32aa18ab3175e3002217862dd5917646d298ab6b.1920x1080.jpg?t=1765387725", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_2744f112fa060320d191a50e8b3a92441a648a56.1920x1080.jpg?t=1765387725", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_da39c16db175f6973770bae6b91d411251763152.1920x1080.jpg?t=1765387725"], platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],  links:[{name:"Steam",url:"https://store.steampowered.com/app/271590"},{name:"Rockstar Store",url:"https://store.rockstargames.com"}] },
    "Valorant":                { genre:"Multiplayer / Tactical",desc:"5v5 tactical shooter with unique agent abilities. Precise gunplay meets strategic team-based gameplay in this free-to-play title.",                 screenshots: ["https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"], platforms:["PC"],                                        links:[{name:"Official Site (Free)",url:"https://playvalorant.com"}] },
    "Minecraft":               { genre:"Multiplayer / Sandbox", desc:"Build, explore, and survive in an infinite blocky world. One of the best-selling games of all time with endless creativity.",                        screenshots: ["https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"], platforms:["PC","Mobile","PS4","Xbox","Nintendo Switch"],links:[{name:"Minecraft.net",url:"https://www.minecraft.net"},{name:"Xbox Store",url:"https://www.xbox.com"}] },
    "Among Us":                { genre:"Multiplayer / Social",  desc:"Work together to complete tasks on a spaceship — but impostors are sabotaging and eliminating crewmates. Trust no one.",                           screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/945360/ss_b7374128e5b786a302a716bca038d604b00ffe46.1920x1080.jpg?t=1757444903", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/945360/ss_719484b5e0314cc2ae43793786448e032056a31d.1920x1080.jpg?t=1757444903", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/945360/ss_ffd9c8926cbd7fce3ca5e5efb4399c47bb196bc8.1920x1080.jpg?t=1757444903"], platforms:["PC","Mobile","PS4","Xbox","Nintendo Switch"],links:[{name:"Steam",url:"https://store.steampowered.com/app/945360"},{name:"Nintendo eShop",url:"https://www.nintendo.com"}] },
    "Apex Legends":            { genre:"Multiplayer / Battle Royale",desc:"Fast-paced free-to-play battle royale with unique legend abilities. Squad up and fight to be the last team standing.",                         screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/d86d5fe798addd4ff7219938f891268affb1ea2d/ss_d86d5fe798addd4ff7219938f891268affb1ea2d.1920x1080.jpg?t=1770753360", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/f786d0d1e567be0e5a801a62855970f9b6bae6fd/ss_f786d0d1e567be0e5a801a62855970f9b6bae6fd.1920x1080.jpg?t=1770753360", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/c1f5eb613c365fc96f5d59dd69bd852793929f69/ss_c1f5eb613c365fc96f5d59dd69bd852793929f69.1920x1080.jpg?t=1770753360"], platforms:["PC","PS4","PS5","Xbox","Nintendo Switch"],   links:[{name:"EA App (Free)",url:"https://www.ea.com/games/apex-legends"},{name:"Steam",url:"https://store.steampowered.com/app/1172470"}] },
    "Call of Duty Warzone":    { genre:"Multiplayer / Battle Royale",desc:"Free-to-play battle royale set in the Call of Duty universe. Drop into Verdansk or Urzikstan and fight for survival.",                          screenshots: ["https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Battle.net (Free)",url:"https://www.callofduty.com/warzone"}] },
    "Fortnite":                { genre:"Multiplayer / Battle Royale",desc:"The iconic free-to-play battle royale with building mechanics, constant collaborations, and a massive player base.",                              screenshots: ["https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"], platforms:["PC","PS4","PS5","Xbox","Mobile","Nintendo Switch"],links:[{name:"Epic Games (Free)",url:"https://www.fortnite.com"}] },
    "Rocket League":           { genre:"Multiplayer / Sports",  desc:"Soccer meets rocket-powered cars. Score goals in this high-octane free-to-play competitive game with a huge esports scene.",                        screenshots: ["https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"], platforms:["PC","PS4","Xbox","Nintendo Switch"],          links:[{name:"Epic Games (Free)",url:"https://www.rocketleague.com"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Sea of Thieves":          { genre:"Multiplayer / Adventure",desc:"Sail the seas as a pirate, hunt treasure, battle skeletons, and engage other crews in this shared-world adventure.",                               screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172620/ss_ec623c77d75dfa098c622b547b1ab21ad4cae0a8.1920x1080.jpg?t=1773926224", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172620/ss_6ea04bdc415c336a195555aec4b97a73a9910fc1.1920x1080.jpg?t=1773926224", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172620/ss_2144ac860fd64d82cb9cc49680f5087c7bb8fe2f.1920x1080.jpg?t=1773926224"], platforms:["PC","Xbox One","Xbox Series X","PS5"],        links:[{name:"Xbox Store",url:"https://www.xbox.com"},{name:"Steam",url:"https://store.steampowered.com/app/1172620"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "It Takes Two":            { genre:"Multiplayer / Co-op",   desc:"A couple on the verge of divorce must work together through a magical world. Winner of Game of the Year 2021.",                                     screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/ss_3e59753eefaba9a7704a18e902b48e8d38e95e0b.1920x1080.jpg?t=1763484491", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/ss_6e987a0678b013bfd0073a9ac4703e1f04ca4dea.1920x1080.jpg?t=1763484491", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/ss_fdac523e3ea4d2f32a44449bb8c224857563bd7d.1920x1080.jpg?t=1763484491"], platforms:["PC","PS4","PS5","Xbox","Nintendo Switch"],   links:[{name:"Steam",url:"https://store.steampowered.com/app/1426210"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "The Sims 4":              { genre:"Simulation / Life",     desc:"Create and control virtual people. Build homes, manage relationships, pursue careers, and live out any life you imagine. Free to play.",              screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1222670/ss_537683e5e29c2d6d02c64aa7321dcb26166f7d82.1920x1080.jpg?t=1773766845", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1222670/ss_2fc938d99a1e87893852cb2d2113478190607941.1920x1080.jpg?t=1773766845", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1222670/ss_b447d6436d2d00cd5e7c170e509b2246dfc879e8.1920x1080.jpg?t=1773766845"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"EA App (Free)",url:"https://www.ea.com/games/the-sims/the-sims-4"},{name:"Steam",url:"https://store.steampowered.com/app/1222670"}] },
    "Cities Skylines":         { genre:"Simulation / City Builder",desc:"Build and manage your own city from the ground up. Handle traffic, utilities, zoning, and keep your citizens happy.",                            screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/255710/ss_0754001c88ad4dbfff92faf9a97e8d87cf3f8840.1920x1080.jpg?t=1773949045", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/255710/ss_e0f842c9327df9defabf120b6c59e1ba42f54a75.1920x1080.jpg?t=1773949045", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/255710/ss_b5a4b72062b8c4ad677b242963e88c2e624cb1f9.1920x1080.jpg?t=1773949045"], platforms:["PC","PS4","Xbox","Nintendo Switch"],          links:[{name:"Steam",url:"https://store.steampowered.com/app/255710"},{name:"Xbox Store",url:"https://www.xbox.com"}] },
    "Microsoft Flight Simulator":{genre:"Simulation / Flight",  desc:"The most realistic flight simulator ever made. Fly any aircraft across a photorealistic recreation of the entire planet Earth.",                    screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1250410/ss_d31fefd20eda54107d0414c779d0058c8b030233.1920x1080.jpg?t=1748576233", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1250410/ss_7bef6695583570c8714dab5acda6f08128e02f22.1920x1080.jpg?t=1748576233", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1250410/ss_28e2168df0f5a96a0f7f90e04d6a2059fa09d32c.1920x1080.jpg?t=1748576233"], platforms:["PC","Xbox Series X"],                        links:[{name:"Steam",url:"https://store.steampowered.com/app/1250410"},{name:"Xbox Store",url:"https://www.xbox.com"}] },
    "Stardew Valley":          { genre:"Simulation / Farming",  desc:"Inherit your grandfather's farm and build a new life. Farm, mine, fish, and build relationships in this beloved indie gem.",                         screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_b887651a93b0525739049eb4194f633de2df75be.1920x1080.jpg?t=1754692865", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_9ac899fe2cda15d48b0549bba77ef8c4a090a71c.1920x1080.jpg?t=1754692865", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/ss_4fa0866709ede3753fdf2745349b528d5e8c4054.1920x1080.jpg?t=1754692865"], platforms:["PC","PS4","Xbox","Nintendo Switch","Mobile"], links:[{name:"Steam",url:"https://store.steampowered.com/app/413150"},{name:"Nintendo eShop",url:"https://www.nintendo.com"}] },
    "Planet Zoo":              { genre:"Simulation / Management",desc:"Build and manage the world's greatest zoo. Care for animals, design habitats, and create an unforgettable visitor experience.",                    screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/703080/ss_fac76f23b1b655dd0459db1a443bc8adb02e4279.1920x1080.jpg?t=1765896213", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/703080/ss_275f9a046ba89aa45944a940b4a5c1baaf50c81e.1920x1080.jpg?t=1765896213", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/703080/ss_6a247086e998d16983a109f2ab9567b16ddd6ec1.1920x1080.jpg?t=1765896213"], platforms:["PC"],                                        links:[{name:"Steam",url:"https://store.steampowered.com/app/703080"}] },
    "Euro Truck Simulator 2":  { genre:"Simulation / Driving",  desc:"Drive across Europe delivering cargo in your own truck. Build your transport company in this relaxing and detailed simulator.",                       screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/227300/ss_54100267623179f54731048c91add16c1c3d3d1e.1920x1080.jpg?t=1773641450", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/227300/ss_e040f74641ac21f15e3ec7c2415fc8b4de0b6bf9.1920x1080.jpg?t=1773641450", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/227300/ss_fd675feae669c7fb4ca6dcfb738d49fb7b7a238d.1920x1080.jpg?t=1773641450"], platforms:["PC"],                                        links:[{name:"Steam",url:"https://store.steampowered.com/app/227300"}] },
    "Two Point Hospital":      { genre:"Simulation / Management",desc:"Build and manage a hospital full of bizarre illnesses. Hire staff, research cures, and keep patients alive in this humorous sim.",                  screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/535930/ss_513fe00a570aae8aa17f0c7c34441d900ecea67d.1920x1080.jpg?t=1763648286", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/535930/ss_239c16a6a0faf1463d043503a828a1e443bd8d70.1920x1080.jpg?t=1763648286", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/535930/ss_37b485ac8c86b35d0d28afbb9d2f8370db45c87c.1920x1080.jpg?t=1763648286"], platforms:["PC","PS4","Xbox","Nintendo Switch"],          links:[{name:"Steam",url:"https://store.steampowered.com/app/535930"},{name:"Nintendo eShop",url:"https://www.nintendo.com"}] },
    "Farming Simulator 22":    { genre:"Simulation / Farming",  desc:"Experience modern farming with hundreds of machines. Grow crops, raise animals, and manage your farm across multiple seasons.",                     screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1248130/ss_9c8671e78c9239a606b91de098e46562224d3215.1920x1080.jpg?t=1765792398", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1248130/ss_3865a183dd2ca709d5ec0b49bdf44c08f61dc85e.1920x1080.jpg?t=1765792398", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1248130/ss_d12e8979c3db3265921a3de9061eed887119d4d6.1920x1080.jpg?t=1765792398"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Steam",url:"https://store.steampowered.com/app/1248130"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "House Flipper":           { genre:"Simulation / Casual",   desc:"Buy run-down houses, renovate them, and sell for profit. Clean, paint, fix, and furnish homes in this satisfying simulator.",                       screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/613100/ss_66b4628cedb499f8c72661125cc9c800eef17ae1.1920x1080.jpg?t=1773863141", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/613100/ss_3f556347267bfb571fbdba2eca76a83888570682.1920x1080.jpg?t=1773863141", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/613100/ss_47c2f0a7765e97ff531acac0be7481eaf0084d8f.1920x1080.jpg?t=1773863141"], platforms:["PC","PS4","Xbox","Nintendo Switch"],          links:[{name:"Steam",url:"https://store.steampowered.com/app/613100"},{name:"Nintendo eShop",url:"https://www.nintendo.com"}] },
    "Kerbal Space Program":    { genre:"Simulation / Space",    desc:"Design and launch rockets, build space stations, and explore the solar system with your crew of Kerbals in this physics-based sim.",               screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220200/ss_44f586b0c58ed455c309efd87ce15f46e072242b.1920x1080.jpg?t=1738037585", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220200/ss_d393792997ca01960a6843a5f6eb381895866662.1920x1080.jpg?t=1738037585", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/220200/ss_25cce0f89404bb3ddc4028644a040784082b0763.1920x1080.jpg?t=1738037585"], platforms:["PC","PS4","Xbox"],                           links:[{name:"Steam",url:"https://store.steampowered.com/app/220200"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Red Dead Redemption 2":   { genre:"Open World / Western",  desc:"Live the life of outlaw Arthur Morgan in a breathtaking open world set in the dying days of the American frontier. A masterpiece.",               screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_66b553f4c209476d3e4ce25fa4714002cc914c4f.1920x1080.jpg?t=1759502961", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_bac60bacbf5da8945103648c08d27d5e202444ca.1920x1080.jpg?t=1759502961", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/ss_668dafe477743f8b50b818d5bbfcec669e9ba93e.1920x1080.jpg?t=1759502961"], platforms:["PC","PS4","Xbox One"],                       links:[{name:"Steam",url:"https://store.steampowered.com/app/1174180"},{name:"Rockstar Store",url:"https://store.rockstargames.com"}] },
    "The Witcher 3":           { genre:"Open World / RPG",      desc:"Play as Geralt of Rivia, a monster hunter, in a vast open world filled with meaningful choices, rich lore, and stunning visuals.",                  screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ss_5710298af2318afd9aa72449ef29ac4a2ef64d8e.1920x1080.jpg?t=1768303991", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ss_0901e64e9d4b8ebaea8348c194e7a3644d2d832d.1920x1080.jpg?t=1768303991", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/ss_112b1e176c1bd271d8a565eacb6feaf90f240bb2.1920x1080.jpg?t=1768303991"], platforms:["PC","PS4","PS5","Xbox","Nintendo Switch"],   links:[{name:"Steam",url:"https://store.steampowered.com/app/292030"},{name:"GOG",url:"https://www.gog.com/game/the_witcher_3_wild_hunt"}] },
    "Cyberpunk 2077":          { genre:"Open World / RPG",      desc:"Live the life of V, a mercenary in the neon-lit Night City. Cyberpunk 2077 offers a deep RPG experience with stunning visuals.",                    screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_2f649b68d579bf87011487d29bc4ccbfdd97d34f.1920x1080.jpg?t=1769690377", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_0e64170751e1ae20ff8fdb7001a8892fd48260e7.1920x1080.jpg?t=1769690377", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/ss_af2804aa4bf35d4251043744412ce3b359a125ef.1920x1080.jpg?t=1769690377"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Steam",url:"https://store.steampowered.com/app/1091500"},{name:"GOG",url:"https://www.gog.com/game/cyberpunk_2077"}] },
    "GTA V":                   { genre:"Open World / Action",   desc:"Three criminals pull off heists in the sprawling city of Los Santos. One of the best-selling games of all time.",                                    screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_32aa18ab3175e3002217862dd5917646d298ab6b.1920x1080.jpg?t=1765387725", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_2744f112fa060320d191a50e8b3a92441a648a56.1920x1080.jpg?t=1765387725", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_da39c16db175f6973770bae6b91d411251763152.1920x1080.jpg?t=1765387725"], platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],  links:[{name:"Steam",url:"https://store.steampowered.com/app/271590"},{name:"Rockstar Store",url:"https://store.rockstargames.com"}] },
    "Elden Ring":              { genre:"Open World / RPG",      desc:"A dark fantasy action RPG set in the Lands Between, featuring brutal combat and deep lore co-created with George R.R. Martin.",                       screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_943bf6fe62352757d9070c1d33e50b92fe8539f1.1920x1080.jpg?t=1767883716", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_dcdac9e4b26ac0ee5248bfd2967d764fd00cdb42.1920x1080.jpg?t=1767883716", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/ss_3c41384a24d86dddd58a8f61db77f9dc0bfda8b5.1920x1080.jpg?t=1767883716"], platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],  links:[{name:"Steam",url:"https://store.steampowered.com/app/1245620"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Ghost of Tsushima":       { genre:"Open World / Action",   desc:"Play as samurai Jin Sakai defending Tsushima Island from Mongol invasion in this stunning open-world action game.",                                   screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/ss_51eb1a47a41271abb0aa781de576f704d95b601b.1920x1080.jpg?t=1763409398", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/ss_d60e16422fc1605181e0fedee3e2cfc1e02c750e.1920x1080.jpg?t=1763409398", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/ss_11409331d57966ef193d66ffcded569d02a4e034.1920x1080.jpg?t=1763409398"], platforms:["PS4","PS5","PC"],                             links:[{name:"PlayStation Store",url:"https://store.playstation.com"},{name:"Steam",url:"https://store.steampowered.com/app/2215430"}] },
    "Breath of the Wild":      { genre:"Open World / Adventure",desc:"Link awakens to a ruined Hyrule in this revolutionary open-world Zelda game. Climb anything, cook anything, explore everything.",                  screenshots: ["https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1000&auto=format&fit=crop", "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop"], platforms:["Nintendo Switch"],                           links:[{name:"Nintendo eShop",url:"https://www.nintendo.com"}] },
    "Far Cry 6":               { genre:"Open World / FPS",      desc:"Lead a revolution against a ruthless dictator on the tropical island of Yara in this explosive open-world first-person shooter.",                   screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1448420/ss_cea0e4ab7135ac16ddac9fb59cd94e4da7499ff2.1920x1080.jpg?t=1692705841", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1448420/ss_0a03196dd3cd90a6084b493aa147363dcc045804.1920x1080.jpg?t=1692705841", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1448420/ss_aaeccb4ef4b0cf39ae9485c6362c0054cf35addc.1920x1080.jpg?t=1692705841"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Ubisoft Store",url:"https://store.ubisoft.com"},{name:"Steam",url:"https://store.steampowered.com/app/1448420"}] },
    "Horizon Zero Dawn":       { genre:"Open World / Action RPG",desc:"Aloy hunts robotic creatures in a post-apocalyptic world reclaimed by nature. Uncover the mystery of humanity's downfall.",                       screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1151640/ss_d09106060fb7de8bf342c23df18b14debc8a15a3.1920x1080.jpg?t=1750105817", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1151640/ss_271f850eec3f96b22aa17be35b948268e0771c7f.1920x1080.jpg?t=1750105817", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1151640/ss_15f5759c441e4e5f51e1a8ee333e4ab9df9aa783.1920x1080.jpg?t=1750105817"], platforms:["PC","PS4","PS5"],                            links:[{name:"Steam",url:"https://store.steampowered.com/app/1151640"},{name:"PlayStation Store",url:"https://store.playstation.com"}] },
    "Assassin's Creed Odyssey":{ genre:"Open World / RPG",      desc:"Choose your hero and shape the fate of Ancient Greece in this massive RPG filled with mythological creatures and naval combat.",                    screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/812140/ss_0ef33c0f230da6ebac94f5959f0e0a8bbc48cf8a.1920x1080.jpg?t=1758656673", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/812140/ss_3f8f4a09fb1d69648a8c20aae19ca2924ba275bd.1920x1080.jpg?t=1758656673", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/812140/ss_6dc9f95cfb6d264c3535b53ce08f36ee07066550.1920x1080.jpg?t=1758656673"], platforms:["PC","PS4","Xbox"],                           links:[{name:"Ubisoft Store",url:"https://store.ubisoft.com"},{name:"Steam",url:"https://store.steampowered.com/app/812140"}] },
    "Counter-Strike 2":        { genre:"Shooting / Tactical",   desc:"The legendary 5v5 tactical shooter, rebuilt in Source 2. Free to play with the most competitive FPS community in the world.",                       screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/ss_796601d9d67faf53486eeb26d0724347cea67ddc.1920x1080.jpg?t=1749053861", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/ss_d830cfd0550fbb64d80e803e93c929c3abb02056.1920x1080.jpg?t=1749053861", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/ss_13bb35638c0267759276f511ee97064773b37a51.1920x1080.jpg?t=1749053861"], platforms:["PC"],                                        links:[{name:"Steam (Free)",url:"https://store.steampowered.com/app/730"}] },
    "Call of Duty MW3":        { genre:"Shooting / FPS",        desc:"The latest entry in the Modern Warfare series. Fast-paced multiplayer, Warzone integration, and a gripping campaign.",                             screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3595270/8694e5cb8262343c867d8f8edb70526b19b49cf8/ss_8694e5cb8262343c867d8f8edb70526b19b49cf8.1920x1080.jpg?t=1764711750", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3595270/757e49ee3ff2b6ebf60e479731d983cec47faa41/ss_757e49ee3ff2b6ebf60e479731d983cec47faa41.1920x1080.jpg?t=1764711750", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3595270/f713211188a2a872d638089b2d959a337639e91a/ss_f713211188a2a872d638089b2d959a337639e91a.1920x1080.jpg?t=1764711750"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Battle.net",url:"https://www.callofduty.com"},{name:"Steam",url:"https://store.steampowered.com/app/2519060"}] },
    "Battlefield 2042":        { genre:"Shooting / FPS",        desc:"Large-scale warfare with 128 players, dynamic weather, and specialist classes. Epic battles across futuristic global conflict zones.",              screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1517290/4443207b9a21def316907bda32c5f32c7d42fcb6/ss_4443207b9a21def316907bda32c5f32c7d42fcb6.1920x1080.jpg?t=1772707432", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1517290/931142c4907822f144340f34cc51c64b523669ff/ss_931142c4907822f144340f34cc51c64b523669ff.1920x1080.jpg?t=1772707432", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1517290/cf954bff997292185b157a6024a59350544f8147/ss_cf954bff997292185b157a6024a59350544f8147.1920x1080.jpg?t=1772707432"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Steam",url:"https://store.steampowered.com/app/1517290"},{name:"EA App",url:"https://www.ea.com/games/battlefield/battlefield-2042"}] },
    "Doom Eternal":            { genre:"Shooting / FPS",        desc:"Rip and tear through demonic hordes at blistering speed. The ultimate power fantasy FPS with incredible movement and combat.",                     screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_4f93a7c5003d49cb32f6c0c6e547452b284580a0.1920x1080.jpg?t=1755109910", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_7e6a2148321c8024285e3924903d8897cac95358.1920x1080.jpg?t=1755109910", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/ss_af3b43c4be0029b52ceefaf55ebe1918e2cb3471.1920x1080.jpg?t=1755109910"], platforms:["PC","PS4","PS5","Xbox","Nintendo Switch"],   links:[{name:"Steam",url:"https://store.steampowered.com/app/782330"},{name:"Nintendo eShop",url:"https://www.nintendo.com"}] },
    "Halo Infinite":           { genre:"Shooting / FPS",        desc:"Master Chief returns in this open-world Halo adventure. Free-to-play multiplayer with classic arena combat and a grappling hook.",                 screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1240440/8f26ccb1035f6244fa8207a95435666d57e9c77f/ss_8f26ccb1035f6244fa8207a95435666d57e9c77f.1920x1080.jpg?t=1774464322", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1240440/11b6e12f4fe97f00ef37d4d9c7b730bfd5d07fdd/ss_11b6e12f4fe97f00ef37d4d9c7b730bfd5d07fdd.1920x1080.jpg?t=1774464322", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1240440/2b1478c28ebdf38b5f8d82de0d72227cdaaf7bbb/ss_2b1478c28ebdf38b5f8d82de0d72227cdaaf7bbb.1920x1080.jpg?t=1774464322"], platforms:["PC","Xbox One","Xbox Series X"],              links:[{name:"Steam (MP Free)",url:"https://store.steampowered.com/app/1240440"},{name:"Xbox Store",url:"https://www.xbox.com"}] },
    "Borderlands 3":           { genre:"Shooting / Looter Shooter",desc:"Shoot and loot billions of procedurally generated guns across alien worlds. Best enjoyed with friends in co-op.",                               screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/397540/ss_9868ee40f39749a4c8222502cf86525ee32c1bef.1920x1080.jpg?t=1750802377", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/397540/ss_f2053d688ec55f2269c47b24313539938bef9064.1920x1080.jpg?t=1750802377", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/397540/ss_624638e46ed590d4bb1835558a5ab0981f7baadd.1920x1080.jpg?t=1750802377"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Steam",url:"https://store.steampowered.com/app/397540"},{name:"Epic Games",url:"https://store.epicgames.com"}] },
    "Rainbow Six Siege":       { genre:"Shooting / Tactical",   desc:"5v5 tactical shooter focused on destructible environments and operator abilities. One of the deepest competitive shooters available.",            screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/6fc7824bf53ef82c81304700ebb8708cc710cdf9/ss_6fc7824bf53ef82c81304700ebb8708cc710cdf9.1920x1080.jpg?t=1774459715", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/2a3e21824e76d17fac4f917bd90234c73a02c930/ss_2a3e21824e76d17fac4f917bd90234c73a02c930.1920x1080.jpg?t=1774459715", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/8363519296edec1c056176f25e20767da3e6e853/ss_8363519296edec1c056176f25e20767da3e6e853.1920x1080.jpg?t=1774459715"], platforms:["PC","PS4","PS5","Xbox"],                     links:[{name:"Ubisoft Store",url:"https://store.ubisoft.com"},{name:"Steam",url:"https://store.steampowered.com/app/359550"}] },
    "Titanfall 2":             { genre:"Shooting / FPS",        desc:"One of the best FPS campaigns ever made, plus fluid wall-running multiplayer with giant mechs. Criminally underrated.",                             screenshots: ["https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1237970/ss_d5c13576c0ab4e6ca93b51aa39aa74271672e75f.1920x1080.jpg?t=1726160226", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1237970/ss_9ed56a85aef47554156999dfbd4091d225da2a47.1920x1080.jpg?t=1726160226", "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1237970/ss_f4a8464ce43962b76fa6f2156b341eee28ad6494.1920x1080.jpg?t=1726160226"], platforms:["PC","PS4","Xbox One"],                       links:[{name:"Steam",url:"https://store.steampowered.com/app/1237970"},{name:"EA App",url:"https://www.ea.com"}] }
};

function openGameModal(gameName, image) {
    applyAtmosphere(gameName);
    window.location.href = `gameinfo.html?game=${encodeURIComponent(gameName)}`;
}

function closeGameModal() {
    document.getElementById("gameModal").classList.remove("open");
}

/* SEARCH FUNCTION */
function searchGames() {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    const filter = document.getElementById("filterSelect").value;
    const resultsBox = document.getElementById("searchResults");

    if (!query) { resultsBox.style.display = "none"; resultsBox.innerHTML = ""; return; }

    const categories = filter === "All" ? Object.keys(gamesData) : [filter];
    const matches = [];

    categories.forEach(cat => {
        gamesData[cat].forEach(game => {
            if (game.name.toLowerCase().includes(query)) {
                matches.push({ ...game, category: cat });
            }
        });
    });

    if (matches.length === 0) {
        resultsBox.innerHTML = `<p class="no-results">No games found for "${query}"</p>`;
    } else {
        resultsBox.innerHTML = matches.map(g => `
            <div class="search-card" onclick="openGameModal('${g.name.replace(/'/g,"\\'")}', '${g.image}')">
                <img src="${g.image}" alt="${g.name}">
                <h4>${g.name}</h4>
                <span class="search-tag">${g.category}</span>
            </div>
        `).join("");
    }

    resultsBox.style.display = "grid";
}

/* AUTHENTICATION MODAL LOGIC */
let currentAuthMode = 'login';

function openAuthModal(mode) {
    const modal = document.getElementById("authModal");
    modal.classList.add("open");
    setAuthMode(mode);
}

function closeAuthModal() {
    document.getElementById("authModal").classList.remove("open");
}

function toggleAuthMode() {
    setAuthMode(currentAuthMode === 'login' ? 'signup' : 'login');
}

function setAuthMode(mode) {
    currentAuthMode = mode;
    const title = document.getElementById("authTitle");
    const subtitle = document.getElementById("authSubtitle");
    const switchText = document.getElementById("authSwitchText");
    const switchLink = document.getElementById("authSwitchLink");
    const nameGroup = document.getElementById("nameGroup");
    const nameInput = document.getElementById("authName");
    const submitBtn = document.getElementById("authSubmitBtn");

    if (mode === 'signup') {
        title.innerText = "signup";
        subtitle.innerText = "Join the Hub";
        switchText.innerText = "Already have an account?";
        switchLink.innerText = "Log in here";
        nameGroup.style.display = "block";
        nameInput.required = true;
        submitBtn.innerText = "CREATE ACCOUNT";
    } else {
        title.innerText = "login";
        subtitle.innerText = "Welcome back";
        switchText.innerText = "Need an account?";
        switchLink.innerText = "Sign up here";
        nameGroup.style.display = "none";
        nameInput.required = false;
        submitBtn.innerText = "ENTER";
    }
}

function handleAuth(e) {
    e.preventDefault();
    if (currentAuthMode === 'login') {
        alert("Verification sequence initiated. Welcome back to Vice City!");
    } else {
        alert("Account created successfully. Welcome to the Hub!");
    }
    closeAuthModal();
}

/* PROFILE DROPDOWN & WISHLIST LOGIC */
function toggleProfileMenu() {
    const menu = document.getElementById("profileDropdown");
    menu.classList.toggle("active");
}

document.addEventListener("click", function(event) {
    const container = document.querySelector(".profile-container");
    if (container && !container.contains(event.target)) {
        const dropdown = document.getElementById("profileDropdown");
        if (dropdown) dropdown.classList.remove("active");
    }
});

function openWishlist() {
    document.getElementById("wishlistModal").classList.add("open");
}

function closeWishlist() {
    document.getElementById("wishlistModal").classList.remove("open");
}
