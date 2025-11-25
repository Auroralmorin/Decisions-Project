var UserName;
var Style;
var Budget;
var Hotel;
//Defines "UserName" and displays user's name in the name box and the suggestion script
onEvent("Name", "change", function( ) {
  UserName = getText("Name");
  setText("Name", UserName);
});
// 
onEvent("Budget", "change", function( ) {
  Budget = getText("Budget");
});
onEvent("Button", "click", function( ) {
  Style = getText("Vibe");
  if (Style ==  "Rustic" && Budget >= 40) {
    Hotel = "Sunset Hotel";
  } else if ((Style == "Rustic" && Budget <= 40)) {
    Hotel = "Bluehill Inn";
  } else if ((Style == "Tropical" && Budget >= 60)) {
    Hotel = "Seabreeze Luxury Hotel";
  } else if (Style == "Tropical" && Budget <= 60) {
    Hotel = "Oceanside Inn";
  } else if ((Style == "Classic" && Budget >= 50)) {
    Hotel = "Smith Hotel";
  } else if (Style == "Classic" && Budget <= 50) {
    Hotel = "Seminol Motel";
  }
  setText("BundleSug", ("Hello, " + UserName) + "!" + "\n" + "Because of your budget of $" + Budget + " and your preference for the " + Style + " style, we suggest the " + Hotel + "!" );
});
//Clears suggestion box if user changes preferences
if (Suggested  ) {
  onEvent("Budget", "keyup", function( ) {
    UpdateScreen();
  });
}
if (Suggested) {
  onEvent("Name", "keyup", function( ) {
    UpdateScreen();
  });
}
if (Suggested) {
  onEvent("Vibe", "change", function( ) {
    UpdateScreen();
  });
}
function UpdateScreen() {
  setText("BundleSug", " ");
}
function Suggested() {
  Hotel = "Seminol Motel" || Hotel == "Smith"  || Hotel == "Oceanside Inn"  ||  Hotel == "Seabreeze Luxury Hotel"  || Hotel == "Bluehill Inn"  || Hotel == "Sunset Hotel";
}
