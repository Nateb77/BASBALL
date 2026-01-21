const xhr = new XMLHttpRequest();

xhr.onload = function () {

    if (xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        const players = data.players;
        const container = document.getElementById("cards");

        players.forEach(player => {
            const card = document.createElement("div");
            card.className = "card"

            let statsHTML = "";
            let teamsHTML = "";
            let awardsHTML = "";

            // the for loop below is looping through an object 
            // the syntax is different when you look through arrays
            for (let stat in player.careerStats) {
                statsHTML += "<li>" + stat + ": " + player.careerStats[stat] + "</li>";
            }

            // teams and awards are both arrays, so these for loops should look the same
            for (let i = 0; i < player.teams.length; i++) {
                teamsHTML += "<li>" + player.teams[i] + "</li>";
            }

            for (let i = 0; i < player.awards.length; i++) {
                awardsHTML += "<li>" + player.awards[i] + "</li>";
            }

            card.innerHTML = `
               {
  "players": [
    {
      "fullName": "Tom Seaver",
      "position": "pitcher",
      "primaryTeam": "New York Mets",
      "jerseyNumber": 41,
      "birthDate": "1944-11-17",
      "throws": "right-handed",
      "hallOfFameYear": 1992,
      "careerStats": {
        "wins": 311,
        "losses": 205,
        "era": 2.86,
        "strikeouts": 3640
      },
      "teams": [
        "Mets",
        "Reds",
        "White Sox",
        "Red Sox"
      ],
      "awards": [
        "1969 World Series",
        "3× Cy Young Award (1969, 1973, 1975)"
      ]
    },
    {
      "fullName": "Willie Mays",
      "position": "center fielder",
      "primaryTeam": "San Francisco Giants",
      "jerseyNumber": 24,
      "birthDate": "1931-05-06",
      "throws": "right-handed",
      "hallOfFameYear": 1979,
      "careerStats": {
        "battingAverage": 0.301,
        "homeRuns": 660,
        "hits": 3293,
        "runsBattedIn": 1909
      },
      "teams": [
        "New York Giants",
        "San Francisco Giants",
        "New York Mets"
      ],
      "awards": [
        "24× All-Star",
        "2× NL MVP (1954, 1965)",
        "12× Gold Glove Award",
        "World Series champion (1954)"
      ]
    },
    {
      "fullName": "Hank Aaron",
      "position": "right fielder",
      "primaryTeam": "Milwaukee / Atlanta Braves",
      "jerseyNumber": 44,
      "birthDate": "1934-02-05",
      "throws": "right-handed",
      "hallOfFameYear": 1982,
      "careerStats": {
        "hits": 3771,
        "homeRuns": 755,
        "runsBattedIn": 2297,
        "battingAverage": 0.305
      },
      "teams": [
        "Milwaukee Braves",
        "Atlanta Braves",
        "Milwaukee Brewers"
      ],
      "awards": [
        "MVP Award (1957)",
        "World Series champion (1957)",
        "3× Gold Glove Award",
        "25× All-Star"
      ]
    }
  ]
};

            container.appendChild(card); //variables go into those spots
        });
    }
};

xhr.open("GET", "players.json"); //make sure your json file is named player.json in VSCode
xhr.send();