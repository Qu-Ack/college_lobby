import { io } from "socket.io-client";

// using socketio for websocket signaller
export class Signaller {
  constructor(type, url = "http://localhost:3000") {
    this.type = type;
    this.url = url;
    this.connection = null;
  }

  connect() {
    if (this.type === "websockets") {
      this.connection = io(this.url);

      this.connection.on("connect", () => {
        console.log("Connected:", this.connection.id);
      });

      this.connection.on("disconnect", () => {
        console.log("Disconnected");
      });
    } else {
      throw new Error("Invalid Signaller type");
    }
  }

  send(event, payload) {
    if (!this.connection) throw new Error("Not connected");

    if (this.type === "websockets") {
      this.connection.emit(event, payload);
    } else {
      throw new Error("Invalid Signaller type");
    }
  }

  on(event, handler) {
    if (!this.connection) throw new Error("Not connected");

    if (this.type === "websockets") {
      this.connection.on(event, handler);
    } else {
      throw new Error("Invalid Signaller type");
    }
  }
}
