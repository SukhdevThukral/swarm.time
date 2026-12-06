class VoiceController{
    constructor(onCommand){
        this.onCommand = onCommand;
        this.recognition = null;
        this.active = false;
        this.speechInProgress = false;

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
            if (this.active && !this.speechInProgress){
                setTimeout(() => {
                    try{
                        this.recognition.start();
                    }
                    catch (e) {}
                }, 250);
            }
        };

        this.recognition.onerror = (e) => {
            if (e.error != 'no-speech'){
                console.warn('SR error:', e.error);
            }
        };

        this.recognition.onstart = () => {
            console.log('SpeechRecoginition: started');
        }

        this.recognition.onsoundstart = () => {
            this.speechInProgress = true;
            console.log('SpeecRecoginition: sound detected');
        }

        this.recognition.onspeechstart = () => {
            this.speechInProgress = true;
            console.log('SpeechRecoginition: speech detected')
        }

        this.recognition.onspeechend = () => {
            this.speechInProgress = false;
            console.log('SpeechRecoginition: speech ended');
        }

        this.recognition.onresult = (e) => {
            this.speechInProgress = false;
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
}