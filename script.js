

let image = document.getElementById("entrance")

let entrance = {
    name: "Entrance",
    image: "entrance.jpg",
    text: "This is the entrance",
    choices: [] 
}
let hallway = {
    name: "Hallway",
    image: "hallway.jpg",
    text: "This is the hallway",
    choices:[]
}

let bedroom = {
    name: "Bedroom",
    image: "bedroom.jpg",
    text: "This is the bedrrom",
    choices:[]
}
let upstairs = {
    name: "Upsatirs",
    image: "upstairs.jpg",
    text: "This is the upstairs",
    choices:[]
}
let storyNodes = [entrance, hallway,bedroom,upstairs]


function displayNode(index) {
    document.getElementById("room").textContent = storyNodes[index].name;
    document.getElementById("image").src = storyNodes[index].image;
    document.getElementById("text").textContent = storyNodes[index].text;
    document.getElementById("container").textContent = storyNodes[index].choices;
}

displayNode(2)
function describeRoom (room) {
    if (room == "entrance") {
        console.log("You are at the Entrance")
    }
    else if (room == "hallway"){
        console.log("You are in the hallway")
    }
    else if (room == "bedroom" ){
    console.log("You are in the bedroom")
    }
    else if (room == "upstairs" ){
    console.log("You are Upstairs")
    }
}
describeRoom("bedroom")

