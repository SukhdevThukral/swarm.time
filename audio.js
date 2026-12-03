class VoiceController{
    constructor(onCommand){
        this.onCommand = onCommand;
        this.synth = window.speechSynthesis;
        this.recognition = null;
        this.active = false;

        const w =  /** @type {any} */ (window);
        const SR = w.SpeechRecognition || w.webkitSpeechRecognition;

        if (!SR){
            console.warn('Speech recognition not supported');
            return;
        }

        this.recognition = new SR();
        this.recognition.continuous = true;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-US';

        this.recognition.onend=() => {
            if (this.active){
                this.recognition.start();
            }
        };

        this.recognition.onerror = (e) => {
            if (e.error != 'no-speech'){
                console.warn('SR error:', e.error);
            }
        };

        this.recognition.onresult = (e) => {
            const transcript = e.results[e.results.length - 1][0].transcript.trim().toLowerCase();
            console.log('heard:', transcript);
            if (transcript.includes('scatter')){
                this.onCommand('scatter');
            } else if (transcript.includes('freeze') || transcript.includes('pause')){
                this.onCommand('freeze');
            } else if (transcript.includes('color') || transcript.includes('colour')){
                this.onCommand('color');
            }
        };
    }

    start(){
        if(!this.recognition){
            return;
        }
        this.active = true;
        try{
            this.recognition.start();
        } catch(e){
        }
    }

    stop(){
        if (!this.recognition){
            return;
        }
        this.active = false;
        this.recognition.stop();
    }

    speak(text){
        if (!this.synth){
            return;
        }
        this.synth.cancel();
        const utt = new SpeechSynthesisUtterance(text);
        utt.rate = 0.95;
        utt.pitch = 0.9;

        const trySpeak = () => {
            const voices = this.synth.getVoices();
            const pick = voices.find(v=> /Google|Samantha|Karen|Daniel/i.test(v.name)) || voices[0];
            if (pick) {
                utt.voice = pick;
            }
            this.synth.speak(utt);
        };

        if (this.synth.getVoices().length){
            trySpeak();
        } else {
            this.synth.onvoiceschanged = trySpeak;
        }
    }
}