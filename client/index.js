import { Signaller } from "./webrtc/signal";


const signaller = new Signaller("websockets", "http://localhost:3000/");
signaller.connect();
signaller.on("disconnect", () => {console.log("we were disconnected")});
