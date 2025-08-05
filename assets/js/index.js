fetch("/makePing.php?ip=mc.sopaws.com")
    .then((response) => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        return response.json();
    })
    .then((response) => {
        console.log(response);
        const pingElem = document.querySelector("#ping");
        const playerCountElem = document.querySelector("#playercount");
        if (response.online) {
            pingElem.className = "ping lowest";
            pingElem.title = `${response.ping} ms`;
            playerCountElem.innerHTML = `<span style="color:#AAAAAA;">${response.players}</span><span style="color:#555555;">/</span><span style="color:#AAAAAA;">${response.max_players}</span>`;
            let players = "";
            for (i in response.sample_player_list) {
                if (i > 0) {
                    players += "\n";
                }
                players += response.sample_player_list[i].name;
            }
            playerCountElem.title = `${players}`;
        } else {
            pingElem.className = "ping unknown";
            pingElem.title = "(no connection)";
        }
    });
