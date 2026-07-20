const input = document.getElementById("inputText");
const output = document.getElementById("outputText");

const source = document.getElementById("sourceLang");
const target = document.getElementById("targetLang");

document.getElementById("swapBtn").onclick = () => {

    let temp = source.value;
    source.value = target.value;
    target.value = temp;

    let txt = input.value;
    input.value = output.value;
    output.value = txt;

};

async function translateText(){

    if(input.value.trim()==""){

        alert("Enter some text");
        return;

    }

    output.value="Translating...";

    try{

        const url=`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${source.value}&tl=${target.value}&dt=t&q=${encodeURIComponent(input.value)}`;

        const res=await fetch(url);

        const data=await res.json();

        output.value=data[0].map(item=>item[0]).join("");

    }

    catch(e){

        output.value="Translation Failed";
        console.log(e);

    }

}

function copyText(){

navigator.clipboard.writeText(output.value);

alert("Copied");

}

function speakText(){

const speech=new SpeechSynthesisUtterance(output.value);

speech.lang=target.value;

speechSynthesis.speak(speech);

}