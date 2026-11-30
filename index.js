let drum = document.getElementById('drum');
let bell = document.getElementById('bell');
let whoosh = document.getElementById('whoosh');
let bass = document.getElementById('bass');
let blip = document.getElementById('blip');

let textInput = document.getElementById('input');


drum.addEventListener('click', function(){
    play('sounds/mixkit-cartoon-giggle-743.wav')
    
});

bell.addEventListener('dblclick', function(){
    play('sounds/christian-laugh.wav')
});

whoosh.addEventListener('mouseenter', function(){
    play('sounds/mixkit-funny-giggling-2885.wav')
});

document.addEventListener('keydown', function(event){
    if (event.key === "v"){
        play('sounds/Vittoria-laugh.wav')
    }
});

blip.addEventListener('input', function () {
    if (textInput.value === 'haha')
        play('sounds/group-laugh.wav');
    else if (textInput.value === 'Haha') {
        play('sounds/group-laugh.wav');
    }
    else if (textInput.value === 'HAHA') {
        play('sounds/group-laugh.wav');
    }
});

function smileys(){
    for(let i=0;i<80;i++){
        let smiley = document.createElement('span');
        let santa = document.createElement('span');
        smiley.textContent = '🤣';
        santa.textContent = '🎅🏼';
        smiley.classList.add('smiley');
        smiley.style.left = Math.random() * 100 + 'vw';
        smiley.style.top = Math.random() * 100 + 'vh';
        smiley.style.fontSize = (20 + Math.random() * 40 ) + 'px';
        document.body.appendChild(smiley);
        santa.classList.add('smiley');
        santa.style.left = Math.random() * 100 + 'vw';
        santa.style.top = Math.random() * 100 + 'vh';
        santa.style.fontSize = (20 + Math.random() * 40 ) + 'px';
        document.body.appendChild(santa);
    }
}

// HJÆLP FRA CHAT :

let mediaRecorder;
let audioChunks = [];
let recordButton = document.getElementById('recordButton');
let stopButton = document.getElementById('stopButton');
let recordings = document.getElementById('recordings');

recordButton.addEventListener('click', async function() {

    let stream = await navigator.mediaDevices.getUserMedia({
        audio: true
    });

    mediaRecorder = new MediaRecorder(stream);

    audioChunks = [];

    mediaRecorder.addEventListener('dataavailable', function(event) {
        audioChunks.push(event.data);
    });

    mediaRecorder.addEventListener('stop', function() {

        let audioBlob = new Blob(audioChunks, {
            type: mediaRecorder.mimeType
        });

        let audioURL = URL.createObjectURL(audioBlob);

        // Create audio player
        let audio = document.createElement('audio');
        audio.src = audioURL;
        audio.controls = true;

        // Add recording to HTML
        if (audioChunks.length <= 4){
        recordings.appendChild(audio);
        recordings.appendChild(document.createElement('br'));
        smileys();
    }
    });

    mediaRecorder.start();

    recordButton.disabled = true;
    stopButton.disabled = false;
});

// Stop recording
stopButton.addEventListener('click', function() {

    mediaRecorder.stop();

    recordButton.disabled = false;
    stopButton.disabled = true;

});